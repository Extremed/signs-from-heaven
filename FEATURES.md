# Features

Comprehensive documentation of all features in the Signs From Heaven website.

---

## Interactive Home Page

The landing page provides an immersive, cinematic experience:

- **Night Sky Video Background:** A looping video (`nightsky-luzcalorsom.mp4`) fills the viewport behind all content, creating an atmospheric backdrop
- **Floating Topic Cards:** Nine animated cards drift downward across the screen with randomized positions, speeds, drift paths, and subtle rotations. Each card links to a biblical study page. New cards spawn every 5 seconds to maintain continuous visual movement
- **Glass-Effect Styling:** Cards use a frosted-glass effect (`backdrop-filter: blur`) with amber borders, expanding on hover and click
- **Resource Footer:** Bottom navigation links to Livestream, Music, God's Name, Fasting, and Contact pages
- **Social Media Icons:** Custom SVG icons for X (Twitter), YouTube, Rumble, and Zazzle Store
- **Accessibility:** All animations respect `prefers-reduced-motion` and fall back to static positioning

---

## Biblical Study Pages

Nine dedicated study pages, each with in-depth content on a biblical prophecy topic. All pages use a consistent dark gradient background with amber/gold typography and glass-effect content sections.

| Page                         | Route                          | Description                                      |
|------------------------------|--------------------------------|--------------------------------------------------|
| Fulfilled Prophecies         | `/fulfilled-prophecies`        | Overview of biblical prophecies fulfilled today   |
| The Star of the King         | `/star-of-the-king`            | The Bethlehem Star and its astronomical origins   |
| The Truth About the Star     | `/truth-about-the-star`        | Deep analysis of the Star of Bethlehem phenomenon |
| Jupiter Reveals the Messiah  | `/jupiter-reveals-messiah`     | Jupiter's role in prophetic astronomy             |
| Nine Warning Signs           | `/nine-warning-signs`          | Nine prophetic indicators of the end times        |
| Satan's Fall                 | `/satans-fall`                 | Biblical account of Satan's fall from heaven      |
| Mark of the Beast            | `/mark-of-the-beast`           | Analysis of the prophetic mark from Revelation    |
| Age of Aquarius              | `/age-of-aquarius`             | Astrological ages and biblical prophecy           |
| When America Divides Israel  | `/when-america-divides-israel` | U.S.-Israel relations and prophetic consequences  |

Each study page features:
- A **Related Topics** component for cross-navigation to thematically connected pages
- Embedded YouTube videos where applicable
- Supporting imagery from the `public/` directory
- Scripture quotations with styled formatting

---

## Music Player

A custom YouTube playlist player accessible at `/music`:

### Playlist Categories

**Main Collections (2 playlists)**
- Music (Full List) -- complete collection of all worship music
- Prophetic Songs -- songs inspired by biblical prophecy

**Worship Styles (6 playlists)**
- Worship (Soft) -- gentle, contemplative worship
- Worship (Hard) -- powerful, energetic praise
- Worship (Country) -- country-style worship
- Workout Worship (Electronic) -- modern electronic workout worship
- Worship (50s) -- classic 50s style worship
- Worship (Soul - R&B) -- soulful rhythm and blues worship

**Song Versions (6 playlists)**
- Holy Glory (Versions)
- Holy to Me (Versions)
- I'm Overcome (Versions)
- Yah Yehovah (Versions)
- Your Glory Fills This Place! (Versions)
- Shekinah Glory (Versions)

### Player Components

- `VideoMusicPlayer` -- main player container managing YouTube iframe API integration, playlist state, and autoplay
- `PlayerControls` -- play/pause, previous, next, volume, progress bar, and playlist navigation
- `PlaylistGrid` -- visual grid selector for browsing and switching between playlists

---

## Dual-Platform Livestream

The livestream page (`/livestream`) supports two platforms simultaneously:

### Rumble Player
- Uses the Rumble Livestream API (`https://rumble.com/-livestream-api/get-data`)
- Polls for active livestreams every **45 seconds**
- Displays live/offline status with visual indicators (green badge when live, offline card when not)
- Manual refresh button for immediate status check
- Direct link to the Rumble channel page
- Auto-embeds the stream URL when detected as live

### YouTube Player
- Embeds via channel-based live stream URL (`/embed/live_stream?channel=...`)
- Detects iframe preview mode and provides a fallback "Watch on YouTube" button
- Retries with `youtube-nocookie.com` domain if the primary embed fails
- Rechecks stream status every 60 seconds when offline
- Subscribe button links to the channel with confirmation prompt

Both players show distinct visual states for: **Checking**, **Live**, **Offline**, and **Error**.

---

## Contact Form

Accessible at `/contact`, the form integrates with Supabase and Resend:

### Submission Flow
1. User fills out Name, Email, Subject, and Message fields
2. Form submits to a Supabase Edge Function (`contact-form`)
3. Data is saved to the `contact_submissions` database table
4. Two emails are sent via the Resend API:
   - **Notification email** to the site owner with full form details and a reply-to header set to the submitter's address
   - **Confirmation email** to the submitter with a branded HTML template including a Psalm 19:1 scripture quote
5. Success/error feedback is displayed to the user

### Graceful Degradation
- Form submission always saves to the database, even if email sending fails
- Email failures are logged but do not prevent form success
- The `email_sent` boolean in the database tracks whether notification delivery succeeded

### Contact Information Displayed
- Email: info@signsfromheaven.org
- Phone: Available upon request
- Location: Texas
- Prayer request section with scripture (Ephesians 6:18, James 5:16)

---

## eBook Downloads

Two free PDF eBooks available for download:

| Title                           | File                                                     |
|---------------------------------|----------------------------------------------------------|
| The Rewards of Fasting          | `public/ebooks/the_rewards_of_fasting-david_ford.pdf`    |
| We Have Forgotten God's Name    | `public/ebooks/we_have_forgotten_gods_name-2026-david_ford.pdf` |

Each eBook has a dedicated cover image displayed on its corresponding page.

---

## Resource Pages

### God's Name (`/gods-name`)
Content exploring the pronunciation and significance of the divine name YEHOVAH, with supporting Hebrew text imagery and historical context.

### Fasting (`/fasting`)
Guidance on biblical fasting practices, tied to the "Rewards of Fasting" eBook with download link.

---

## Navigation System

### Desktop Header
- Fixed position at top of viewport with scroll-aware background transition (transparent to semi-opaque dark with backdrop blur)
- **Prophecy Topics** dropdown menu containing all 9 study page links
- Direct links to: Livestream, Music, God's Name, Fasting, Contact
- Active page highlighting with amber accent color

### Mobile Header
- Hamburger menu button replaces desktop navigation on screens below `lg` breakpoint
- Full-screen overlay menu with categorized sections (Prophecy Topics and Resources)
- Body scroll lock when menu is open

### Footer (all pages except Home)
- Three-column grid layout: site branding with social icons, Prophecy Topics links, Resource links
- Copyright notice

### Home Page Navigation
- Separate from the header system -- uses the floating card interface and a resource footer bar

---

## UI/UX Features

### Design System
- **Color Palette:** Slate (900/800/700) backgrounds, amber (300/200/100) accents, white text
- **Typography:** Three custom fonts loaded via Google Fonts:
  - `Cinzel` -- headings and site title (serif, uppercase feel)
  - `Cormorant Garamond` -- body text and navigation (elegant serif)
  - `MedievalSharp` -- floating topic cards on the home page (decorative cursive)
- **Glass Effect:** Reusable utility class with `rgba(255,255,255,0.1)` background and `blur(10px)` backdrop filter

### Animations
- Floating card drift animation with CSS custom properties for duration, delay, drift offset, and rotation
- Fade-in animation on the home page title
- Scale and brightness transitions on card hover/click
- Smooth scroll-aware header transitions

### Accessibility
- `prefers-reduced-motion` media query disables all animations and transitions
- Semantic HTML with proper heading hierarchy
- `aria-label` attributes on icon-only links
- Keyboard-navigable dropdown menus

### Error Handling
- `ErrorBoundary` component wraps the entire application to catch and display React rendering errors
- `ScrollToTop` component resets scroll position on route changes
- `BackToTop` floating button for long pages
- `NotFound` (404) page for unmatched routes

---

## External Integrations

### Social Platforms
| Platform | URL                                              | Usage                     |
|----------|--------------------------------------------------|---------------------------|
| X        | https://x.com/DavidFord1111                      | Social links              |
| YouTube  | https://www.youtube.com/@SignsFromHeaven          | Playlists, livestream     |
| Rumble   | https://rumble.com/c/SignsFromHeaven              | Livestream                |
| Zazzle   | https://www.zazzle.com/store/signs_from_heaven    | Merchandise store         |

### APIs
| Service  | Purpose                                | Integration Point          |
|----------|----------------------------------------|----------------------------|
| Supabase | Database storage, Edge Functions       | Contact form backend       |
| Resend   | Transactional email delivery           | Edge Function (server-side)|
| Rumble   | Livestream status detection            | Client-side API polling    |
| YouTube  | Video embedding, playlist playback     | iframe API                 |

---

## Development Status

**Status: Production**

The site is deployed and fully functional at signsfromheaven.org with all core features operational.

### Future Considerations
- User authentication for personalized features
- Comment or discussion functionality
- Additional study content
- Email newsletter integration
