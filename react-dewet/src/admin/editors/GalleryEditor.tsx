// Videos for the project grid in the Gallery section.
// Firestore collection: gallery — { title, videoId, visible, order }

import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";
import type { GalleryVideo } from "../../types/content";
import { useCollectionEditor } from "../hooks/useCollectionEditor";
import { CardHeader, CollectionName, EditorHeader, FormActions, ListRow } from "../components/EditorUI";

type GalleryItem = GalleryVideo & { id: string; visible: boolean; order: number };

const EMPTY: Omit<GalleryItem, "id"> = { title: "", videoId: "", visible: true, order: 0 };

export default function GalleryEditor() {
  const editor = useCollectionEditor<GalleryItem>("gallery", EMPTY, "video");
  const { form, field } = editor;

  const toggleVisible = (item: GalleryItem) => updateDoc(doc(db, "gallery", item.id), { visible: !item.visible });

  return (
    <>
      {editor.ToastEl}
      <EditorHeader
        title="Gallery Videos"
        description={<>The video grid shown in the Gallery section. Collection: <CollectionName>gallery</CollectionName>.</>}
        hint={
          <>
            Thumbnails are fetched automatically from the Vimeo oEmbed API. Toggle visibility to hide a video from the
            public grid without deleting it. The first 6 visible videos show by default; the rest appear after "Show
            More".
          </>
        }
      />

      <div className="ap-card">
        <CardHeader title={`Videos (${editor.items.length})`} addLabel="Add video" onAdd={editor.openAdd} />

        {editor.items.map((item, i) => (
          <ListRow
            key={item.id}
            index={i}
            title={item.title}
            subtitle={`ID: ${item.videoId}`}
            trailing={
              <span
                className={`ap-badge ap-badge-toggle ${item.visible ? "ap-badge-green" : "ap-badge-amber"}`}
                onClick={() => toggleVisible(item)}
                title="Click to toggle visibility"
              >
                {item.visible ? "visible" : "hidden"}
              </span>
            }
            onEdit={() => editor.openEdit(item)}
            onRemove={() => editor.remove(item.id)}
          />
        ))}

        {editor.editingId !== null && (
          <div className="ap-edit-panel">
            <div className="ap-row2">
              <div>
                <label className="ap-label">Video title</label>
                <input
                  className="ap-input"
                  value={form.title}
                  onChange={field("title")}
                  placeholder="e.g. Mega Lekker Escape 2024"
                />
              </div>
              <div>
                <label className="ap-label">Vimeo video ID</label>
                <input className="ap-input" value={form.videoId} onChange={field("videoId")} placeholder="e.g. 1078783534" />
              </div>
            </div>
            <div className="ap-row2 ap-row-center">
              <div>
                <label className="ap-label">Sort order</label>
                <input className="ap-input" type="number" value={form.order} onChange={field("order")} />
              </div>
              <div className="ap-checkbox-field">
                <input id="visible-toggle" type="checkbox" checked={form.visible} onChange={field("visible")} />
                <label htmlFor="visible-toggle">Visible on portfolio</label>
              </div>
            </div>

            <FormActions isNew={editor.isNew} saving={editor.saving} onSave={editor.save} onCancel={editor.cancel} />
          </div>
        )}
      </div>
    </>
  );
}
