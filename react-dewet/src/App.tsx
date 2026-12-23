import { lazy, Suspense } from "react";
import StickyHeader from "./components/layout/StickyHeader";
import ErrorBoundary from "./components/ui/ErrorBoundary";
import ContactUs from "./sections/Contact/ContactUs";
import Gallery from "./sections/Gallery/Gallery";
import Landing from "./sections/Landing/Landing";
import Profile from "./sections/Profile/Profile";
import PersonalFavourites from "./sections/Favourites/PersonalFavourites";
import Clients from "./sections/Clients/Clients";
import { useAccentColor } from "./hooks/useAccentColor";
import { useInView } from "./hooks/useInView";

// Lazy so Firebase Auth/Storage and the admin CSS are only downloaded when visiting /admin.
const AdminApp = lazy(() => import("./admin/AdminApp"));

const ADMIN_PATH = "/admin";

/** True for /admin and anything below it (e.g. /admin/). */
const isAdminPath = (pathname: string) => pathname === ADMIN_PATH || pathname.startsWith(`${ADMIN_PATH}/`);

/** Public portfolio page, or the admin CMS under /admin. */
export default function App() {
  useAccentColor();

  if (isAdminPath(window.location.pathname)) {
    return (
      <ErrorBoundary>
        <Suspense fallback={<div style={{ minHeight: "100vh", background: "#0a0a0a" }} />}>
          <AdminApp />
        </Suspense>
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <Portfolio />
    </ErrorBoundary>
  );
}

function Portfolio() {
  const [landingRef, landingInView] = useInView<HTMLElement>({ once: false, initialInView: true });

  return (
    <>
      {!landingInView && <StickyHeader />}
      <div className="app">
        <Landing id="landing" ref={landingRef} />
        <PersonalFavourites />
        <Profile />
        <Clients />
        <Gallery />
        <ContactUs />
      </div>
    </>
  );
}
