// Profile ("Our Services") section: title, red title, bio popup and portrait.
// Firestore document: profile/config

import { useState, useEffect, type ChangeEvent } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { splitAtAmpersand } from "../../lib/text";
import type { ProfileDoc } from "../../types/content";
import { useToast } from "../hooks/useToast";
import Spinner from "../components/Spinner";
import MediaUploader from "../components/MediaUploader";
import { CollectionName, EditorHeader } from "../components/EditorUI";

/** Blank form shown until profile/config has been saved. */
const DEFAULTS: ProfileDoc = {
  title: "",
  titleRed: "",
  bio: "",
  portraitUrl: "",
};

const PROFILE_DOC = doc(db, "profile", "config");

export default function ProfileEditor() {
  const { showToast, ToastEl } = useToast();
  const [form, setForm] = useState<ProfileDoc>(DEFAULTS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getDoc(PROFILE_DOC)
      .then((snap) => {
        if (!snap.exists()) return;
        const data = snap.data() as Partial<ProfileDoc>;
        // Before the title was split into two fields it was one "jobTitle" line.
        const [legacyTitle, legacyRed] = splitAtAmpersand(data.jobTitle ?? "");
        setForm({ ...DEFAULTS, ...data, title: data.title ?? legacyTitle, titleRed: data.titleRed ?? legacyRed });
      })
      .catch(() => showToast("Couldn't load profile.", "error"))
      .finally(() => setLoading(false));
  }, [showToast]);

  const field = (key: keyof ProfileDoc) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const save = async () => {
    setSaving(true);
    try {
      await setDoc(PROFILE_DOC, form);
      showToast("Profile saved!");
    } catch {
      showToast("Save failed.", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="ap-section-sub">Loading profile...</div>;

  return (
    <>
      {ToastEl}
      <EditorHeader
        title="Profile"
        description={
          <>
            The &quot;Our Services&quot; section: title, bio popup and portrait. Document:{" "}
            <CollectionName>profile/config</CollectionName>.
          </>
        }
        hint={<>The &quot;Our Services&quot; label and the short paragraph under the title are fixed on the site.</>}
      />

      <div className="ap-card">
        <div className="ap-card-title ap-card-title-spaced">Title</div>
        <div className="ap-row2">
          <div>
            <label className="ap-label">Title (white)</label>
            <input className="ap-input" value={form.title} onChange={field("title")} placeholder="Cinematographer &" />
          </div>
          <div>
            <label className="ap-label">Red title (line below)</label>
            <input className="ap-input" value={form.titleRed} onChange={field("titleRed")} placeholder="Camera Operator" />
          </div>
        </div>

        <label className="ap-label ap-label-spaced">Preview</label>
        <div className="ap-profile-preview">
          {form.title || form.titleRed ? (
            <>
              <span>{form.title}</span>
              <span className="ap-profile-preview-red">{form.titleRed}</span>
            </>
          ) : (
            <span className="ap-slide-preview-empty">Type a title to see the preview</span>
          )}
        </div>
      </div>

      <div className="ap-card">
        <div className="ap-card-title ap-card-title-spaced">Bio</div>
        <label className="ap-label">Bio text (shown when visitors click &quot;Learn More&quot;)</label>
        <textarea
          className="ap-textarea"
          style={{ minHeight: 160 }}
          value={form.bio}
          onChange={field("bio")}
          placeholder="Your full biography..."
        />
        <div className="ap-field-hint">Press Enter to start a new paragraph. Leave empty to hide the Learn More button.</div>
      </div>

      <div className="ap-card">
        <div className="ap-card-title ap-card-title-spaced">Portrait image</div>
        <MediaUploader
          value={form.portraitUrl}
          onChange={(url) => setForm((f) => ({ ...f, portraitUrl: url }))}
          storagePath="profile/portrait"
          imageOnly
        />
      </div>

      <div className="ap-save-bar ap-save-bar-flush">
        <button className="ap-btn ap-btn-primary" onClick={save} disabled={saving}>
          {saving ? <Spinner /> : <i className="ti ti-device-floppy" aria-hidden="true" />}
          Save profile
        </button>
      </div>
    </>
  );
}
