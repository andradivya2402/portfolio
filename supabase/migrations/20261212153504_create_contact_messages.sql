/*
# Create contact_messages table (single-tenant, no auth)

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - sender's full name from the portfolio contact form
  - `email` (text, not null) - sender's email address for reply
  - `subject` (text, not null) - message subject line
  - `message` (text, not null) - message body
  - `created_at` (timestamptz, defaults to now)

2. Security
- Enable Row Level Security on `contact_messages`.
- Grant INSERT to `anon` and `authenticated` (the public contact form writes rows).
- Grant SELECT and DELETE only to `service_role` so the site owner (via server-side access) can read submissions; anonymous visitors can never read anyone's messages.
- INSERT-only for anon: visitors can submit but not read, modify or delete messages.

3. Notes
- Single-tenant portfolio contact form; no sign-in required.
- No UPDATE policy: submitted messages are immutable through the public API.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON contact_messages TO anon, authenticated;
GRANT SELECT, DELETE ON contact_messages TO service_role;

DROP POLICY IF EXISTS "Anyone can submit a contact message" ON contact_messages;
CREATE POLICY "Anyone can submit a contact message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);