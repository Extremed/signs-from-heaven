/*
  # Fix Additional Security Issues

  ## Changes

  1. Remove Unused Indexes
    - Drop `idx_contact_submissions_created_at` (not being utilized)
    - Drop `idx_contact_submissions_email_sent` (not being utilized)
    - These indexes add overhead to INSERT operations without providing query benefits

  2. Fix Function Search Path Vulnerability
    - Update `is_potential_spam` function to use immutable search_path
    - Prevents potential security issues from search_path manipulation
    - Sets explicit schema resolution: public, pg_temp

  ## Security Notes

  - Unused indexes consume storage and slow down writes
  - Mutable search_path in SECURITY DEFINER functions is a security risk
  - Function now explicitly references schemas to prevent SQL injection
*/

-- Drop unused indexes to improve INSERT performance
DROP INDEX IF EXISTS idx_contact_submissions_created_at;
DROP INDEX IF EXISTS idx_contact_submissions_email_sent;

-- Recreate the spam detection function with proper search_path security
DROP FUNCTION IF EXISTS is_potential_spam(text, text, text);

CREATE OR REPLACE FUNCTION is_potential_spam(
  p_name text,
  p_email text,
  p_message text
) RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  -- Check for excessive special characters or URLs
  -- This is a basic check - can be enhanced
  RETURN (
    -- Too many URLs in message
    (p_message ~* 'https?://.*https?://' AND
     length(regexp_replace(p_message, '[^h]', '', 'g')) > 10)
    -- Suspicious patterns
    OR p_message ~* '(viagra|cialis|casino|lottery|winner)'
    -- Email domain doesn't match common providers and has numbers
    OR (p_email ~* '\d{3,}.*@' AND NOT p_email ~* '@(gmail|yahoo|hotmail|outlook)')
  );
END;
$$;

-- Grant execute permission to anon role
GRANT EXECUTE ON FUNCTION is_potential_spam(text, text, text) TO anon;

COMMENT ON FUNCTION is_potential_spam(text, text, text) IS
  'Detects potential spam submissions with immutable search_path for security';
