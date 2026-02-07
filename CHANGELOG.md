# Changelog

All notable changes to the Signs From Heaven project.

---

## [1.3.0] - 2026-02-07

### Changed
- Replaced the header's transparent gradient background with a persistent semi-opaque dark background (`slate-900/90` with backdrop blur) so navigation links remain readable on all pages regardless of scroll position
- Reorganized all project documentation into a clean structure:
  - `README.md` -- project overview and quickstart
  - `FEATURES.md` -- comprehensive feature documentation
  - `DEPLOYMENT.md` -- environment setup, Supabase/Resend config, email troubleshooting
  - `DATABASE.md` -- schema, migrations, RLS, Edge Function details
  - `CONTRIBUTING.md` -- how to add pages, playlists, and extend the site
  - `CHANGELOG.md` -- version history (this file)

### Removed
- Consolidated and removed 11 redundant markdown files that covered overlapping email troubleshooting and setup topics
- Removed standalone test HTML files (`test-contact-form.html`, `test-delivery-verification.html`, `test-email-delivery.html`, `test-email-diagnostic.html`)

---

## [1.2.0] - 2026-01-20

### Added
- Dual email system: contact form now sends both a notification email to the site owner and a confirmation email to the submitter
- Professional HTML email templates with branded dark theme, personalized greetings, and scripture quotes
- Comprehensive RLS validation policy replacing the original unrestricted INSERT policy
  - Name validation (1-100 characters)
  - Email format validation (regex)
  - Subject validation (1-200 characters)
  - Message validation (1-5000 characters)
  - Timestamp and `email_sent` protection
- `is_potential_spam()` database function for future spam detection
- Security fix: immutable `search_path` on `SECURITY DEFINER` functions
- Multiple email troubleshooting and setup guides (later consolidated)

### Changed
- Edge Function (`contact-form`) updated to send dual emails via Resend API
- Confirmation email includes Psalm 19:1 scripture and link to signsfromheaven.org
- Dropped unused database indexes that added INSERT overhead without query benefits

---

## [1.1.0] - 2026-01-16

### Added
- Contact form page (`/contact`) with Supabase backend integration
- `contact_submissions` database table with RLS enabled
- Supabase Edge Function (`contact-form`) for processing form submissions
- Resend API integration for email notifications
- Email/phone/location contact information display
- Prayer requests section with scripture references (Ephesians 6:18, James 5:16)

---

## [1.0.0] - 2026-01-15

### Added
- Interactive home page with night sky video background and floating animated topic cards
- Nine biblical study pages:
  - The Star of the King
  - The Truth About the Star
  - Nine Warning Signs
  - Satan's Fall
  - Mark of the Beast
  - Age of Aquarius
  - Fulfilled Prophecies
  - Jupiter Reveals the Messiah
  - When America Divides Israel
- Music player with YouTube playlist integration (14 playlists across 3 categories)
- Dual-platform livestream page (Rumble with API polling, YouTube with channel-based detection)
- God's Name resource page
- Fasting resource page with eBook download
- eBook downloads: "The Rewards of Fasting" and "We Have Forgotten God's Name"
- Responsive navigation with desktop dropdown and mobile hamburger menu
- Related Topics cross-navigation component
- Custom medieval-themed design with Cinzel, Cormorant Garamond, and MedievalSharp fonts
- Glass-effect UI components with backdrop blur
- Social media links: X (Twitter), YouTube, Rumble, Zazzle Store
- Custom SVG icons for X, Rumble, and Zazzle
- Error boundary, scroll-to-top, and back-to-top components
- 404 Not Found page
- `prefers-reduced-motion` accessibility support
- SEO-friendly `robots.txt`
