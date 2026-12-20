-- ============================================================================
-- ARABIC ROOM — Видеокласс и прямой эфир (совместимость с live.darulmaarif.ru):
-- таблицы live_audience и live_allowed, функции live_whoami, live_audience_get,
-- live_audience_set, live_notify и настройка URL видеосервера app_settings
-- ============================================================================

-- 1. Настройки платформы (адрес видеосервера по умолчанию: https://live.darulmaarif.ru)
CREATE TABLE IF NOT EXISTS public.app_settings (
  key text PRIMARY KEY,
  value text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.app_settings ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.app_settings TO authenticated;
GRANT ALL ON public.app_settings TO service_role;

DROP POLICY IF EXISTS "app_settings_select" ON public.app_settings;
CREATE POLICY "app_settings_select" ON public.app_settings FOR SELECT TO authenticated
  USING (true);

DROP POLICY IF EXISTS "app_settings_admin_insert" ON public.app_settings;
CREATE POLICY "app_settings_admin_insert" ON public.app_settings FOR INSERT TO authenticated
  WITH CHECK ((SELECT private.is_admin()));

DROP POLICY IF EXISTS "app_settings_admin_update" ON public.app_settings;
CREATE POLICY "app_settings_admin_update" ON public.app_settings FOR UPDATE TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));

DROP POLICY IF EXISTS "app_settings_admin_delete" ON public.app_settings;
CREATE POLICY "app_settings_admin_delete" ON public.app_settings FOR DELETE TO authenticated
  USING ((SELECT private.is_admin()));

INSERT INTO public.app_settings (key, value)
VALUES ('live_server_url', 'https://live.darulmaarif.ru')
ON CONFLICT (key) DO NOTHING;

-- 2. Таблицы управления допуском учеников к эфиру («Всем» / «Выбранным»)
CREATE TABLE IF NOT EXISTS public.live_audience (
  teacher_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  section text NOT NULL CHECK (section IN ('male', 'female')),
  mode text NOT NULL DEFAULT 'all' CHECK (mode IN ('all', 'selected')),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (teacher_id, section)
);
ALTER TABLE public.live_audience ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS public.live_allowed (
  teacher_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (teacher_id, student_id)
);
CREATE INDEX IF NOT EXISTS live_allowed_student_id_idx ON public.live_allowed (student_id);
ALTER TABLE public.live_allowed ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.live_audience, public.live_allowed TO authenticated;
GRANT ALL ON public.live_audience, public.live_allowed TO service_role;

DROP POLICY IF EXISTS "live_audience_select" ON public.live_audience;
CREATE POLICY "live_audience_select" ON public.live_audience FOR SELECT TO authenticated
  USING (teacher_id = (SELECT auth.uid()) OR (SELECT private.is_admin()));

DROP POLICY IF EXISTS "live_allowed_select" ON public.live_allowed;
CREATE POLICY "live_allowed_select" ON public.live_allowed FOR SELECT TO authenticated
  USING (
    teacher_id = (SELECT auth.uid())
    OR student_id = (SELECT auth.uid())
    OR (SELECT private.is_admin())
  );

-- 3. Внутренняя проверка допуска ученика к эфиру преподавателя по отделению (male / female)
CREATE OR REPLACE FUNCTION private.live_ok(t uuid, sec text, s uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT coalesce(
    (SELECT a.mode FROM public.live_audience a WHERE a.teacher_id = t AND a.section = sec),
    'all'
  ) = 'all'
  OR EXISTS (
    SELECT 1 FROM public.live_allowed l WHERE l.teacher_id = t AND l.student_id = s
  );
$$;

REVOKE EXECUTE ON FUNCTION private.live_ok(uuid, text, uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION private.live_ok(uuid, text, uuid) TO service_role;

-- 4. Функция идентификации пользователя для видеосервера (live.darulmaarif.ru)
-- Роль admin маппится в 'teacher' для видеосервера, чтобы администратор мог вести эфиры как преподаватель.
CREATE OR REPLACE FUNCTION public.live_whoami()
RETURNS json
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT json_build_object(
    'id', p.id,
    'name', coalesce(nullif(btrim(p.full_name), ''), 'Без имени'),
    'role', CASE WHEN p.role IN ('teacher', 'admin') THEN 'teacher' ELSE p.role END,
    'app_role', p.role,
    'sections', CASE
      WHEN p.role IN ('teacher', 'admin') THEN (
        SELECT coalesce(json_agg(DISTINCT g.section), '[]'::json)
        FROM public.groups g
        WHERE (g.teacher_id = p.id OR p.role = 'admin')
          AND g.archived_at IS NULL
          AND g.section IS NOT NULL
      )
    END,
    'classes', CASE
      WHEN p.role NOT IN ('teacher', 'admin') THEN (
        SELECT coalesce(
          json_agg(
            json_build_object(
              'teacher_id', g.teacher_id,
              'section', g.section,
              'group_name', g.name,
              'live', private.live_ok(g.teacher_id, g.section, p.id)
            )
          ),
          '[]'::json
        )
        FROM public.group_members m
        JOIN public.groups g ON g.id = m.group_id
        WHERE m.student_id = p.id
          AND g.archived_at IS NULL
          AND g.section IS NOT NULL
      )
    END
  )
  FROM public.profiles p
  WHERE p.id = (SELECT auth.uid());
$$;

-- 5. Получение списков учеников мужского и женского отделений с отметками допуска к эфиру
CREATE OR REPLACE FUNCTION public.live_audience_get()
RETURNS json
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_res json;
BEGIN
  IF v_uid IS NULL OR NOT (SELECT private.is_teacher()) THEN
    RAISE EXCEPTION 'Доступно только преподавателям и администраторам';
  END IF;

  SELECT json_object_agg(
    sec,
    json_build_object(
      'mode', coalesce((SELECT a.mode FROM public.live_audience a WHERE a.teacher_id = v_uid AND a.section = sec), 'all'),
      'students', coalesce((
        SELECT json_agg(
          json_build_object(
            'id', x.id,
            'name', x.name,
            'group', x.grp,
            'on', EXISTS (SELECT 1 FROM public.live_allowed l WHERE l.teacher_id = v_uid AND l.student_id = x.id)
          )
          ORDER BY x.name
        )
        FROM (
          SELECT DISTINCT ON (p.id)
            p.id,
            coalesce(nullif(btrim(p.full_name), ''), 'Без имени') AS name,
            g.name AS grp
          FROM public.group_members m
          JOIN public.groups g ON g.id = m.group_id
          JOIN public.profiles p ON p.id = m.student_id
          WHERE g.teacher_id = v_uid
            AND g.archived_at IS NULL
            AND g.section = sec
            AND p.id <> v_uid
          ORDER BY p.id, g.created_at
        ) x
      ), '[]'::json)
    )
  )
  INTO v_res
  FROM unnest(ARRAY['male', 'female']) AS sec;

  RETURN v_res;
END;
$$;

-- 6. Сохранение режима допуска («all» / «selected») и выбранных учеников по отделению
CREATE OR REPLACE FUNCTION public.live_audience_set(
  p_section text,
  p_mode text,
  p_ids uuid[] DEFAULT '{}'
)
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_cnt integer := 0;
BEGIN
  IF v_uid IS NULL OR NOT (SELECT private.is_teacher()) THEN
    RAISE EXCEPTION 'Доступно только преподавателям и администраторам';
  END IF;
  IF p_section NOT IN ('male', 'female') THEN
    RAISE EXCEPTION 'Неизвестное отделение (ожидается male или female)';
  END IF;
  IF p_mode NOT IN ('all', 'selected') THEN
    RAISE EXCEPTION 'Неизвестный режим допуска (ожидается all или selected)';
  END IF;

  INSERT INTO public.live_audience (teacher_id, section, mode, updated_at)
  VALUES (v_uid, p_section, p_mode, now())
  ON CONFLICT (teacher_id, section) DO UPDATE
    SET mode = EXCLUDED.mode,
        updated_at = now();

  DELETE FROM public.live_allowed l
  WHERE l.teacher_id = v_uid
    AND EXISTS (
      SELECT 1
      FROM public.group_members m
      JOIN public.groups g ON g.id = m.group_id
      WHERE m.student_id = l.student_id
        AND g.teacher_id = v_uid
        AND g.section = p_section
    );

  INSERT INTO public.live_allowed (teacher_id, student_id)
  SELECT DISTINCT v_uid, m.student_id
  FROM public.group_members m
  JOIN public.groups g ON g.id = m.group_id
  WHERE g.teacher_id = v_uid
    AND g.archived_at IS NULL
    AND g.section = p_section
    AND m.student_id = ANY (coalesce(p_ids, '{}'))
  ON CONFLICT DO NOTHING;

  GET DIAGNOSTICS v_cnt = ROW_COUNT;
  RETURN json_build_object('section', p_section, 'mode', p_mode, 'selected', v_cnt);
END;
$$;

-- 7. Рассылка приглашения на прямой эфир строго допущенным ученикам отделения
CREATE OR REPLACE FUNCTION public.live_notify(
  p_title text,
  p_body text,
  p_section text DEFAULT NULL
)
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_sec text;
  v_mid uuid;
  v_ids uuid[];
  v_out json[] := '{}';
BEGIN
  IF v_uid IS NULL OR NOT (SELECT private.is_teacher()) THEN
    RAISE EXCEPTION 'Доступно только преподавателям и администраторам';
  END IF;
  IF length(btrim(coalesce(p_title, ''))) = 0 THEN
    RAISE EXCEPTION 'Введите заголовок уведомления';
  END IF;
  IF p_section IS NOT NULL AND p_section NOT IN ('male', 'female') THEN
    RAISE EXCEPTION 'Неизвестное отделение';
  END IF;

  FOREACH v_sec IN ARRAY (CASE WHEN p_section IS NULL THEN ARRAY['male', 'female'] ELSE ARRAY[p_section] END) LOOP
    SELECT array_agg(DISTINCT m.student_id)
    INTO v_ids
    FROM public.group_members m
    JOIN public.groups g ON g.id = m.group_id
    WHERE g.teacher_id = v_uid
      AND g.archived_at IS NULL
      AND g.section = v_sec
      AND m.student_id <> v_uid
      AND private.live_ok(v_uid, v_sec, m.student_id);

    CONTINUE WHEN v_ids IS NULL;

    INSERT INTO public.messages (sender_id, title, body, audience, audience_ref, audience_label)
    VALUES (
      v_uid,
      left(btrim(p_title), 120),
      left(coalesce(p_body, ''), 4000),
      'section',
      v_sec,
      CASE v_sec WHEN 'male' THEN 'Мужской класс · эфир' ELSE 'Женский класс · эфир' END
    )
    RETURNING id INTO v_mid;

    INSERT INTO public.message_recipients (message_id, student_id)
    SELECT v_mid, unnest(v_ids)
    ON CONFLICT DO NOTHING;

    v_out := v_out || json_build_object('id', v_mid, 'section', v_sec, 'count', array_length(v_ids, 1));
  END LOOP;

  RETURN array_to_json(v_out);
END;
$$;

-- 8. Обновление URL видеосервера администратором
CREATE OR REPLACE FUNCTION public.set_live_server_url(p_url text)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_clean text := regexp_replace(btrim(coalesce(p_url, '')), '/+$', '');
BEGIN
  IF (SELECT auth.uid()) IS NULL OR NOT (SELECT private.is_admin()) THEN
    RAISE EXCEPTION 'Изменять адрес видеосервера может только администратор';
  END IF;
  IF v_clean !~ '^https://[a-zA-Z0-9.-]+(:[0-9]+)?(/.*)?$' THEN
    RAISE EXCEPTION 'Укажите корректный HTTPS-адрес видеосервера (например, https://live.darulmaarif.ru)';
  END IF;

  INSERT INTO public.app_settings (key, value, updated_at)
  VALUES ('live_server_url', v_clean, now())
  ON CONFLICT (key) DO UPDATE
    SET value = EXCLUDED.value,
        updated_at = now();

  RETURN v_clean;
END;
$$;

-- 9. Права вызова RPC
REVOKE EXECUTE ON FUNCTION public.live_whoami() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.live_whoami() TO authenticated, service_role;

REVOKE EXECUTE ON FUNCTION public.live_audience_get() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.live_audience_get() TO authenticated, service_role;

REVOKE EXECUTE ON FUNCTION public.live_audience_set(text, text, uuid[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.live_audience_set(text, text, uuid[]) TO authenticated, service_role;

REVOKE EXECUTE ON FUNCTION public.live_notify(text, text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.live_notify(text, text, text) TO authenticated, service_role;

REVOKE EXECUTE ON FUNCTION public.set_live_server_url(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.set_live_server_url(text) TO authenticated, service_role;
