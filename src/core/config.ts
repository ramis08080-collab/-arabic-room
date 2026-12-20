// Конфигурация подключения к новому проекту Supabase (Arabic Room)
// Используются исключительно публичный URL и Publishable Key (безопасны для браузера и мобильных сборок).

export const SUPABASE_URL: string =
  import.meta.env.VITE_SUPABASE_URL || 'https://wrfqqbksykeqsmexlreu.supabase.co';

export const SUPABASE_PUBLISHABLE_KEY: string =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_Qdvvyhek-iHoazDX_Li70w_KSagT6gN';

export const APP_TITLE = 'Arabic Room';
