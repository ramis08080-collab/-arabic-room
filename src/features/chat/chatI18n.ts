import type { AppLang } from '../../core/i18n';

export interface ChatStrings {
  chatTitle: string;
  close: string;
  back: string;
  groupChats: string;
  directChats: string;
  newDirectBtn: string;
  contactsTitle: string;
  contactsEmpty: string;
  teacherBadge: string;
  adminBadge: string;
  members: string;
  emptyRooms: string;
  emptyMessages: string;
  placeholder: string;
  teacherOnlyBanner: string;
  teacherOnlyOn: string;
  teacherOnlyOff: string;
  pinnedLabel: string;
  unpin: string;
  reply: string;
  edit: string;
  deleteMsg: string;
  pin: string;
  edited: string;
  replyingTo: string;
  editingMsg: string;
  cancel: string;
  confirmDelete: string;
  selectChatHint: string;
  loading: string;
  tabAll: string;
  tabGroups: string;
  tabDirect: string;
  tabUnread: string;
  searchPlaceholder: string;
  membersTitle: string;
  writeDm: string;
  youBadge: string;
  typingSuffix: string;
  noSearchResults: string;
  deleteModalTitle: string;
  deleteForMe: string;
  deleteForAll: string;
  copyText: string;
  createPeerGroupBtn: string;
  createPeerGroupTitle: string;
  peerGroupNamePlaceholder: string;
  selectSistersLabel: string;
  createGroupSubmit: string;
  addMembersBtn: string;
  addSelectedSubmit: string;
  leaveGroupBtn: string;
  confirmLeaveGroup: string;
  confirmRemoveMember: string;
  peerGroupsSection: string;
  noCandidates: string;
}

const CHAT_I18N: Record<AppLang, ChatStrings> = {
  ru: {
    chatTitle: 'Чат',
    close: 'Закрыть чат',
    back: 'Назад',
    groupChats: 'Чаты групп',
    directChats: 'Личные сообщения',
    newDirectBtn: '+ Написать лично',
    contactsTitle: 'Написать лично',
    contactsEmpty: 'В вашей группе пока нет других участников.',
    teacherBadge: 'Преподаватель',
    adminBadge: 'Админ',
    members: 'участн.',
    emptyRooms: 'У вас пока нет активных чатов. Вступите в группу преподавателя.',
    emptyMessages: 'Сообщений пока нет.',
    placeholder: 'Написать сообщение…',
    teacherOnlyBanner: '🔒 В этом чате сейчас может писать только преподаватель',
    teacherOnlyOn: '🔒 Только учитель',
    teacherOnlyOff: '🔓 Пишут все',
    pinnedLabel: 'Закреплено',
    unpin: 'Открепить',
    reply: 'Ответить',
    edit: 'Изменить',
    deleteMsg: 'Удалить',
    pin: 'Закрепить',
    edited: 'изм.',
    replyingTo: 'Ответ для',
    editingMsg: 'Редактирование сообщения',
    cancel: 'Отмена',
    confirmDelete: 'Удалить это сообщение?',
    selectChatHint: 'Выберите чат слева, чтобы начать общение',
    loading: 'Загрузка…',
    tabAll: 'Все',
    tabGroups: 'Группы',
    tabDirect: 'Личные',
    tabUnread: 'Новые',
    searchPlaceholder: 'Поиск по чатам и именам…',
    membersTitle: 'Участники группы',
    writeDm: 'Написать',
    youBadge: 'Вы',
    typingSuffix: 'печатает…',
    noSearchResults: 'Ничего не найдено',
    deleteModalTitle: 'Удалить сообщение?',
    deleteForMe: 'Удалить только у меня',
    deleteForAll: 'Удалить у всех',
    copyText: 'Копировать',
    createPeerGroupBtn: '+ Группа',
    createPeerGroupTitle: 'Создать женскую группу (без учителя)',
    peerGroupNamePlaceholder: 'Название группы (например: Повторение уроков)',
    selectSistersLabel: 'Выберите участниц из вашей группы:',
    createGroupSubmit: 'Создать группу',
    addMembersBtn: '+ Добавить участниц',
    addSelectedSubmit: 'Добавить выбранных',
    leaveGroupBtn: 'Выйти из группы',
    confirmLeaveGroup: 'Вы точно хотите выйти из этой группы?',
    confirmRemoveMember: 'Исключить участницу из этой группы?',
    peerGroupsSection: 'Свои женские группы',
    noCandidates: 'Нет доступных участниц для добавления.'
  },
  tt: {
    chatTitle: 'Чат',
    close: 'Чатны ябу',
    back: 'Артка',
    groupChats: 'Төркем чатлары',
    directChats: 'Шәхси хәбәрләр',
    newDirectBtn: '+ Шәхси язу',
    contactsTitle: 'Шәхси хәбәр язу',
    contactsEmpty: 'Төркемегездә әлегә башка катнашучылар юк.',
    teacherBadge: 'Укытучы',
    adminBadge: 'Админ',
    members: 'катнаш.',
    emptyRooms: 'Әлегә актив чатлар юк. Укытучы төркеменә кушылыгыз.',
    emptyMessages: 'Хәбәрләр әлегә юк.',
    placeholder: 'Хәбәр язу…',
    teacherOnlyBanner: '🔒 Бу чатта хәзер бары тик укытучы гына яза ала',
    teacherOnlyOn: '🔒 Бары укытучы',
    teacherOnlyOff: '🔓 Барысы да яза',
    pinnedLabel: 'Беркетелгән',
    unpin: 'Алу',
    reply: 'Җавап бирү',
    edit: 'Үзгәртү',
    deleteMsg: 'Бетерү',
    pin: 'Беркетү',
    edited: 'үзг.',
    replyingTo: 'Җавап:',
    editingMsg: 'Хәбәрне үзгәртү',
    cancel: 'Кире кагу',
    confirmDelete: 'Бу хәбәрне бетерергәме?',
    selectChatHint: 'Сөйләшү өчен сул яктан чат сайлагыз',
    loading: 'Йөкләнә…',
    tabAll: 'Барысы',
    tabGroups: 'Төркемнәр',
    tabDirect: 'Шәхси',
    tabUnread: 'Яңа',
    searchPlaceholder: 'Чатлар һәм исемнәр буенча эзләү…',
    membersTitle: 'Төркем катнашучылары',
    writeDm: 'Язу',
    youBadge: 'Сез',
    typingSuffix: 'яза…',
    noSearchResults: 'Берни дә табылмады',
    deleteModalTitle: 'Хәбәрне бетерергәме?',
    deleteForMe: 'Үземдә генә бетерү',
    deleteForAll: 'Барысында да бетерү',
    copyText: 'Күчерү',
    createPeerGroupBtn: '+ Төркем',
    createPeerGroupTitle: 'Хатын-кызлар төркеме төзү (укытучысыз)',
    peerGroupNamePlaceholder: 'Төркем исеме',
    selectSistersLabel: 'Төркемегездән катнашучыларны сайлагыз:',
    createGroupSubmit: 'Төркем төзү',
    addMembersBtn: '+ Катнашучылар өстәү',
    addSelectedSubmit: 'Сайланганнарны өстәү',
    leaveGroupBtn: 'Төркемнән чыгу',
    confirmLeaveGroup: 'Бу төркемнән чыгарга телисезме?',
    confirmRemoveMember: 'Катнашучыны бу төркемнән чыгарыргамы?',
    peerGroupsSection: 'Үз хатын-кыз төркемнәре',
    noCandidates: 'Өстәү өчен башка катнашучылар юк.'
  },
  uz: {
    chatTitle: 'Chat',
    close: 'Chatni yopish',
    back: 'Orqaga',
    groupChats: 'Guruh chatlari',
    directChats: 'Shaxsiy xabarlar',
    newDirectBtn: '+ Shaxsiy yozish',
    contactsTitle: 'Shaxsiy xabar yozish',
    contactsEmpty: 'Guruhingizda hozircha boshqa ishtirokchilar yoʻq.',
    teacherBadge: 'Ustoz',
    adminBadge: 'Admin',
    members: 'aʼzo',
    emptyRooms: 'Hozircha faol chatlar yoʻq. Ustoz guruhiga qoʻshiling.',
    emptyMessages: 'Hozircha xabarlar yoʻq.',
    placeholder: 'Xabar yozish…',
    teacherOnlyBanner: '🔒 Bu chatda hozir faqat ustoz yozishi mumkin',
    teacherOnlyOn: '🔒 Faqat ustoz',
    teacherOnlyOff: '🔓 Hamma yozadi',
    pinnedLabel: 'Qadalgan',
    unpin: 'Olib tashlash',
    reply: 'Javob berish',
    edit: 'Tahrirlash',
    deleteMsg: 'Oʻchirish',
    pin: 'Qadash',
    edited: 'tahr.',
    replyingTo: 'Javob:',
    editingMsg: 'Xabarni tahrirlash',
    cancel: 'Bekor qilish',
    confirmDelete: 'Ushbu xabarni oʻchirasizmi?',
    selectChatHint: 'Suhbatni boshlash uchun chapdan chatni tanlang',
    loading: 'Yuklanmoqda…',
    tabAll: 'Barchasi',
    tabGroups: 'Guruhlar',
    tabDirect: 'Shaxsiy',
    tabUnread: 'Yangi',
    searchPlaceholder: 'Chat va ismlar boʻyicha qidirish…',
    membersTitle: 'Guruh aʼzolari',
    writeDm: 'Yozish',
    youBadge: 'Siz',
    typingSuffix: 'yozmoqda…',
    noSearchResults: 'Hech narsa topilmadi',
    deleteModalTitle: 'Xabarni oʻchirasizmi?',
    deleteForMe: 'Faqat menda oʻchirish',
    deleteForAll: 'Hammada oʻchirish',
    copyText: 'Nusxalash',
    createPeerGroupBtn: '+ Guruh',
    createPeerGroupTitle: 'Ayollar guruhini yaratish (ustozsiz)',
    peerGroupNamePlaceholder: 'Guruh nomi',
    selectSistersLabel: 'Guruhingizdan ishtirokchilarni tanlang:',
    createGroupSubmit: 'Guruh yaratish',
    addMembersBtn: '+ Aʼzo qoʻshish',
    addSelectedSubmit: 'Tanlanganlarni qoʻshish',
    leaveGroupBtn: 'Guruhdan chiqish',
    confirmLeaveGroup: 'Ushbu guruhdan chiqmoqchimisiz?',
    confirmRemoveMember: 'Ishtirokchini guruhdan chiqarasizmi?',
    peerGroupsSection: 'Shaxsiy ayollar guruhlari',
    noCandidates: 'Qoʻshish uchun boshqa ishtirokchilar yoʻq.'
  },
  'uz-Cyrl': {
    chatTitle: 'Чат',
    close: 'Чатни ёпиш',
    back: 'Орқага',
    groupChats: 'Гуруҳ чатлари',
    directChats: 'Шахсий хабарлар',
    newDirectBtn: '+ Шахсий ёзиш',
    contactsTitle: 'Шахсий хабар ёзиш',
    contactsEmpty: 'Гуруҳингизда ҳозирча бошқа иштирокчилар йўқ.',
    teacherBadge: 'Устоз',
    adminBadge: 'Админ',
    members: 'аъзо',
    emptyRooms: 'Ҳозирча фаол чатлар йўқ. Устоз гуруҳига қўшилинг.',
    emptyMessages: 'Ҳозирча хабарлар йўқ.',
    placeholder: 'Хабар ёзиш…',
    teacherOnlyBanner: '🔒 Бу чатда ҳозир фақат устоз ёзиши мумкин',
    teacherOnlyOn: '🔒 Фақат устоз',
    teacherOnlyOff: '🔓 Ҳамма ёзади',
    pinnedLabel: 'Қадалган',
    unpin: 'Олиб ташлаш',
    reply: 'Жавоб бериш',
    edit: 'Таҳрирлаш',
    deleteMsg: 'Ўчириш',
    pin: 'Қадаш',
    edited: 'таҳр.',
    replyingTo: 'Жавоб:',
    editingMsg: 'Хабарни таҳрирлаш',
    cancel: 'Бекор қилиш',
    confirmDelete: 'Ушбу хабарни ўчирасизми?',
    selectChatHint: 'Суҳбатни бошлаш учун чапдан чатни танланг',
    loading: 'Юкланмоқда…',
    tabAll: 'Барчаси',
    tabGroups: 'Гуруҳлар',
    tabDirect: 'Шахсий',
    tabUnread: 'Янги',
    searchPlaceholder: 'Чат ва исмлар бўйича қидириш…',
    membersTitle: 'Гуруҳ аъзолари',
    writeDm: 'Ёзиш',
    youBadge: 'Сиз',
    typingSuffix: 'ёзмоқда…',
    noSearchResults: 'Ҳеч нарса топилмади',
    deleteModalTitle: 'Хабарни ўчирасизми?',
    deleteForMe: 'Фақат менда ўчириш',
    deleteForAll: 'Ҳаммада ўчириш',
    copyText: 'Нусхалаш',
    createPeerGroupBtn: '+ Гуруҳ',
    createPeerGroupTitle: 'Аёллар гуруҳини яратиш (устозсиз)',
    peerGroupNamePlaceholder: 'Гуруҳ номи',
    selectSistersLabel: 'Гуруҳингиздан иштирокчиларни танланг:',
    createGroupSubmit: 'Гуруҳ яратиш',
    addMembersBtn: '+ Аъзо қўшиш',
    addSelectedSubmit: 'Танланганларни қўшиш',
    leaveGroupBtn: 'Гуруҳдан чиқиш',
    confirmLeaveGroup: 'Ушбу гуруҳдан чиқмоқчимисиз?',
    confirmRemoveMember: 'Иштирокчини гуруҳдан чиқарасизми?',
    peerGroupsSection: 'Шахсий аёллар гуруҳлари',
    noCandidates: 'Қўшиш учун бошқа иштирокчилар йўқ.'
  },
  tg: {
    chatTitle: 'Чат',
    close: 'Пӯшидани чат',
    back: 'Бозгашт',
    groupChats: 'Чатҳои гурӯҳ',
    directChats: 'Паёмҳои шахсӣ',
    newDirectBtn: '+ Навиштани шахсӣ',
    contactsTitle: 'Навиштани паёми шахсӣ',
    contactsEmpty: 'Дар гурӯҳи шумо ҳанӯз иштирокчиёни дигар нестанд.',
    teacherBadge: 'Устод',
    adminBadge: 'Админ',
    members: 'аъзо',
    emptyRooms: 'Ҳоло чатҳои фаъол нестанд. Ба гурӯҳи устод ҳамроҳ шавед.',
    emptyMessages: 'Ҳоло паёме нест.',
    placeholder: 'Навиштани паём…',
    teacherOnlyBanner: '🔒 Дар ин чат ҳоло танҳо устод навишта метавонад',
    teacherOnlyOn: '🔒 Танҳо устод',
    teacherOnlyOff: '🔓 Ҳама менависанд',
    pinnedLabel: 'Часпонида',
    unpin: 'Бардоштан',
    reply: 'Посух додан',
    edit: 'Таҳрир',
    deleteMsg: 'Нест кардан',
    pin: 'Часпондан',
    edited: 'таҳр.',
    replyingTo: 'Посух ба',
    editingMsg: 'Таҳрири паём',
    cancel: 'Бекор кардан',
    confirmDelete: 'Ин паёмро нест мекунед?',
    selectChatHint: 'Барои сӯҳбат аз чап чатро интихоб кунед',
    loading: 'Боркунӣ…',
    tabAll: 'Ҳама',
    tabGroups: 'Гурӯҳҳо',
    tabDirect: 'Шахсӣ',
    tabUnread: 'Нав',
    searchPlaceholder: 'Ҷустуҷӯи чат ва номҳо…',
    membersTitle: 'Аъзоёни гурӯҳ',
    writeDm: 'Навиштан',
    youBadge: 'Шумо',
    typingSuffix: 'менависад…',
    noSearchResults: 'Чизе ёфт нашуд',
    deleteModalTitle: 'Паёмро нест мекунед?',
    deleteForMe: 'Танҳо барои худам нест кардан',
    deleteForAll: 'Барои ҳама нест кардан',
    copyText: 'Нусхабардорӣ',
    createPeerGroupBtn: '+ Гурӯҳ',
    createPeerGroupTitle: 'Сохтани гурӯҳи занона (бе устод)',
    peerGroupNamePlaceholder: 'Номи гурӯҳ',
    selectSistersLabel: 'Иштирокчиёнро аз гурӯҳи худ интихоб кунед:',
    createGroupSubmit: 'Сохтани гурӯҳ',
    addMembersBtn: '+ Илова кардани аъзо',
    addSelectedSubmit: 'Илова кардани интихобшудагон',
    leaveGroupBtn: 'Баромадан аз гурӯҳ',
    confirmLeaveGroup: 'Оё мехоҳед аз ин гурӯҳ бароед?',
    confirmRemoveMember: 'Ин иштирокчиро аз гурӯҳ хориҷ мекунед?',
    peerGroupsSection: 'Гурӯҳҳои занонаи худӣ',
    noCandidates: 'Дигар иштирокчиён барои илова нестанд.'
  }
};

export function chatText(lang: AppLang): ChatStrings {
  return CHAT_I18N[lang] || CHAT_I18N.ru;
}
