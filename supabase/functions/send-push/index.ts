// Push-уведомления о сообщении учителя: Android через Firebase Cloud Messaging (HTTP v1), iPhone/iPad напрямую через APNs.
// Секреты: FIREBASE_SERVICE_ACCOUNT (JSON сервисного аккаунта Firebase), APNS_KEY (текст .p8), APNS_KEY_ID, APNS_TEAM_ID, APNS_BUNDLE_ID.
// Вызывает учитель сразу после send_message: { message_id }.
import { createClient } from 'npm:@supabase/supabase-js@2';
import { SignJWT, importPKCS8 } from 'npm:jose@5';

const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...CORS, 'Content-Type': 'application/json' } });
const BUNDLE = Deno.env.get('APNS_BUNDLE_ID') || 'ru.darulmaarif.arabic';

async function fcmAccess(sa: any) {
  const key = await importPKCS8(sa.private_key, 'RS256');
  const now = Math.floor(Date.now() / 1000);
  const jwt = await new SignJWT({ scope: 'https://www.googleapis.com/auth/firebase.messaging' })
    .setProtectedHeader({ alg: 'RS256', typ: 'JWT' }).setIssuer(sa.client_email).setAudience('https://oauth2.googleapis.com/token')
    .setIssuedAt(now).setExpirationTime(now + 3600).sign(key);
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }) });
  const j = await r.json(); if (!j.access_token) throw new Error('FCM auth: ' + JSON.stringify(j)); return j.access_token as string;
}
async function apnsJwt(p8: string, kid: string, team: string) {
  const key = await importPKCS8(p8.includes('BEGIN') ? p8 : `-----BEGIN PRIVATE KEY-----\n${p8}\n-----END PRIVATE KEY-----`, 'ES256');
  return await new SignJWT({}).setProtectedHeader({ alg: 'ES256', kid }).setIssuer(team).setIssuedAt().sign(key);
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
  const token = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  const { data: u } = await admin.auth.getUser(token);
  if (!u?.user) return json({ error: 'Нужно войти' }, 401);
  const { message_id } = await req.json().catch(() => ({}));
  const { data: m } = await admin.from('messages').select('id,title,body,teacher_id').eq('id', message_id).maybeSingle();
  if (!m || m.teacher_id !== u.user.id) return json({ error: 'Сообщение не найдено' }, 404);
  const { data: rc } = await admin.from('message_recipients').select('student_id').eq('message_id', m.id);
  const ids = (rc || []).map((x: any) => x.student_id);
  const { data: toks } = ids.length ? await admin.from('device_tokens').select('token,platform,user_id').in('user_id', ids) : { data: [] as any[] };
  const body = (m.body || '').slice(0, 180);
  const out = { android: 0, ios: 0, failed: 0, removed: 0, skipped: [] as string[] };
  const dead: string[] = [];

  const and = (toks || []).filter((t: any) => t.platform === 'android');
  const saRaw = Deno.env.get('FIREBASE_SERVICE_ACCOUNT');
  if (and.length && !saRaw) out.skipped.push('android: нет FIREBASE_SERVICE_ACCOUNT');
  if (and.length && saRaw) {
    const sa = JSON.parse(saRaw); const at = await fcmAccess(sa);
    await Promise.all(and.map(async (t: any) => {
      const r = await fetch(`https://fcm.googleapis.com/v1/projects/${sa.project_id}/messages:send`, { method: 'POST', headers: { Authorization: `Bearer ${at}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: { token: t.token, notification: { title: m.title, body }, data: { message_id: m.id }, android: { priority: 'high', notification: { sound: 'default' } } } }) });
      if (r.ok) out.android++; else { out.failed++; const e = await r.text(); if (/UNREGISTERED|NOT_FOUND|INVALID_ARGUMENT/.test(e)) dead.push(t.token); }
    }));
  }

  const ios = (toks || []).filter((t: any) => t.platform === 'ios');
  const p8 = Deno.env.get('APNS_KEY'), kid = Deno.env.get('APNS_KEY_ID'), team = Deno.env.get('APNS_TEAM_ID') || '';
  if (ios.length && !(p8 && kid && team)) out.skipped.push('ios: нет APNS_KEY / APNS_KEY_ID / APNS_TEAM_ID');
  if (ios.length && p8 && kid && team) {
    const jwt = await apnsJwt(p8, kid, team);
    const payload = JSON.stringify({ aps: { alert: { title: m.title, body }, sound: 'default' }, message_id: m.id });
    const send = (host: string, tk: string) => fetch(`https://${host}/3/device/${tk}`, { method: 'POST', headers: { authorization: `bearer ${jwt}`, 'apns-topic': BUNDLE, 'apns-push-type': 'alert', 'apns-priority': '10' }, body: payload });
    await Promise.all(ios.map(async (t: any) => {
      let r = await send('api.push.apple.com', t.token);
      if (r.status === 400) { const e = await r.text(); if (e.includes('BadDeviceToken')) r = await send('api.sandbox.push.apple.com', t.token); }
      if (r.ok) out.ios++; else { out.failed++; const e = await r.text().catch(() => ''); if (r.status === 410 || e.includes('Unregistered')) dead.push(t.token); }
    }));
  }
  if (dead.length) { await admin.from('device_tokens').delete().in('token', dead); out.removed = dead.length; }
  return json(out);
});
