import UIKit
import Capacitor
import FirebaseCore
import FirebaseMessaging
import PushKit
import CallKit
import AVFoundation

// MARK: - Native PushKit (VoIP) + CallKit Manager for Locked-Screen iPhone Calls
final class VoipCallCenter: NSObject, PKPushRegistryDelegate, CXProviderDelegate {
    static let shared = VoipCallCenter()

    private let callController = CXCallController()
    private let provider: CXProvider
    private var voipRegistry: PKPushRegistry?
    private var activeCalls: [UUID: [String: Any]] = [:]
    private var answeredCallIds: Set<UUID> = []

    private(set) var voipToken: String?
    private(set) var apnsAlertToken: String?
    private(set) var pendingAction: [String: Any]?
    private(set) var pendingPushTap: [String: Any]?
    weak var plugin: VoipCallPlugin?

    var isSandbox: Bool {
        #if DEBUG
        return true
        #else
        return false
        #endif
    }

    var bundleId: String {
        Bundle.main.bundleIdentifier ?? "ru.darulmaarif.arabicroom"
    }

    private override init() {
        let cfg = CXProviderConfiguration(localizedName: "Arabic Room")
        cfg.supportsVideo = true
        cfg.maximumCallsPerCallGroup = 1
        cfg.maximumCallGroups = 1
        cfg.supportedHandleTypes = [.generic]
        cfg.includesCallsInRecents = true
        self.provider = CXProvider(configuration: cfg)
        super.init()
        self.provider.setDelegate(self, queue: nil)
    }

    func start() {
        guard voipRegistry == nil else { return }
        let registry = PKPushRegistry(queue: .main)
        registry.delegate = self
        registry.desiredPushTypes = [.voIP]
        self.voipRegistry = registry
    }

    func setApnsAlertToken(_ hex: String) {
        self.apnsAlertToken = hex
        plugin?.emitApnsAlertToken(hex, sandbox: isSandbox, bundleId: bundleId)
    }

    func setPendingPushTap(_ userInfo: [AnyHashable: Any]) {
        var out: [String: Any] = [:]
        if let t = userInfo["target"] as? String { out["target"] = t }
        if let r = userInfo["room_id"] as? String { out["room_id"] = r }
        if let r2 = userInfo["roomId"] as? String, out["room_id"] == nil { out["room_id"] = r2 }
        if let e = userInfo["exam_id"] as? String { out["exam_id"] = e }
        if let l = userInfo["lesson_id"] { out["lesson_id"] = "\(l)" }
        if !out.isEmpty {
            self.pendingPushTap = out
        }
    }

    func consumePendingPushTap() -> [String: Any]? {
        let tap = pendingPushTap
        pendingPushTap = nil
        return tap
    }

    func consumePendingAction() -> [String: Any]? {
        let act = pendingAction
        pendingAction = nil
        return act
    }

    func setSpeakerphone(enabled: Bool) {
        do {
            let session = AVAudioSession.sharedInstance()
            var opts: AVAudioSession.CategoryOptions = [.allowBluetooth, .mixWithOthers]
            if enabled {
                opts.insert(.defaultToSpeaker)
            }
            try session.setCategory(.playAndRecord, mode: .voiceChat, options: opts)
            try session.setActive(true)
            try session.overrideOutputAudioPort(enabled ? .speaker : .none)
        } catch {
            // ignore transient route errors
        }
    }

    func setMediaPlaybackMode() {
        guard activeCalls.isEmpty else { return }
        do {
            let session = AVAudioSession.sharedInstance()
            try session.setCategory(.playback, mode: .default, options: [])
            try session.setActive(true)
            try session.overrideOutputAudioPort(.none)
        } catch {
            // ignore transient route errors
        }
    }

    func setAudioCaptureMode(voiceChat: Bool) {
        NativeLessonAudioPlayer.shared.stopSyncOnMain()
        do {
            let session = AVAudioSession.sharedInstance()
            var opts: AVAudioSession.CategoryOptions = [.allowBluetooth, .defaultToSpeaker]
            if !voiceChat {
                opts.insert(.allowBluetoothA2DP)
            }
            try session.setCategory(
                .playAndRecord,
                mode: voiceChat ? .voiceChat : .default,
                options: opts
            )
            try session.setActive(true)
            if !voiceChat {
                try session.overrideOutputAudioPort(.speaker)
            }
        } catch {
            // ignore transient route errors
        }
    }

    var hasActiveCall: Bool {
        !activeCalls.isEmpty
    }

    func endCallFromJs(callId: String?) {
        do {
            try AVAudioSession.sharedInstance().overrideOutputAudioPort(.none)
        } catch {
            // ignore
        }
        let targetUuid: UUID? = callId.flatMap { UUID(uuidString: $0) } ?? activeCalls.keys.first
        guard let uuid = targetUuid else { return }
        let endAction = CXEndCallAction(call: uuid)
        let tx = CXTransaction(action: endAction)
        callController.request(tx) { [weak self] _ in
            self?.activeCalls.removeValue(forKey: uuid)
            self?.answeredCallIds.remove(uuid)
        }
    }

    // MARK: PKPushRegistryDelegate
    func pushRegistry(_ registry: PKPushRegistry, didUpdate pushCredentials: PKPushCredentials, for type: PKPushType) {
        guard type == .voIP else { return }
        let hex = pushCredentials.token.map { String(format: "%02x", $0) }.joined()
        self.voipToken = hex
        plugin?.emitVoipToken(hex, sandbox: isSandbox, bundleId: bundleId)
    }

    func pushRegistry(_ registry: PKPushRegistry, didInvalidatePushTokenFor type: PKPushType) {
        guard type == .voIP else { return }
        self.voipToken = nil
    }

    func pushRegistry(
        _ registry: PKPushRegistry,
        didReceiveIncomingPushWith payload: PKPushPayload,
        for type: PKPushType,
        completion: @escaping () -> Void
    ) {
        guard type == .voIP else {
            completion()
            return
        }

        let raw = payload.dictionaryPayload
        let action = (raw["action"] as? String) ?? "incoming"
        let callIdStr = (raw["call_id"] as? String) ?? UUID().uuidString
        let roomId = (raw["room_id"] as? String) ?? ""
        let roomTitle = (raw["room_title"] as? String) ?? "Arabic Room"
        let callerName = (raw["caller_name"] as? String) ?? roomTitle
        let callType = (raw["call_type"] as? String) ?? "audio"
        let isGroup = (raw["is_group"] as? Bool) ?? false

        let uuid = UUID(uuidString: callIdStr) ?? UUID()

        if action == "cancel" {
            if activeCalls[uuid] != nil {
                provider.reportCall(with: uuid, endedAt: Date(), reason: .remoteEnded)
                activeCalls.removeValue(forKey: uuid)
                answeredCallIds.remove(uuid)
            }
            completion()
            return
        }

        let info: [String: Any] = [
            "call_id": callIdStr,
            "room_id": roomId,
            "room_title": roomTitle,
            "caller_name": callerName,
            "call_type": callType,
            "is_group": isGroup
        ]
        activeCalls[uuid] = info

        let update = CXCallUpdate()
        let displayTitle = isGroup ? "\(callerName) (\(roomTitle))" : callerName
        update.remoteHandle = CXHandle(type: .generic, value: displayTitle)
        update.localizedCallerName = displayTitle
        update.hasVideo = (callType == "video")
        update.supportsHolding = false
        update.supportsGrouping = false
        update.supportsUngrouping = false
        update.supportsDTMF = false

        provider.reportNewIncomingCall(with: uuid, update: update) { [weak self] error in
            if error != nil {
                self?.activeCalls.removeValue(forKey: uuid)
            }
            completion()
        }
    }

    // MARK: CXProviderDelegate
    func providerDidReset(_ provider: CXProvider) {
        activeCalls.removeAll()
        answeredCallIds.removeAll()
    }

    func provider(_ provider: CXProvider, perform action: CXAnswerCallAction) {
        let uuid = action.callUUID
        answeredCallIds.insert(uuid)

        AVAudioSession.sharedInstance().requestRecordPermission { _ in }
        do {
            let session = AVAudioSession.sharedInstance()
            try session.setCategory(
                .playAndRecord,
                mode: .voiceChat,
                options: [.allowBluetooth, .defaultToSpeaker, .mixWithOthers]
            )
            try session.setActive(true)
        } catch {
            // Audio session will also be configured by WebRTC/LiveKit
        }

        var payload = activeCalls[uuid] ?? ["call_id": uuid.uuidString]
        payload["action"] = "accept"
        pendingAction = payload
        plugin?.emitCallAction(payload)
        action.fulfill()
    }

    func provider(_ provider: CXProvider, didActivate audioSession: AVAudioSession) {
        do {
            try audioSession.setCategory(
                .playAndRecord,
                mode: .voiceChat,
                options: [.allowBluetooth, .defaultToSpeaker, .mixWithOthers]
            )
            try audioSession.setActive(true)
        } catch {
            // ignore
        }
        plugin?.emitAudioActivated()
    }

    func provider(_ provider: CXProvider, perform action: CXEndCallAction) {
        let uuid = action.callUUID
        let wasAnswered = answeredCallIds.contains(uuid)
        var payload = activeCalls[uuid] ?? ["call_id": uuid.uuidString]
        payload["action"] = wasAnswered ? "end" : "decline"
        activeCalls.removeValue(forKey: uuid)
        answeredCallIds.remove(uuid)
        plugin?.emitCallAction(payload)
        action.fulfill()
    }
}

// MARK: - Native AVAudioPlayer for Lesson Audio (100% immune to iPhone Silent Switch 🔕 & WKWebView GPUProcess)
final class NativeLessonAudioPlayer: NSObject, AVAudioPlayerDelegate {
    static let shared = NativeLessonAudioPlayer()

    private var player: AVAudioPlayer?
    private var pendingCall: CAPPluginCall?

    func play(base64: String, rate: Float, call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.finishPending(played: false, aborted: true)

            guard let data = Data(base64Encoded: base64, options: .ignoreUnknownCharacters), !data.isEmpty else {
                call.resolve(["played": false, "error": "invalid_base64"])
                return
            }

            if !VoipCallCenter.shared.hasActiveCall {
                do {
                    let session = AVAudioSession.sharedInstance()
                    try session.setCategory(.playback, mode: .default, options: [])
                    try session.setActive(true)
                } catch {
                    // continue even if session activation had transient error
                }
            }

            do {
                let p: AVAudioPlayer
                do {
                    p = try AVAudioPlayer(data: data)
                } catch {
                    p = try AVAudioPlayer(data: data, fileTypeHint: AVFileType.mp3.rawValue)
                }
                p.delegate = self
                p.volume = 1.0
                p.enableRate = true
                p.rate = min(max(rate, 0.5), 2.0)
                p.prepareToPlay()
                if p.play() {
                    self.player = p
                    self.pendingCall = call
                } else {
                    call.resolve(["played": false, "error": "play_failed"])
                }
            } catch {
                call.resolve(["played": false, "error": "decode_failed"])
            }
        }
    }

    func stop() {
        DispatchQueue.main.async {
            self.finishPending(played: false, aborted: true)
        }
    }

    func stopSyncOnMain() {
        if Thread.isMainThread {
            self.finishPending(played: false, aborted: true)
        } else {
            DispatchQueue.main.sync {
                self.finishPending(played: false, aborted: true)
            }
        }
    }

    private func finishPending(played: Bool, aborted: Bool) {
        if let p = self.player {
            p.delegate = nil
            p.stop()
            self.player = nil
        }
        if let call = self.pendingCall {
            self.pendingCall = nil
            call.resolve(["played": played, "aborted": aborted])
        }
    }

    func audioPlayerDidFinishPlaying(_ player: AVAudioPlayer, successfully flag: Bool) {
        DispatchQueue.main.async {
            guard self.player === player else { return }
            self.finishPending(played: flag, aborted: false)
        }
    }

    func audioPlayerDecodeErrorDidOccur(_ player: AVAudioPlayer, error: Error?) {
        DispatchQueue.main.async {
            guard self.player === player else { return }
            if let p = self.player {
                p.delegate = nil
                p.stop()
                self.player = nil
            }
            if let call = self.pendingCall {
                self.pendingCall = nil
                call.resolve(["played": false, "error": "decode_failed"])
            }
        }
    }
}

// MARK: - Capacitor 9 Plugin Bridge for VoIP + CallKit + Native Lesson Audio
@objc(VoipCallPlugin)
public class VoipCallPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "VoipCallPlugin"
    public let jsName = "VoipCall"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "getVoipToken", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "getApnsAlertToken", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "consumePendingCallAction", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "consumePendingPushTap", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "setSpeakerphone", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "setMediaPlaybackMode", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "setAudioCaptureMode", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "playNativeAudio", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stopNativeAudio", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "endCall", returnType: CAPPluginReturnPromise)
    ]

    public override func load() {
        VoipCallCenter.shared.plugin = self
        VoipCallCenter.shared.start()
    }

    func emitVoipToken(_ token: String, sandbox: Bool, bundleId: String) {
        notifyListeners("voipToken", data: [
            "token": token,
            "platform": "ios",
            "sandbox": sandbox,
            "bundleId": bundleId
        ])
    }

    func emitApnsAlertToken(_ token: String, sandbox: Bool, bundleId: String) {
        notifyListeners("apnsAlertToken", data: [
            "token": token,
            "platform": "ios_apns",
            "sandbox": sandbox,
            "bundleId": bundleId
        ])
    }

    func emitCallAction(_ payload: [String: Any]) {
        notifyListeners("callAction", data: payload)
    }

    func emitAudioActivated() {
        notifyListeners("audioActivated", data: [:])
    }

    @objc func getVoipToken(_ call: CAPPluginCall) {
        call.resolve([
            "token": VoipCallCenter.shared.voipToken ?? "",
            "platform": "ios",
            "sandbox": VoipCallCenter.shared.isSandbox,
            "bundleId": VoipCallCenter.shared.bundleId
        ])
    }

    @objc func getApnsAlertToken(_ call: CAPPluginCall) {
        call.resolve([
            "token": VoipCallCenter.shared.apnsAlertToken ?? "",
            "platform": "ios_apns",
            "sandbox": VoipCallCenter.shared.isSandbox,
            "bundleId": VoipCallCenter.shared.bundleId
        ])
    }

    @objc func consumePendingCallAction(_ call: CAPPluginCall) {
        if let act = VoipCallCenter.shared.consumePendingAction() {
            call.resolve(["action": act])
        } else {
            call.resolve([:])
        }
    }

    @objc func consumePendingPushTap(_ call: CAPPluginCall) {
        if let tap = VoipCallCenter.shared.consumePendingPushTap() {
            call.resolve(["data": tap])
        } else {
            call.resolve([:])
        }
    }

    @objc func setSpeakerphone(_ call: CAPPluginCall) {
        let enabled = call.getBool("enabled") ?? false
        DispatchQueue.main.async {
            VoipCallCenter.shared.setSpeakerphone(enabled: enabled)
            call.resolve()
        }
    }

    @objc func setMediaPlaybackMode(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            VoipCallCenter.shared.setMediaPlaybackMode()
            call.resolve()
        }
    }

    @objc func setAudioCaptureMode(_ call: CAPPluginCall) {
        let voiceChat = call.getBool("voiceChat") ?? false
        DispatchQueue.main.async {
            VoipCallCenter.shared.setAudioCaptureMode(voiceChat: voiceChat)
            call.resolve()
        }
    }

    @objc func playNativeAudio(_ call: CAPPluginCall) {
        let base64 = call.getString("base64") ?? ""
        let rate = call.getFloat("rate") ?? 1.0
        NativeLessonAudioPlayer.shared.play(base64: base64, rate: rate, call: call)
    }

    @objc func stopNativeAudio(_ call: CAPPluginCall) {
        NativeLessonAudioPlayer.shared.stop()
        call.resolve()
    }

    @objc func endCall(_ call: CAPPluginCall) {
        let callId = call.getString("callId")
        VoipCallCenter.shared.endCallFromJs(callId: callId)
        call.resolve()
    }
}

// MARK: - AppDelegate
class AppDelegate: NSObject, UIApplicationDelegate {
    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        if Bundle.main.path(forResource: "GoogleService-Info", ofType: "plist") != nil {
            FirebaseApp.configure()
        }
        if let remoteNotif = launchOptions?[.remoteNotification] as? [AnyHashable: Any] {
            VoipCallCenter.shared.setPendingPushTap(remoteNotif)
        }
        VoipCallCenter.shared.start()
        return true
    }

    func application(_ application: UIApplication, didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data) {
        let apnsHex = deviceToken.map { String(format: "%02x", $0) }.joined()
        VoipCallCenter.shared.setApnsAlertToken(apnsHex)

        Messaging.messaging().apnsToken = deviceToken
        Messaging.messaging().token { token, error in
            if let error = error {
                NotificationCenter.default.post(name: .capacitorDidFailToRegisterForRemoteNotifications, object: error)
            } else if let token = token {
                NotificationCenter.default.post(name: .capacitorDidRegisterForRemoteNotifications, object: token)
            }
        }
    }

    func application(_ application: UIApplication, didFailToRegisterForRemoteNotificationsWithError error: Error) {
        NotificationCenter.default.post(name: .capacitorDidFailToRegisterForRemoteNotifications, object: error)
    }

    func application(
        _ application: UIApplication,
        configurationForConnecting connectingSceneSession: UISceneSession,
        options: UIScene.ConnectionOptions
    ) -> UISceneConfiguration {
        let configuration = UISceneConfiguration(name: nil, sessionRole: connectingSceneSession.role)
        configuration.delegateClass = SceneDelegate.self
        return configuration
    }

    func application(
        _ application: UIApplication,
        supportedInterfaceOrientationsFor window: UIWindow?
    ) -> UIInterfaceOrientationMask {
        ApplicationDelegateProxy.shared.application(application, supportedInterfaceOrientationsFor: window)
    }
}
