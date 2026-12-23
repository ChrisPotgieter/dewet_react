import { useState, type ComponentType } from "react";
import { signOut } from "firebase/auth";
import { auth } from "./firebase";
import { useAuth } from "./hooks/useAuth";
import LogoMark from "../components/ui/LogoMark";
import LandingEditor from "./editors/LandingEditor";
import FavouritesEditor from "./editors/FavouritesEditor";
import ProfileEditor from "./editors/ProfileEditor";
import ClientsEditor from "./editors/ClientsEditor";
import TestimonialsEditor from "./editors/TestimonialsEditor";
import GalleryEditor from "./editors/GalleryEditor";
import "./AdminPanel.css";

type Tab = "landing" | "favourites" | "profile" | "clients" | "testimonials" | "gallery";

/** Sidebar entries, in display order. `icon` is a Tabler icon class. */
const NAV: { id: Tab; label: string; icon: string; Editor: ComponentType }[] = [
  { id: "landing", label: "Landing", icon: "ti-layout-2", Editor: LandingEditor },
  { id: "favourites", label: "Favourites", icon: "ti-star", Editor: FavouritesEditor },
  { id: "profile", label: "Profile", icon: "ti-user", Editor: ProfileEditor },
  { id: "clients", label: "Clients", icon: "ti-building", Editor: ClientsEditor },
  { id: "testimonials", label: "Testimonials", icon: "ti-message-circle", Editor: TestimonialsEditor },
  { id: "gallery", label: "Gallery", icon: "ti-video", Editor: GalleryEditor },
];

/** CMS layout: sidebar navigation on the left, the selected section editor on the right. */
export default function AdminPanel() {
  const [tab, setTab] = useState<Tab>("landing");
  const { user } = useAuth();
  const { Editor } = NAV.find((item) => item.id === tab)!;

  return (
    <div className="ap-root">
      <aside className="ap-sidebar">
        <div className="ap-logo">
          <span className="ap-logo-mark">
            <LogoMark className="ap-logo-svg" />
          </span>
          <div>
            <div className="ap-logo-title">UYS FILMS</div>
            <div className="ap-logo-sub">Admin Panel</div>
          </div>
        </div>

        <nav className="ap-nav">
          {NAV.map((item) => (
            <button
              key={item.id}
              className={`ap-nav-item ${tab === item.id ? "active" : ""}`}
              onClick={() => setTab(item.id)}
            >
              <i className={`ti ${item.icon}`} aria-hidden="true" />
              {item.label}
            </button>
          ))}
          <div className="ap-nav-divider" />
          <a className="ap-nav-item" href="/" target="_blank" rel="noopener noreferrer">
            <i className="ti ti-external-link" aria-hidden="true" />
            View site
          </a>
        </nav>

        <div className="ap-sidebar-footer">
          <div className="ap-user-info">
            <div className="ap-avatar">{user?.email?.[0]?.toUpperCase() ?? "A"}</div>
            <div className="ap-user-details">
              <div className="ap-user-email">{user?.email}</div>
              <div className="ap-user-role">Administrator</div>
            </div>
          </div>
          <button className="ap-signout" onClick={() => signOut(auth)} title="Sign out">
            <i className="ti ti-logout" aria-hidden="true" />
          </button>
        </div>
      </aside>

      <main className="ap-main">
        <Editor />
      </main>
    </div>
  );
}
