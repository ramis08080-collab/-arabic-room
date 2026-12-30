-- ============================================================================
-- ARABIC ROOM — Синхронизация уровня ученика с уровнем группы при вступлении
-- и серверная защита apply_placement_level для учеников в группах
-- ============================================================================

BEGIN;

-- 1. При вступлении в группу по коду автоматически ставим ученику уровень группы (если задан)
CREATE OR REPLACE FUNCTION public.join_group(p_code text)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_gid uuid;
  v_group_level_id integer;
  v_group_mod_id integer;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  SELECT id, current_level_id
  INTO v_gid, v_group_level_id
  FROM public.groups
  WHERE invite_code = upper(btrim(p_code)) AND archived_at IS NULL;

  IF v_gid IS NULL THEN
    RAISE EXCEPTION 'Группа с таким кодом не найдена';
  END IF;

  INSERT INTO public.group_members (group_id, student_id)
  VALUES (v_gid, v_uid)
  ON CONFLICT DO NOTHING;

  IF v_group_level_id IS NOT NULL THEN
    SELECT id INTO v_group_mod_id
    FROM public.modules
    WHERE level_id = v_group_level_id AND status = 'published'
    ORDER BY sort, number
    LIMIT 1;
  END IF;

  UPDATE public.profiles
  SET
    study_mode = 'group',
    onboarding_completed_at = coalesce(onboarding_completed_at, now()),
    current_level_id = coalesce(v_group_level_id, current_level_id),
    current_module_id = CASE
      WHEN v_group_level_id IS NOT NULL THEN v_group_mod_id
      ELSE current_module_id
    END,
    placement_completed_at = coalesce(placement_completed_at, now())
  WHERE id = v_uid;

  RETURN v_gid;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.join_group(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.join_group(text) TO authenticated, service_role;

-- 2. Запрещаем ученикам, состоящим в группе, самостоятельно менять уровень через apply_placement_level
CREATE OR REPLACE FUNCTION public.apply_placement_level(p_level_number integer)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_role text;
  v_study_mode text;
  v_in_group boolean;
  v_lv_id integer;
  v_mod_id integer;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  SELECT role, study_mode INTO v_role, v_study_mode
  FROM public.profiles
  WHERE id = v_uid;

  SELECT EXISTS (
    SELECT 1 FROM public.group_members WHERE student_id = v_uid
  ) INTO v_in_group;

  IF coalesce(v_role, 'student') = 'student' AND (v_study_mode = 'group' OR v_in_group) THEN
    RAISE EXCEPTION 'Уровень ученика в группе назначает преподаватель';
  END IF;

  SELECT id INTO v_lv_id
  FROM public.levels
  WHERE number = p_level_number AND status = 'published'
  LIMIT 1;

  IF v_lv_id IS NULL THEN
    RAISE EXCEPTION 'Уровень не найден';
  END IF;

  SELECT id INTO v_mod_id
  FROM public.modules
  WHERE level_id = v_lv_id AND status = 'published'
  ORDER BY sort, number
  LIMIT 1;

  UPDATE public.profiles
  SET
    current_level_id = v_lv_id,
    current_module_id = v_mod_id,
    placement_completed_at = coalesce(placement_completed_at, now())
  WHERE id = v_uid;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.apply_placement_level(integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.apply_placement_level(integer) TO authenticated, service_role;

COMMIT;
