-- ============================================================================
-- ARABIC ROOM — 1-шаговый выбор формата обучения после первого входа
-- («Учиться самостоятельно» или «У меня есть код от преподавателя»)
-- ============================================================================

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS onboarding_completed_at timestamptz;

-- Для администраторов и преподавателей шаг выбора формата обучения не требуется
UPDATE public.profiles
SET onboarding_completed_at = COALESCE(onboarding_completed_at, now())
WHERE role IN ('admin', 'teacher');
