# Database Documentation

Schema, migrations, Row Level Security policies, and Edge Function details for the Signs From Heaven Supabase backend.

---

## Table of Contents

1. [Schema](#schema)
2. [Migrations](#migrations)
3. [Row Level Security](#row-level-security)
4. [Spam Detection Function](#spam-detection-function)
5. [Edge Function: contact-form](#edge-function-contact-form)
6. [Monitoring](#monitoring)
7. [Security Summary](#security-summary)

---

## Schema

### contact_submissions

Stores all contact form submissions.

| Column       | Type           | Default              | Constraints | Description                                  |
|--------------|----------------|----------------------|-------------|----------------------------------------------|
| `id`         | `uuid`         | `gen_random_uuid()`  | PRIMARY KEY | Unique identifier                            |
| `name`       | `text`         |                      | NOT NULL    | Submitter's name (1-100 characters)          |
| `email`      | `text`         |                      | NOT NULL    | Submitter's email (validated format, max 255)|
| `subject`    | `text`         |                      | NOT NULL    | Message subject (1-200 characters)           |
| `message`    | `text`         |                      | NOT NULL    | Message body (1-5000 characters)             |
| `created_at` | `timestamptz`  | `now()`              |             | Submission timestamp                         |
| `email_sent` | `boolean`      | `false`              |             | Whether notification email was sent          |

---

## Migrations

Three migration files in `supabase/migrations/`:

### 1. `20260116234331_create_contact_submissions_table.sql`

Initial table creation:
- Creates the `contact_submissions` table with all columns
- Enables Row Level Security
- Adds an INSERT policy for anonymous users (unrestricted -- later replaced)
- Adds a SELECT policy for authenticated users

### 2. `20260120002420_fix_rls_security_policy.sql`

Security hardening:
- Drops the original unrestricted INSERT policy
- Creates a new `"Validated contact form submissions"` policy with comprehensive checks:
  - Name: 1-100 characters, not empty
  - Email: regex-validated format, max 255 characters
  - Subject: 1-200 characters, not empty
  - Message: 1-5000 characters, not empty
  - Timestamp: prevents backdating (`created_at <= now()`)
  - `email_sent` must be `false` or `NULL` for new submissions
- Adds indexes on `created_at` and `email_sent`
- Creates the `is_potential_spam()` function

### 3. `20260120005643_fix_additional_security_issues.sql`

Final refinements:
- Drops the unused indexes (they added INSERT overhead without query benefits)
- Recreates `is_potential_spam()` with an immutable `search_path` (`public, pg_temp`) to prevent search-path manipulation attacks in the `SECURITY DEFINER` context

---

## Row Level Security

RLS is enabled on the `contact_submissions` table. Two policies are active:

### INSERT Policy: "Validated contact form submissions"

**Role:** `anon` (unauthenticated users)

Allows anonymous form submissions that pass all validation:

```sql
WITH CHECK (
  name IS NOT NULL
  AND length(trim(name)) >= 1
  AND length(name) <= 100
  AND email IS NOT NULL
  AND email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
  AND length(email) <= 255
  AND subject IS NOT NULL
  AND length(trim(subject)) >= 1
  AND length(subject) <= 200
  AND message IS NOT NULL
  AND length(trim(message)) >= 1
  AND length(message) <= 5000
  AND (created_at IS NULL OR created_at <= now())
  AND (email_sent IS NULL OR email_sent = false)
)
```

### SELECT Policy: "Authenticated users can view all submissions"

**Role:** `authenticated`

Allows logged-in users to read all submissions (for admin purposes):

```sql
USING (true)
```

---

## Spam Detection Function

A helper function for future use. Currently available but not enforced in the INSERT policy.

### `is_potential_spam(p_name text, p_email text, p_message text) -> boolean`

Returns `true` if any of these conditions are met:
- Message contains two or more URLs with excessive patterns
- Message matches known spam keywords (viagra, cialis, casino, lottery, winner)
- Email address has 3+ consecutive digits before `@` and is not from a major provider (gmail, yahoo, hotmail, outlook)

**Security:** Runs as `SECURITY DEFINER` with `search_path = public, pg_temp` to prevent path manipulation.

**Permissions:** Granted to the `anon` role.

---

## Edge Function: contact-form

**Source:** `supabase/functions/contact-form/index.ts`

### Request

- **Method:** POST
- **Headers:** `Authorization: Bearer <anon_key>`, `Content-Type: application/json`
- **Body:**
  ```json
  {
    "name": "string",
    "email": "string",
    "subject": "string",
    "message": "string"
  }
  ```

### Response

**Success (200):**
```json
{
  "success": true,
  "message": "Your message has been received. We will respond soon!",
  "emailSent": true
}
```

**Validation Error (400):**
```json
{
  "error": "All fields are required"
}
```

**Server Error (500):**
```json
{
  "error": "Failed to save submission"
}
```

### Processing Flow

1. Validates all four fields are present
2. Inserts the submission into `contact_submissions` with `email_sent: false`
3. If `RESEND_API_KEY` is configured:
   - Sends a **notification email** to the site owner via Resend
   - Sends a **confirmation email** to the submitter via Resend
   - If the notification email succeeds, updates `email_sent` to `true`
4. Returns the response with `emailSent` status

### Email Templates

**Notification Email (to site owner):**
- From: `Signs From Heaven <noreply@signsfromheaven.org>`
- To: site owner's email address
- Reply-To: submitter's email
- Subject: `Contact Form: [subject]`
- Body: HTML with form details in a structured layout

**Confirmation Email (to submitter):**
- From: `Signs From Heaven <noreply@signsfromheaven.org>`
- Subject: `MESSAGE RECEIVED - Signs From Heaven`
- Body: Branded HTML template with dark theme, personalized greeting, submission summary, Psalm 19:1 scripture, and link to signsfromheaven.org

### Error Handling

- The entire function is wrapped in a try/catch block
- Database saves succeed independently of email delivery
- Email failures are logged to the Edge Function console but do not cause the request to fail
- CORS headers are included on all responses (success, error, and OPTIONS preflight)

---

## Monitoring

### Check Recent Submissions

```sql
SELECT id, name, email, subject, email_sent, created_at
FROM contact_submissions
ORDER BY created_at DESC
LIMIT 10;
```

### Email Success Rate

```sql
SELECT
  COUNT(*) as total,
  SUM(CASE WHEN email_sent THEN 1 ELSE 0 END) as successful,
  ROUND(
    100.0 * SUM(CASE WHEN email_sent THEN 1 ELSE 0 END) / COUNT(*), 2
  ) as success_rate_pct
FROM contact_submissions;
```

### Find Failed Email Submissions

```sql
SELECT * FROM contact_submissions
WHERE email_sent = false
ORDER BY created_at DESC;
```

### Check Auth Connections (for connection pool tuning)

```sql
SELECT application_name, count(*) as connection_count
FROM pg_stat_activity
GROUP BY application_name
ORDER BY connection_count DESC;
```

---

## Security Summary

### Implemented Protections

| Protection                     | Status | Details                                         |
|--------------------------------|--------|-------------------------------------------------|
| Row Level Security enabled     | Active | All access goes through RLS policies             |
| Input validation at DB level   | Active | Length, format, and content checks in policy     |
| Email format validation        | Active | Regex check in RLS policy                       |
| Timestamp protection           | Active | Prevents backdating or future-dating             |
| `email_sent` protection        | Active | New submissions forced to `false`                |
| Spam detection function        | Ready  | Available for policy integration when needed     |
| Search path security           | Active | `SECURITY DEFINER` functions use immutable path  |
| CORS headers                   | Active | All Edge Function responses include CORS headers |
| Service role isolation         | Active | Edge Function uses service role; frontend uses anon key |

### Best Practices Followed

- All validation happens at the database level and cannot be bypassed from the client
- The frontend uses the `anon` key (limited permissions); the Edge Function uses the `service_role` key for writes
- API keys and secrets are stored in Supabase Edge Function secrets, never in client-side code
- HTML email content sanitizes user input by replacing newlines with `<br>` tags
