# Contributing Guide

Instructions for extending the Signs From Heaven website with new pages, playlists, icons, and navigation links.

---

## Adding a New Study Page

Four files must be updated to fully integrate a new study page.

### 1. Create the Page Component

Create a new file in `src/pages/`. Follow the existing pattern -- use the same dark gradient background, amber headings, and glass-effect content panels:

```tsx
// src/pages/NewTopic.tsx
import RelatedTopics from '../components/RelatedTopics';

export default function NewTopic() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-black text-white">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="cinzel-font text-4xl md:text-6xl font-bold text-amber-300 text-center mb-8">
          New Topic Title
        </h1>
        <div className="glass-effect rounded-xl p-8 mb-8">
          <p className="cormorant-font text-lg leading-relaxed">
            Page content here.
          </p>
        </div>
        <RelatedTopics topics={[
          { title: "Related Page", path: "/related-path", description: "Brief description" },
        ]} />
      </div>
    </div>
  );
}
```

### 2. Add the Route

In `src/App.tsx`, import the component and add a `<Route>` element:

```tsx
import NewTopic from './pages/NewTopic';

// Inside <Routes>:
<Route path="/new-topic" element={<NewTopic />} />
```

### 3. Add to the Home Page Floating Cards

In `src/pages/Home.tsx`, add an entry to the `FLOATING_TEXTS` array:

```tsx
const FLOATING_TEXTS = [
  // ... existing entries
  { text: "New Topic", link: "/new-topic" },
];
```

### 4. Add to Navigation

The navigation links are defined in **two separate files** that must be kept in sync:

**`src/components/NavigationHeader.tsx`** -- the header navigation and dropdown menu:
```tsx
const prophecyLinks = [
  // ... existing entries
  { text: "New Topic", path: "/new-topic" },
];
```

**`src/components/Layout.tsx`** -- the footer navigation:
```tsx
const prophecyLinks = [
  // ... existing entries
  { text: "New Topic", path: "/new-topic" },
];
```

If the new page is a resource rather than a prophecy study, add it to the `resourceLinks` array in both files instead.

---

## Adding a New Music Playlist

Add an entry to the appropriate category in `src/data/playlists.ts`:

```tsx
{
  id: "unique-id",
  name: "Playlist Display Name",
  playlistId: "YOUTUBE_PLAYLIST_ID",
  description: "Brief description of the playlist"
}
```

The `playlistId` is the YouTube playlist ID from the URL (the value after `list=`). The playlist will appear automatically in the Music page grid.

### Playlist Categories

- **Main Collections** -- primary, broad playlists
- **Worship Styles** -- genre-specific worship playlists
- **Song Versions** -- multiple versions of a single song

To add a new category, append a new object to the `playlistCategories` array:

```tsx
{
  name: "Category Name",
  playlists: [
    { id: "...", name: "...", playlistId: "...", description: "..." }
  ]
}
```

---

## Adding a Custom Icon

Custom SVG icons are stored in `src/components/icons/`. Each icon is a React component that accepts `size` and optional `className` props.

Example pattern (see `XIcon.tsx`, `RumbleIcon.tsx`, or `ZazzleIcon.tsx`):

```tsx
interface IconProps {
  size?: number;
  className?: string;
}

export default function NewIcon({ size = 24, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      {/* SVG path data */}
    </svg>
  );
}
```

---

## Navigation Architecture

The site has two distinct navigation contexts:

### Home Page (`/`)
- Does **not** render the `NavigationHeader` or footer (controlled by the `isHomePage` check in `Layout.tsx`)
- Uses its own floating card system and resource footer bar defined entirely in `Home.tsx`

### All Other Pages
- Render the `NavigationHeader` at the top and the footer at the bottom via `Layout.tsx`
- Links are split into two arrays in both `NavigationHeader.tsx` and `Layout.tsx`:
  - `prophecyLinks` -- shown in the "Prophecy Topics" dropdown and footer column
  - `resourceLinks` -- shown as direct header links and in the "Resources" footer column

### Key Files to Keep in Sync

| What Changed       | Files to Update                                              |
|--------------------|--------------------------------------------------------------|
| New prophecy page  | `App.tsx`, `Home.tsx`, `NavigationHeader.tsx`, `Layout.tsx`  |
| New resource page  | `App.tsx`, `NavigationHeader.tsx`, `Layout.tsx`              |
| New playlist       | `src/data/playlists.ts`                                      |
| New custom icon    | `src/components/icons/NewIcon.tsx`                           |

---

## Coding Conventions

### Styling
- Use Tailwind CSS utility classes exclusively (no separate CSS files per component)
- Follow the existing color palette: `slate-900/800/700` backgrounds, `amber-300/200/100` accents
- Use `glass-effect` class for content panels
- Use `cinzel-font` for headings, `cormorant-font` for body text, `medieval-font` for decorative elements

### Components
- Functional components with TypeScript interfaces for props
- Hooks for state management (`useState`, `useEffect`, `useCallback`, `useRef`)
- Lucide React for standard icons; custom SVG components in `src/components/icons/` for platform-specific icons

### File Organization
- Pages go in `src/pages/`
- Reusable components go in `src/components/`
- Multi-file component modules (like VideoMusicPlayer) get their own directory with an `index.ts` barrel export
- Data/configuration files go in `src/data/`
