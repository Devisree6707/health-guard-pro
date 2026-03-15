
-- Fix the overly permissive audit_logs insert policy
DROP POLICY "System can insert audit logs" ON public.audit_logs;

-- Only authenticated users can insert audit logs, and user_id must match their own
CREATE POLICY "Authenticated users can insert audit logs" ON public.audit_logs 
FOR INSERT TO authenticated 
WITH CHECK (user_id = auth.uid() OR user_id IS NULL);
