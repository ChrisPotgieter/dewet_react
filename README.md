# De Wet Uys — Portfolio

Single-page portfolio for cinematographer De Wet Uys, with a Firebase-backed admin CMS at `/admin`. All site content is edited in the admin and read live from Firestore.

Built with React 19, TypeScript and Vite. Hosted on Firebase Hosting.

The app lives in [`react-dewet/`](react-dewet). Setup, scripts, project structure, admin and Firestore details are in the [project README](react-dewet/README.md).

## Quick start

```bash
cd react-dewet
npm install
npm run dev
```

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start the dev server               |
| `npm run build`   | Type-check and build to `dist/`    |
| `npm run lint`    | Run ESLint                         |
| `npm run preview` | Serve the production build locally |

## Screenshots

### Public site

| | |
| --- | --- |
| ![Landing hero](react-dewet/docs/screenshots/01-hero.png) | ![Featured work](react-dewet/docs/screenshots/02-featured-work.png) |
| **Landing** — two diagonal sliders with an accent divider | **Featured work** — video carousel |
| ![Services](react-dewet/docs/screenshots/03-services.png) | ![Testimonials and clients](react-dewet/docs/screenshots/04-testimonials-clients.png) |
| **Services** — bio and portrait | **Testimonials & clients** — quotes and logo ticker |
| ![Past work](react-dewet/docs/screenshots/05-past-work.png) | ![Contact](react-dewet/docs/screenshots/06-contact.png) |
| **Past work** — project gallery | **Contact** — "Let's Chat" form |

### Admin CMS (`/admin`)

| | |
| --- | --- |
| ![Admin login](react-dewet/docs/screenshots/07-admin-login.png) | ![Admin panel](react-dewet/docs/screenshots/08-admin-panel.png) |
| **Sign in** — with forgot password | **Landing & Theme** — edit sliders and pick the site accent color |

### Mobile

| | |
| --- | --- |
| ![Mobile hero](react-dewet/docs/screenshots/09-mobile-hero.png) | ![Mobile menu](react-dewet/docs/screenshots/10-mobile-menu.png) |
| **Hero** — stacked sliders | **Menu** — slide-in panel |

The accent color (red by default) is set in the admin under **Landing & Theme**, so the screenshots show whichever color was saved when they were taken.
