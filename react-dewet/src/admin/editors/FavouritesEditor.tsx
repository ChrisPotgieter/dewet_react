// Featured videos for the PersonalFavourites hero carousel.
// Firestore collection: favourites — { title, accent, eyebrow, sideTitle, videoId, description, order }

import type { FeaturedVideo } from "../../types/content";
import { useCollectionEditor } from "../hooks/useCollectionEditor";
import { CardHeader, CollectionName, EditorHeader, FormActions, ListRow } from "../components/EditorUI";

type FavItem = FeaturedVideo & { id: string; order: number };

const EMPTY: Omit<FavItem, "id"> = {
  title: "",
  accent: "",
  eyebrow: "Our Work",
  sideTitle: "",
  videoId: "",
  description: "",
  order: 0,
};

export default function FavouritesEditor() {
  const editor = useCollectionEditor<FavItem>("favourites", EMPTY, "video");
  const { form, field } = editor;

  return (
    <>
      {editor.ToastEl}
      <EditorHeader
        title="Personal Favourites"
        description={<>The hero carousel in PersonalFavourites. Collection: <CollectionName>favourites</CollectionName>.</>}
        hint={
          <>
            Only the Vimeo video ID is needed — thumbnails are fetched automatically via the Vimeo oEmbed API. The{" "}
            <code>order</code> field controls the carousel sequence.
          </>
        }
      />

      <div className="ap-card">
        <CardHeader title={`Featured videos (${editor.items.length})`} addLabel="Add video" onAdd={editor.openAdd} />

        {editor.items.map((item, i) => (
          <ListRow
            key={item.id}
            index={i}
            title={item.title}
            subtitle={`ID: ${item.videoId} · ${item.sideTitle}`}
            onEdit={() => editor.openEdit(item)}
            onRemove={() => editor.remove(item.id)}
          />
        ))}

        {editor.editingId !== null && (
          <div className="ap-edit-panel">
            <div className="ap-row2">
              <div>
                <label className="ap-label">Title</label>
                <input className="ap-input" value={form.title} onChange={field("title")} placeholder="e.g. Food Trail SA S2" />
                <div className="ap-field-hint">Shown large over the video.</div>
              </div>
              <div>
                <label className="ap-label">Vimeo video ID</label>
                <input className="ap-input" value={form.videoId} onChange={field("videoId")} placeholder="e.g. 910403022" />
              </div>
            </div>
            <div className="ap-row2">
              <div>
                <label className="ap-label">Red text after the title (optional)</label>
                <input className="ap-input" value={form.accent ?? ""} onChange={field("accent")} placeholder="e.g. S2" />
                <div className="ap-field-hint">
                  Shown in red right after the title, e.g. title <strong>Food Trail SA</strong> + red <strong>S2</strong>.
                </div>
              </div>
              <div>
                <label className="ap-label">Small label above the title</label>
                <input className="ap-input" value={form.eyebrow ?? ""} onChange={field("eyebrow")} placeholder="Our Work" />
                <div className="ap-field-hint">Leave empty to hide it.</div>
              </div>
            </div>
            <div className="ap-row2">
              <div>
                <label className="ap-label">Side title</label>
                <input
                  className="ap-input"
                  value={form.sideTitle}
                  onChange={field("sideTitle")}
                  placeholder="Dewet Uys • Romance • 01:07"
                />
              </div>
              <div>
                <label className="ap-label">Sort order</label>
                <input className="ap-input" type="number" value={form.order} onChange={field("order")} />
              </div>
            </div>
            <label className="ap-label">Description</label>
            <textarea
              className="ap-textarea"
              value={form.description}
              onChange={field("description")}
              placeholder="Short description shown in the modal..."
            />

            <FormActions isNew={editor.isNew} saving={editor.saving} onSave={editor.save} onCancel={editor.cancel} />
          </div>
        )}
      </div>
    </>
  );
}
