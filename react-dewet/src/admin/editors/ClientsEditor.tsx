// Client logos for the infinite slider in the Clients section.
// Firestore collection: clients — { title, image, url, bgColor, size, order }

import type { Client } from "../../types/content";
import { useCollectionEditor } from "../hooks/useCollectionEditor";
import MediaUploader from "../components/MediaUploader";
import { CardHeader, CollectionName, EditorHeader, FormActions, ListRow } from "../components/EditorUI";

type ClientItem = Client & { id: string; order: number };

const EMPTY: Omit<ClientItem, "id"> = { title: "", image: "", url: "", bgColor: "#ffffff", size: 120, order: 0 };

export default function ClientsEditor() {
  const editor = useCollectionEditor<ClientItem>("clients", EMPTY, "client");
  const { form, field } = editor;

  return (
    <>
      {editor.ToastEl}
      <EditorHeader
        title="Client Logos"
        description={<>The infinite logo slider. Collection: <CollectionName>clients</CollectionName>.</>}
        hint={
          <>
            Use <code>#ffffff</code> for light-background logos and <code>#000000</code> for dark-background logos.
            The <code>size</code> field controls the logo width in pixels.
          </>
        }
      />

      <div className="ap-card">
        <CardHeader title={`Logos (${editor.items.length})`} addLabel="Add client" onAdd={editor.openAdd} />

        {editor.items.map((item, i) => (
          <ListRow
            key={item.id}
            index={i}
            leading={<div className="ap-swatch" style={{ background: item.bgColor }} />}
            title={item.title}
            subtitle={item.url}
            onEdit={() => editor.openEdit(item)}
            onRemove={() => editor.remove(item.id)}
          />
        ))}

        {editor.editingId !== null && (
          <div className="ap-edit-panel">
            <div className="ap-row2">
              <div>
                <label className="ap-label">Client name</label>
                <input className="ap-input" value={form.title} onChange={field("title")} placeholder="e.g. ViaTV" />
              </div>
              <div>
                <label className="ap-label">Website URL</label>
                <input className="ap-input" value={form.url} onChange={field("url")} placeholder="https://..." />
              </div>
            </div>

            <MediaUploader
              value={form.image}
              onChange={(url) => editor.setForm((f) => ({ ...f, image: url }))}
              storagePath="clients/logos"
              imageOnly
            />
            <br />

            <div className="ap-row3">
              <div>
                <label className="ap-label">Background color</label>
                <div className="ap-color-field">
                  <input type="color" value={form.bgColor} onChange={field("bgColor")} />
                  <input className="ap-input" value={form.bgColor} onChange={field("bgColor")} placeholder="#ffffff" />
                </div>
              </div>
              <div>
                <label className="ap-label">Logo size (px)</label>
                <input className="ap-input" type="number" value={form.size} onChange={field("size")} />
              </div>
              <div>
                <label className="ap-label">Sort order</label>
                <input className="ap-input" type="number" value={form.order} onChange={field("order")} />
              </div>
            </div>

            <FormActions isNew={editor.isNew} saving={editor.saving} onSave={editor.save} onCancel={editor.cancel} />
          </div>
        )}
      </div>
    </>
  );
}
