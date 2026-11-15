CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

CREATE OR REPLACE FUNCTION public.is_platform_admin(_user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT public.has_role(_user_id, 'super_admin') OR public.has_role(_user_id, 'admin')
$$;

CREATE OR REPLACE FUNCTION public.review_teacher_application(_user_id uuid, _approve boolean, _note text DEFAULT NULL)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.is_platform_admin(auth.uid()) THEN
    RAISE EXCEPTION 'not authorized' USING ERRCODE = '42501';
  END IF;
  UPDATE public.teacher_applications
    SET status = CASE WHEN _approve THEN 'approved' ELSE 'rejected' END,
        review_note = left(_note, 1000), reviewed_by = auth.uid(), reviewed_at = now()
    WHERE user_id = _user_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'application not found'; END IF;
  IF _approve THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (_user_id, 'teacher') ON CONFLICT DO NOTHING;
  ELSE
    DELETE FROM public.user_roles WHERE user_id = _user_id AND role = 'teacher';
  END IF;
  INSERT INTO public.audit_log (actor_id, action, target_id, details)
    VALUES (auth.uid(), CASE WHEN _approve THEN 'teacher_approved' ELSE 'teacher_rejected' END, _user_id, jsonb_build_object('note', left(_note, 1000)));
END;
$$;
REVOKE ALL ON FUNCTION public.review_teacher_application(uuid, boolean, text) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.review_teacher_application(uuid, boolean, text) TO authenticated;

CREATE OR REPLACE FUNCTION public.manage_platform_admin(_user_id uuid, _grant boolean)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE caller uuid := auth.uid();
DECLARE owner_id uuid;
BEGIN
  SELECT id INTO owner_id FROM auth.users WHERE lower(email) = 'timoteohenriquejr@gmail.com' LIMIT 1;
  IF caller IS NULL OR caller <> owner_id OR NOT public.has_role(caller, 'super_admin') THEN
    RAISE EXCEPTION 'only platform owner may manage admins' USING ERRCODE = '42501';
  END IF;
  IF _user_id = owner_id THEN RAISE EXCEPTION 'owner role cannot be changed' USING ERRCODE = '42501'; END IF;
  IF NOT EXISTS (SELECT 1 FROM auth.users WHERE id = _user_id) THEN RAISE EXCEPTION 'user not found'; END IF;
  IF _grant THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (_user_id, 'admin') ON CONFLICT DO NOTHING;
    INSERT INTO public.audit_log (actor_id, action, target_id) VALUES (caller, 'administrator_created', _user_id);
  ELSE
    DELETE FROM public.user_roles WHERE user_id = _user_id AND role = 'admin';
    INSERT INTO public.audit_log (actor_id, action, target_id) VALUES (caller, 'administrator_removed', _user_id);
  END IF;
END;
$$;
REVOKE ALL ON FUNCTION public.manage_platform_admin(uuid, boolean) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.manage_platform_admin(uuid, boolean) TO authenticated;

CREATE OR REPLACE FUNCTION public.manage_secondary_role(_user_id uuid, _role public.app_role, _grant boolean)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.has_role(auth.uid(), 'super_admin') THEN RAISE EXCEPTION 'only super administrator may manage roles' USING ERRCODE = '42501'; END IF;
  IF _user_id = auth.uid() OR _role = 'super_admin' THEN RAISE EXCEPTION 'protected role or self-change denied' USING ERRCODE = '42501'; END IF;
  IF _grant THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (_user_id, _role) ON CONFLICT DO NOTHING;
  ELSE
    DELETE FROM public.user_roles WHERE user_id = _user_id AND role = _role;
  END IF;
  INSERT INTO public.audit_log (actor_id, action, target_id, details)
    VALUES (auth.uid(), CASE WHEN _grant THEN 'role_granted' ELSE 'role_removed' END, _user_id, jsonb_build_object('role', _role::text));
END;
$$;
REVOKE ALL ON FUNCTION public.manage_secondary_role(uuid, public.app_role, boolean) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.manage_secondary_role(uuid, public.app_role, boolean) TO authenticated;

CREATE OR REPLACE FUNCTION public.protect_super_admin_role()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE owner_id uuid;
BEGIN
  SELECT id INTO owner_id FROM auth.users WHERE lower(email) = 'timoteohenriquejr@gmail.com' LIMIT 1;
  IF OLD.role = 'super_admin' OR OLD.user_id = owner_id THEN RAISE EXCEPTION 'super administrator role is protected' USING ERRCODE = '42501'; END IF;
  RETURN OLD;
END;
$$;
CREATE TRIGGER protect_super_admin_role_delete BEFORE DELETE ON public.user_roles
  FOR EACH ROW EXECUTE FUNCTION public.protect_super_admin_role();

CREATE OR REPLACE FUNCTION public.protect_super_admin_update()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE owner_id uuid;
BEGIN
  SELECT id INTO owner_id FROM auth.users WHERE lower(email) = 'timoteohenriquejr@gmail.com' LIMIT 1;
  IF OLD.role = 'super_admin' OR OLD.user_id = owner_id THEN RAISE EXCEPTION 'super administrator role is protected' USING ERRCODE = '42501'; END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER protect_super_admin_role_update BEFORE UPDATE ON public.user_roles
  FOR EACH ROW EXECUTE FUNCTION public.protect_super_admin_update();

CREATE OR REPLACE FUNCTION public.protect_owner_profile()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE owner_id uuid;
BEGIN
  SELECT id INTO owner_id FROM auth.users WHERE lower(email) = 'timoteohenriquejr@gmail.com' LIMIT 1;
  IF OLD.id = owner_id AND auth.uid() IS DISTINCT FROM owner_id THEN RAISE EXCEPTION 'only platform owner may change owner profile' USING ERRCODE = '42501'; END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER protect_owner_profile_update BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.protect_owner_profile();

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE m jsonb := COALESCE(NEW.raw_user_meta_data, '{}'::jsonb);
BEGIN
  INSERT INTO public.profiles (id, display_name, academic_level, country, preferred_language, french_level)
  VALUES (NEW.id, left(COALESCE(m->>'display_name', m->>'full_name', split_part(NEW.email, '@', 1)), 120),
    left(m->>'academic_level', 120), left(m->>'country', 80), left(m->>'preferred_language', 40), left(m->>'french_level', 10))
  ON CONFLICT (id) DO NOTHING;
  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'student') ON CONFLICT DO NOTHING;
  IF m->>'account_type' = 'teacher' THEN
    INSERT INTO public.teacher_applications (user_id, full_name, country, specialization, experience, qualifications, institution, bio)
    VALUES (NEW.id, left(COALESCE(m->>'display_name', ''), 120), left(COALESCE(m->>'country', ''), 80),
      left(COALESCE(m->>'specialization', ''), 200), left(COALESCE(m->>'experience', ''), 1000),
      left(COALESCE(m->>'qualifications', ''), 1000), left(COALESCE(m->>'institution', ''), 200), left(COALESCE(m->>'bio', ''), 2000))
    ON CONFLICT DO NOTHING;
  END IF;
  INSERT INTO public.audit_log (actor_id, action, target_id) VALUES (NEW.id, 'account_created', NEW.id);
  RETURN NEW;
END;
$$;

INSERT INTO public.user_roles (user_id, role)
SELECT id, 'super_admin' FROM auth.users WHERE lower(email) = 'timoteohenriquejr@gmail.com' AND email_confirmed_at IS NOT NULL
ON CONFLICT DO NOTHING;