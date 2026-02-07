# Deployment Guide

Complete instructions for deploying Signs From Heaven, including environment configuration, Supabase setup, Resend email integration, and email delivery troubleshooting.

---

## Table of Contents

1. [Environment Variables](#environment-variables)
2. [Build and Deploy](#build-and-deploy)
3. [Supabase Setup](#supabase-setup)
4. [Resend Email Setup](#resend-email-setup)
5. [Edge Function Deployment](#edge-function-deployment)
6. [Domain and DNS Configuration](#domain-and-dns-configuration)
7. [Email Delivery Troubleshooting](#email-delivery-troubleshooting)
8. [Supabase CLI (Optional)](#supabase-cli-optional)

---

## Environment Variables

### Frontend Variables (`.env` file)

These are required for the frontend application:

```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Get these from your Supabase project dashboard under **Settings > API**.

### Backend Secrets (Supabase Edge Function Secrets)

These must be set in the Supabase dashboard, **not** in the `.env` file:

| Secret             | Where to Set                                       | Notes                              |
|--------------------|----------------------------------------------------|------------------------------------|
| `RESEND_API_KEY`   | Supabase Dashboard > Edge Functions > Secrets      | Starts with `re_`                  |
| `SUPABASE_URL`     | Auto-configured by Supabase                        | Do not set manually                |
| `SUPABASE_SERVICE_ROLE_KEY` | Auto-configured by Supabase             | Do not set manually                |
| `SUPABASE_DB_URL`  | Auto-configured by Supabase                        | Do not set manually                |

**Important:** Never add `RESEND_API_KEY` to the `.env` file. Edge Functions cannot read local `.env` files -- secrets must be configured through the Supabase dashboard.

---

## Build and Deploy

### Production Build

```bash
npm run build
```

This outputs static files to the `dist/` directory.

### Hosting

The `dist/` folder can be deployed to any static hosting service (Netlify, Vercel, Cloudflare Pages, etc.). Ensure that your hosting provider is configured for SPA routing (all paths should serve `index.html`).

---

## Supabase Setup

### Project Configuration

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Copy the **Project URL** and **anon public key** from **Settings > API**
3. Add them to your `.env` file as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`

### Database Migrations

The project includes 3 migrations in `supabase/migrations/`. These create the `contact_submissions` table, set up RLS policies, and add security enhancements. See [DATABASE.md](DATABASE.md) for full schema details.

### Auth Connection Strategy

The Supabase Auth server may default to a fixed 10 connections. For better scalability:

1. Go to **Supabase Dashboard > Authentication > Settings**
2. Find **Connection Pooling** or **Database Connections**
3. Change from fixed (10 connections) to percentage-based (10-15% recommended)

| Instance Size | Recommended % | Approx Connections |
|--------------|---------------|-------------------|
| Free Tier    | 10%           | 6 connections     |
| Pro          | 10-15%        | 12-18 connections |
| Enterprise   | 10-20%        | 20-40 connections |

---

## Resend Email Setup

The contact form uses [Resend](https://resend.com) to send transactional emails.

### Step 1: Create a Resend Account

1. Sign up at [resend.com](https://resend.com)
2. Navigate to [API Keys](https://resend.com/api-keys)
3. Create a new API key:
   - Name: "Signs From Heaven Production"
   - Permission: "Sending Access" or "Full Access"
4. Copy the key (starts with `re_`) -- you can only view it once

### Step 2: Verify Your Domain

1. Go to [Resend Domains](https://resend.com/domains)
2. Click "Add Domain" and enter `signsfromheaven.org`
3. Resend will display required DNS records (SPF, DKIM)
4. Add these records to your domain registrar (Epik)
5. Wait for verification (can take up to 24-48 hours)
6. All three should show green checkmarks: Domain Verified, SPF Record, DKIM Record

### Step 3: Add API Key to Supabase

1. Go to your Supabase project dashboard
2. Navigate to **Edge Functions**
3. Click on the `contact-form` function
4. Find the **Secrets** section
5. Add a new secret:
   - **Name:** `RESEND_API_KEY`
   - **Value:** your `re_...` key
6. Save and redeploy the function if prompted

### Step 4: Verify

1. Submit a test message through the contact form
2. Check the Supabase database (`contact_submissions` table) for the new entry
3. Check the `email_sent` column -- should be `true`
4. Check your inbox for the notification email
5. Check the [Resend email logs](https://resend.com/emails) for delivery status

---

## Edge Function Deployment

The `contact-form` Edge Function handles form submissions and email delivery.

**Source:** `supabase/functions/contact-form/index.ts`

### What It Does

1. Validates that all required fields are present (name, email, subject, message)
2. Saves the submission to the `contact_submissions` table using the service role key
3. If `RESEND_API_KEY` is configured, sends two emails via Resend:
   - **Notification** to the site owner with form details and reply-to set to the submitter's email
   - **Confirmation** to the submitter with a branded HTML template
4. Updates the `email_sent` flag in the database if the notification email succeeds
5. Returns a JSON response with success status and email delivery status

### Deployment

Edge Functions are deployed through the Supabase dashboard or via the tools in the development environment. After modifying the function code, it must be redeployed for changes to take effect.

---

## Domain and DNS Configuration

### Email Receiving Setup

The site sends notification emails to the site owner. For emails to arrive, the destination address must be able to receive mail.

**Option A: Email Forwarding (Recommended, Free)**

Set up forwarding at your domain registrar (Epik):
1. Log into your registrar account
2. Find **Email Forwarding** under domain settings
3. Create a forwarding rule from your domain address to your personal email
4. Verify the forwarding by clicking the confirmation link
5. Wait 5-10 minutes for activation
6. Test by sending an email to the forwarded address

**Option B: Custom Domain with Email Provider**

Set up your domain as a custom domain with your email provider (e.g., ProtonMail Professional at $6.99/month):
1. Add the domain in your email provider's settings
2. Configure the MX, SPF, DKIM, and DMARC DNS records as instructed
3. Create the desired mailbox address
4. Wait for domain verification (up to 24 hours)

**Option C: Direct Delivery**

Modify the Edge Function to send directly to your personal email address instead of the domain address. This works immediately with no DNS configuration.

### DNS Records Checklist

For email sending to work properly:

| Record Type | Purpose                | Where to Add        |
|-------------|------------------------|---------------------|
| SPF (TXT)   | Authorizes Resend to send on behalf of your domain | Domain registrar |
| DKIM (TXT)  | Email authentication signature | Domain registrar |
| DMARC (TXT) | Email policy enforcement | Domain registrar |
| MX          | Routes incoming email to your mail server | Domain registrar (only if receiving email) |

---

## Email Delivery Troubleshooting

### Diagnostic Steps

If emails are not arriving, work through these checks in order:

**1. Check Resend Logs (Most Important)**

Go to [resend.com/emails](https://resend.com/emails) and review the status of recent sends:

| Status      | Meaning                                              | Action                              |
|-------------|------------------------------------------------------|-------------------------------------|
| Delivered   | Email reached the destination server                 | Check spam folder, check forwarding |
| Bounced     | Destination mailbox does not exist                   | Set up email forwarding or change destination |
| Failed      | Sending error (auth, domain verification)            | Check API key, verify domain in Resend |
| No emails   | API key not configured                               | Add `RESEND_API_KEY` to Supabase secrets |

**2. Check Spam Folders**

Email providers with aggressive filtering (ProtonMail, Gmail) may catch new sender domains:
- Check Spam/Junk folder
- Check Trash folder
- Search for "Contact Form:" or "signsfromheaven.org"
- Add the sender address to your contacts and allow list

**3. Test Direct Email Reception**

Send a manual test email from any personal account to your domain address:
- If it arrives: the address works, the issue is with Resend or the Edge Function
- If it does not arrive: the email address cannot receive mail (set up forwarding)

**4. Check Edge Function Logs**

In the Supabase dashboard, navigate to **Edge Functions > contact-form > Logs** and look for:
- `"RESEND_API_KEY not configured"` -- add the secret
- `"Authorization failed"` -- API key is invalid or expired
- `"Domain not verified"` -- complete domain verification in Resend
- `"Notification email failed"` -- check the error detail for the specific cause

**5. Verify DNS Records**

Use [MX Toolbox](https://mxtoolbox.com/SuperTool.aspx) to check SPF, DKIM, and DMARC records for your domain.

### Common Issues

| Problem                          | Cause                                     | Solution                                     |
|----------------------------------|-------------------------------------------|----------------------------------------------|
| "Email Sent: No" in response     | `RESEND_API_KEY` not set in Supabase      | Add the secret to Edge Function secrets      |
| Emails bounce                    | Destination address does not exist         | Set up email forwarding or change destination|
| "Domain not verified" error      | DNS records not configured for Resend      | Add SPF/DKIM records, wait for propagation   |
| Emails in spam                   | New sender domain, missing DMARC           | Add DMARC record, add sender to allow list   |
| Emails delivered but not arriving | Forwarding not configured                 | Set up forwarding at domain registrar        |
| "Authorization failed"           | Invalid or expired API key                 | Create a new key in Resend, update the secret|

---

## Supabase CLI (Optional)

The Supabase CLI provides an alternative way to manage secrets and deployments from the command line.

### Installation

```bash
# macOS / Linux
brew install supabase/tap/supabase

# Windows (via Scoop)
scoop bucket add supabase https://github.com/supabase/scoop-bucket.git
scoop install supabase

# All platforms (via npm)
npm install -g supabase
```

### Usage

```bash
# Login
supabase login

# Link your project (use your project reference ID)
supabase link --project-ref YOUR_PROJECT_REF

# Set a secret
supabase secrets set RESEND_API_KEY=re_your_key_here

# List secrets (names only, values hidden)
supabase secrets list
```

---

## Quick Reference

| Resource          | URL                                      |
|-------------------|------------------------------------------|
| Supabase Dashboard | `https://supabase.com/dashboard`        |
| Resend Dashboard  | `https://resend.com/overview`             |
| Resend API Keys   | `https://resend.com/api-keys`             |
| Resend Domains    | `https://resend.com/domains`              |
| Resend Email Logs | `https://resend.com/emails`               |
| MX Toolbox        | `https://mxtoolbox.com`                   |
| Supabase Status   | `https://status.supabase.com`             |
| Resend Status     | `https://status.resend.com`               |
