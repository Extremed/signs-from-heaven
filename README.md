# Signs From Heaven

A religious prophecy website exploring the modern fulfillment of ancient biblical prophecies. The site presents various biblical studies and interpretations through an elegant, medieval-themed interface featuring animated floating navigation elements over a night sky video background.

**Live Site:** [signsfromheaven.org](https://signsfromheaven.org)

---

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables in `.env`:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

---

## Technology Stack

| Category    | Technology                                   |
|-------------|----------------------------------------------|
| Framework   | React 18                                     |
| Language    | TypeScript                                   |
| Build Tool  | Vite                                         |
| Styling     | Tailwind CSS                                 |
| Routing     | React Router v7                              |
| Icons       | Lucide React + Custom SVG Icons              |
| Database    | Supabase (PostgreSQL)                        |
| Email       | Resend API (via Supabase Edge Function)      |
| Fonts       | Cinzel, Cormorant Garamond, MedievalSharp    |

---

## Project Structure

```
src/
├── components/
│   ├── icons/                    # Custom SVG icon components (X, Rumble, Zazzle)
│   ├── VideoMusicPlayer/         # YouTube playlist player (PlayerControls, PlaylistGrid)
│   ├── BackToTop.tsx             # Scroll-to-top floating button
│   ├── ErrorBoundary.tsx         # React error boundary wrapper
│   ├── Layout.tsx                # Main layout with footer navigation
│   ├── LivestreamPlayer.tsx      # YouTube livestream player with auto-detection
│   ├── NavigationHeader.tsx      # Fixed header with dropdown and mobile menu
│   ├── RelatedTopics.tsx         # Cross-navigation between study pages
│   ├── RumbleLivestreamPlayer.tsx# Rumble livestream player with API polling
│   ├── ScrollToTop.tsx           # Route-change scroll reset
│   └── YouTubeEmbed.tsx          # YouTube video embed wrapper
├── data/
│   └── playlists.ts              # YouTube playlist configurations (14 playlists)
├── pages/
│   ├── Home.tsx                  # Landing page with floating topic cards
│   ├── Contact.tsx               # Contact form with Supabase backend
│   ├── Livestream.tsx            # Dual-platform livestream page
│   ├── Music.tsx                 # Music player page
│   └── [9 biblical study pages + resource pages]
├── App.tsx                       # Route definitions
├── main.tsx                      # Application entry point
└── index.css                     # Global styles, custom fonts, animations
public/
├── nightsky-luzcalorsom.mp4      # Home page background video
├── ebooks/                       # Downloadable PDF eBooks
└── [images and assets]
supabase/
├── migrations/                   # 3 database schema migrations
└── functions/
    └── contact-form/             # Edge function for email processing
```

---

## Scripts

| Command              | Description                          |
|----------------------|--------------------------------------|
| `npm run dev`        | Start development server             |
| `npm run build`      | Build for production                 |
| `npm run preview`    | Preview production build             |
| `npm run lint`       | Run ESLint                           |
| `npm run typecheck`  | Run TypeScript type checking         |

---

## Dependencies

| Package              | Purpose                              |
|----------------------|--------------------------------------|
| `react`              | UI framework                         |
| `react-dom`          | React DOM renderer                   |
| `react-router-dom`   | Client-side routing                  |
| `lucide-react`       | Icon library                         |
| `@supabase/supabase-js` | Database and Edge Function client |

---

## Documentation

| Document                                    | Description                                             |
|---------------------------------------------|---------------------------------------------------------|
| [FEATURES.md](FEATURES.md)                  | Comprehensive feature documentation                     |
| [DEPLOYMENT.md](DEPLOYMENT.md)              | Environment setup, Supabase, Resend, email config       |
| [DATABASE.md](DATABASE.md)                  | Schema, migrations, RLS policies, Edge Function details |
| [CONTRIBUTING.md](CONTRIBUTING.md)          | How to add pages, playlists, and extend the site        |
| [CHANGELOG.md](CHANGELOG.md)               | Version history and changes                             |

---

## Social Media

- [X (Twitter)](https://x.com/DavidFord1111)
- [YouTube](https://www.youtube.com/@SignsFromHeaven)
- [Rumble](https://rumble.com/c/SignsFromHeaven)
- [Zazzle Store](https://www.zazzle.com/store/signs_from_heaven)

---

## License

Copyright 2026 Signs From Heaven. All rights reserved.
