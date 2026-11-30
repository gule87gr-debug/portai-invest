CREATE OR REPLACE FUNCTION public.protect_trial_entitlements() RETURNS trigger LANGUAGE plpgsql SET search_path = '' AS $$
BEGIN
  IF auth.role() = 'service_role' THEN
    IF TG_OP = 'DELETE' THEN RETURN OLD; END IF;
    RETURN NEW;
  END IF;
  IF TG_OP = 'DELETE' THEN
    IF OLD.trial_used OR OLD.pro_trial_active THEN RAISE EXCEPTION 'Trial eligibility cannot be reset by deleting settings' USING ERRCODE = '42501'; END IF;
    RETURN OLD;
  END IF;
  IF TG_OP = 'INSERT' THEN
    IF NEW.trial_used OR NEW.pro_trial_active OR NEW.trial_start_date IS NOT NULL OR NEW.trial_end_date IS NOT NULL THEN
      RAISE EXCEPTION 'Trial entitlements are managed by authenticated server actions' USING ERRCODE = '42501';
    END IF;
  ELSE
    IF NEW.user_id IS DISTINCT FROM OLD.user_id OR NEW.trial_used IS DISTINCT FROM OLD.trial_used OR NEW.pro_trial_active IS DISTINCT FROM OLD.pro_trial_active OR NEW.trial_start_date IS DISTINCT FROM OLD.trial_start_date OR NEW.trial_end_date IS DISTINCT FROM OLD.trial_end_date THEN
      RAISE EXCEPTION 'Trial entitlements are managed by authenticated server actions' USING ERRCODE = '42501';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.protect_trial_entitlements() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER protect_trial_entitlements BEFORE INSERT OR UPDATE OR DELETE ON public.user_settings FOR EACH ROW EXECUTE FUNCTION public.protect_trial_entitlements();
CREATE INDEX IF NOT EXISTS chat_messages_session_id_idx ON public.chat_messages(session_id);
CREATE INDEX IF NOT EXISTS chat_sessions_user_id_idx ON public.chat_sessions(user_id);