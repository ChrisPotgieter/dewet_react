# De Wet Uys — Portfolio

Single-page portfolio for cinematographer De Wet Uys, with a Firebase-backed admin CMS at `/admin`. All site content is edited in the admin and read live from Firestore.

Built with React 19, TypeScript and Vite. Hosted on Firebase Hosting.

## Screenshots

### Public site

| | |
| --- | --- |
| ![Landing hero](docs/screenshots/01-hero.png) | ![Featured work](docs/screenshots/02-featured-work.png) |
| **Landing** — two diagonal sliders with an accent divider | **Featured work** — video carousel |
| ![Services](docs/screenshots/03-services.png) | ![Testimonials and clients](docs/screenshots/04-testimonials-clients.png) |
| **Services** — bio and portrait | **Testimonials & clients** — quotes and logo ticker |
| ![Past work](docs/screenshots/05-past-work.png) | ![Contact](docs/screenshots/06-contact.png) |
| **Past work** — project gallery | **Contact** — "Let's Chat" form |

### Admin CMS (`/admin`)

| | |
| --- | --- |
| ![Admin login](docs/screenshots/07-admin-login.png) | ![Admin panel](docs/screenshots/08-admin-panel.png) |
| **Sign in** — with forgot password | **Landing & Theme** — edit sliders and pick the site accent color |

### Mobile

| | |
| --- | --- |
| ![Mobile hero](docs/screenshots/09-mobile-hero.png) | ![Mobile menu](docs/screenshots/10-mobile-menu.png) |
| **Hero** — stacked sliders | **Menu** — slide-in panel |

The accent color (red by default) is set in the admin under **Landing & Theme**, so the screenshots show whichever color was saved when they were taken.

## Scripts

| Command           | Description                         |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Start the dev server                |
| `npm run build`   | Type-check and build to `dist/`     |
| `npm run lint`    | Run ESLint                          |
| `npm run preview` | Serve the production build locally  |

Deploy with `npm run build && firebase deploy` (hosting + Firestore rules). Rules only: `firebase deploy --only firestore:rules`.

## Project structure

```
src/
├── main.tsx              App bootstrap + global styles
├── App.tsx               Page layout; renders the admin CMS under /admin
├── styles/global.css     Reset, base element styles, shared layout classes
├── sections/             One folder per page section (component + its CSS)
│   ├── Landing/          Hero with two vertical image sliders
│   ├── Favourites/       Featured-video carousel
│   ├── Profile/          Bio + stacked portrait
│   ├── Clients/          Testimonials + client logo ticker
│   ├── Gallery/          Project video grid
│   └── Contact/          Photo card + contact form
├── components/
│   ├── layout/           Header, StickyHeader
│   └── ui/               Reusable building blocks (LogoMark, SlideTitle, LoadButton,
│                         VideoModal, HoverPreviewVideo, PhotoCard, HamburgerIcon,
│                         ErrorBoundary)
├── data/                 navigation.ts (header links), clientLogos.ts (local logo fallbacks)
├── types/content.ts      Content types shared by the site and the admin editors
├── hooks/                useInView, useVimeoThumbnails, useFirestoreCollection /
│                         useFirestoreDoc, useSiteContent (per-section content hooks),
│                         useAccentColor (site-wide --accent color)
├── lib/                  firebase.ts (app + Firestore), media.ts (isVideoUrl), text.ts
└── admin/                Admin CMS (lazy-loaded)
    ├── AdminApp.tsx      Entry: RequireAdmin → AdminPanel
    ├── firebase.ts       Auth + Storage (admin-only, kept out of the public bundle)
    ├── editors/          One editor per site section
    ├── components/       MediaUploader, Spinner, shared editor UI
    └── hooks/            useAuth, useToast, useCollectionEditor
```

Conventions:

- Components are PascalCase files; each imports its own CSS file from the same folder.
- All CSS is global, so class names are prefixed per component (`video-modal-*`, `client-*`, `ap-*` for admin) to avoid collisions.
- Sections get their content from hooks in `hooks/useSiteContent.ts`, so all page content comes from Firestore.

## Admin panel

Visit `/admin` (e.g. `http://localhost:5173/admin` or `https://dewet-portfolio.web.app/admin`) and sign in with an account whose Firestore user document has `role: "admin"`.

### Creating the first admin user

1. Firebase Console → **Authentication** → **Add user** (email + password).
2. Copy the new user's UID.
3. Firestore → create a document in collection `users` with the UID as document ID:
   - `email` (string)
   - `role` (string) → `admin`
   - `name` (string)
4. Visit `/admin` (e.g. `http://localhost:5173/admin` or `https://dewet-portfolio.web.app/admin`) and sign in.

### Firestore data

| Section      | Location                                  | Fields                                       |
| ------------ | ----------------------------------------- | -------------------------------------------- |
| Landing      | `landing/slides1`, `landing/slides2`      | `slides: { title, accent, image, alt }[]`    |
| Theme        | `landing/theme`                           | `accentColor` (hex, drives `--accent` site-wide) |
| Favourites   | `favourites` collection                   | `title, accent, eyebrow, sideTitle, videoId, description, order` |
| Profile      | `profile/config`                          | `title, titleRed, bio, portraitUrl`          |
| Clients      | `clients` collection                      | `title, image, url, bgColor, size, order`    |
| Testimonials | `testimonials` collection                 | `text, author, role, order`                  |
| Gallery      | `gallery` collection                      | `title, videoId, visible, order`             |

### Firestore security rules

The rules live in [`firestore.rules`](firestore.rules): the content collections (including landing/theme) are publicly readable and only writable by admins. Publish them with:

```
firebase deploy --only firestore:rules
```

If the rules don't allow public reads, the site can't load content and the sections stay empty.

### How the site reads content

Each section uses a hook from `src/hooks/useSiteContent.ts` (`useGalleryVideos`, `useFeaturedVideos`, `useClients`, `useTestimonials`, `useLandingSlides`, `useProfileContent`). They subscribe to Firestore with `onSnapshot`, so admin edits appear on the open site immediately. A section with nothing in Firestore simply renders empty. The accent color is cached in localStorage so reloads don't flash the default.