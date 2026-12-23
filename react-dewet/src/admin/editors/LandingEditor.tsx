// The site-wide accent color (`landing/theme`) and the two hero sliders (`landing/slides1`, `landing/slides2`).
// Every slide change is written to Firestore straight away; the accent color previews live and saves on click.

import { useState, useEffect, useRef } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";
import type { Slide } from "../../types/content";
import { titleLines } from "../../lib/text";
import { applyAccentColor, DEFAULT_ACCENT_COLOR, isValidHexColor } from "../../hooks/useAccentColor";
import SlideTitle from "../../components/ui/SlideTitle";
import { useToast } from "../hooks/useToast";
import Spinner from "../components/Spinner";
import MediaUploader from "../components/MediaUploader";
import { CardHeader, CollectionName, EditorHeader, ListRow } from "../components/EditorUI";

type SliderKey = "slides1" | "slides2";

const SLIDER_KEYS: SliderKey[] = ["slides1", "slides2"];

const LABELS: Record<SliderKey, string> = {
  slides1: "Slider 1 — left column (scrolls forward)",
  slides2: "Slider 2 — right column (scrolls reverse)",
};

const EMPTY_SLIDE: Slide = { title: "", accent: "", image: "", alt: "" };

/** One-line description of a slide for the list, e.g. "Moments that last — forever". */
const slideSummary = (slide: Slide) =>
  [titleLines(slide.title).join(" / "), slide.accent?.trim()].filter(Boolean).join(" — ");

export default function LandingEditor() {
  const { showToast, ToastEl } = useToast();
  const [sliders, setSliders] = useState<Record<SliderKey, Slide[]>>({ slides1: [], slides2: [] });
  const [accentColor, setAccentColor] = useState(DEFAULT_ACCENT_COLOR);
  const [savedAccent, setSavedAccent] = useState(DEFAULT_ACCENT_COLOR);
  const [savingColor, setSavingColor] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<SliderKey | null>(null);
  /** Which slider's form is open, and the slide index being edited (null = adding). */
  const [editing, setEditing] = useState<{ key: SliderKey; idx: number | null } | null>(null);
  const [form, setForm] = useState<Slide>(EMPTY_SLIDE);
  const titleRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    Promise.all([
      getDoc(doc(db, "landing", "slides1")),
      getDoc(doc(db, "landing", "slides2")),
      getDoc(doc(db, "landing", "theme")),
    ])
      .then(([s1, s2, themeSnap]) => {
        setSliders({
          slides1: s1.exists() ? (s1.data().slides ?? []) : [],
          slides2: s2.exists() ? (s2.data().slides ?? []) : [],
        });
        const loadedColor = themeSnap.exists() ? themeSnap.data().accentColor : undefined;
        if (isValidHexColor(loadedColor)) {
          setAccentColor(loadedColor);
          setSavedAccent(loadedColor);
          applyAccentColor(loadedColor);
        }
      })
      .catch(() => showToast("Couldn't load landing settings.", "error"))
      .finally(() => setLoading(false));
  }, [showToast]);

  const previewAccent = (value: string) => {
    setAccentColor(value);
    if (isValidHexColor(value)) {
      applyAccentColor(value, false);
    }
  };

  const saveAccent = async () => {
    const normalized = accentColor.trim();
    if (!isValidHexColor(normalized)) {
      showToast("Enter a valid hex color like #E50914.", "error");
      return;
    }
    setSavingColor(true);
    try {
      await setDoc(doc(db, "landing", "theme"), { accentColor: normalized }, { merge: true });
      setSavedAccent(normalized);
      applyAccentColor(normalized, true);
      showToast("Accent color updated everywhere!");
    } catch {
      showToast("Couldn't save accent color.", "error");
    } finally {
      setSavingColor(false);
    }
  };

  const revertAccent = () => {
    setAccentColor(savedAccent);
    applyAccentColor(savedAccent, false);
  };

  /** Inserts a line break into the title at the cursor (for people who don't know to press Enter). */
  const insertLineBreak = () => {
    const box = titleRef.current;
    const start = box?.selectionStart ?? form.title.length;
    const end = box?.selectionEnd ?? form.title.length;
    setForm((f) => ({ ...f, title: `${f.title.slice(0, start)}\n${f.title.slice(end)}` }));
    // Put the cursor on the new line once React has re-rendered the text.
    requestAnimationFrame(() => {
      box?.focus();
      box?.setSelectionRange(start + 1, start + 1);
    });
  };

  const openAdd = (key: SliderKey) => {
    setEditing({ key, idx: null });
    setForm(EMPTY_SLIDE);
  };

  const openEdit = (key: SliderKey, idx: number) => {
    setEditing({ key, idx });
    const slide = sliders[key][idx];
    setForm({ ...slide, title: titleLines(slide.title).join("\n"), accent: slide.accent ?? "" });
  };

  const cancelEdit = () => {
    setEditing(null);
    setForm(EMPTY_SLIDE);
  };

  /** Writes a slider's full slide list to Firestore and updates local state. */
  const persist = async (key: SliderKey, slides: Slide[], message: string) => {
    setSaving(key);
    try {
      await setDoc(doc(db, "landing", key), { slides });
      setSliders((prev) => ({ ...prev, [key]: slides }));
      showToast(message);
      return true;
    } catch {
      showToast("Save failed.", "error");
      return false;
    } finally {
      setSaving(null);
    }
  };

  const applyEdit = async () => {
    if (!editing) return;
    const { key, idx } = editing;
    const slides = [...sliders[key]];
    if (idx === null) slides.push(form);
    else slides[idx] = form;
    if (await persist(key, slides, "Slide saved!")) cancelEdit();
  };

  const removeSlide = (key: SliderKey, idx: number) => {
    if (!confirm("Remove this slide?")) return;
    persist(key, sliders[key].filter((_, i) => i !== idx), "Slide removed.");
  };

  if (loading) return <div className="ap-section-sub">Loading slides...</div>;

  const pickerValue = isValidHexColor(accentColor) && accentColor.length === 7 ? accentColor : savedAccent;
  const accentDirty = accentColor.trim().toLowerCase() !== savedAccent.trim().toLowerCase();

  return (
    <>
      {ToastEl}
      <EditorHeader
        title="Landing & Theme"
        description={
          <>
            Set the global accent color and edit the two hero carousels. Stored in{" "}
            <CollectionName>landing/theme</CollectionName>, <CollectionName>landing/slides1</CollectionName>, and{" "}
            <CollectionName>landing/slides2</CollectionName>.
          </>
        }
      />

      <div className="ap-card">
        <div className="ap-card-header">
          <div>
            <div className="ap-card-title">Site Accent Color</div>
            <div className="ap-field-hint">
              Updates every accent highlight across the entire website and admin panel (hero script &amp; divider line,
              headings, frames, buttons, and hover states).
            </div>
          </div>
        </div>

        <div className="ap-theme-row">
          <div className="ap-color-field">
            <input
              type="color"
              value={pickerValue}
              onChange={(e) => previewAccent(e.target.value)}
              aria-label="Pick site accent color"
            />
            <input
              className="ap-input ap-theme-hex"
              value={accentColor}
              onChange={(e) => previewAccent(e.target.value)}
              placeholder="#E50914"
            />
          </div>
        </div>

        <div className="ap-save-bar">
          <button className="ap-btn ap-btn-primary" onClick={saveAccent} disabled={savingColor || !accentDirty}>
            {savingColor ? <Spinner /> : <i className="ti ti-palette" aria-hidden="true" />} Save accent color
          </button>
          {accentDirty && (
            <button type="button" className="ap-btn" onClick={revertAccent}>
              Undo preview
            </button>
          )}
        </div>
      </div>

      {SLIDER_KEYS.map((key) => (
        <div className="ap-card" key={key}>
          <CardHeader title={LABELS[key]} addLabel="Add slide" onAdd={() => openAdd(key)} />

          {sliders[key].map((slide, idx) => (
            <ListRow
              key={idx}
              index={idx}
              title={slideSummary(slide) || <em style={{ opacity: 0.4 }}>Untitled</em>}
              subtitle={slide.image}
              onEdit={() => openEdit(key, idx)}
              onRemove={() => removeSlide(key, idx)}
            />
          ))}

          {editing?.key === key && (
            <div className="ap-edit-panel">
              <div className="ap-row2">
                <div>
                  <label className="ap-label">Slide title (white text)</label>
                  <textarea
                    ref={titleRef}
                    className="ap-textarea ap-textarea-compact"
                    rows={3}
                    value={form.title}
                    onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                    placeholder={"Moments that last"}
                  />
                  <button type="button" className="ap-btn ap-btn-sm ap-title-break" onClick={insertLineBreak}>
                    <i className="ti ti-corner-down-left" aria-hidden="true" /> Enter (move to next line)
                  </button>
                </div>
                <div>
                  <label className="ap-label">Accent handwritten text (optional)</label>
                  <input
                    className="ap-input"
                    value={form.accent ?? ""}
                    onChange={(e) => setForm((f) => ({ ...f, accent: e.target.value }))}
                    placeholder="e.g. forever"
                  />
                  <div className="ap-field-hint">
                    Shown in brush script with an underline, below the white title. Leave empty for a plain title.
                  </div>
                  <label className="ap-label ap-label-spaced">Alt text (describes the picture)</label>
                  <input
                    className="ap-input"
                    value={form.alt}
                    onChange={(e) => setForm((f) => ({ ...f, alt: e.target.value }))}
                    placeholder="e.g. Cape Town skyline"
                  />
                </div>
              </div>

              <label className="ap-label">Preview</label>
              <div className="ap-slide-preview">
                {form.title.trim() || form.accent?.trim() ? (
                  <SlideTitle title={form.title} accent={form.accent} />
                ) : (
                  <span className="ap-slide-preview-empty">Type a title to see how it will look</span>
                )}
              </div>

              <MediaUploader
                value={form.image}
                onChange={(url) => setForm((f) => ({ ...f, image: url }))}
                storagePath="landing/slides"
              />

              <div className="ap-save-bar">
                <button className="ap-btn ap-btn-primary" onClick={applyEdit} disabled={saving === key}>
                  {saving === key ? <Spinner /> : <i className="ti ti-device-floppy" aria-hidden="true" />} Save slide
                </button>
                <button className="ap-btn" onClick={cancelEdit}>
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
    </>
  );
}
