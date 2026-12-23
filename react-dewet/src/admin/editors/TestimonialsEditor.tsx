// Quote cards shown above the logo slider in the Clients section.
// Firestore collection: testimonials — { text, author, role, order }

import type { Testimonial } from "../../types/content";
import { useCollectionEditor } from "../hooks/useCollectionEditor";
import { CardHeader, CollectionName, EditorHeader, FormActions, ListRow } from "../components/EditorUI";

type TestimonialItem = Testimonial & { id: string; order: number };

const EMPTY: Omit<TestimonialItem, "id"> = { text: "", author: "", role: "", order: 0 };

export default function TestimonialsEditor() {
  const editor = useCollectionEditor<TestimonialItem>("testimonials", EMPTY, "testimonial");
  const { form, field } = editor;

  return (
    <>
      {editor.ToastEl}
      <EditorHeader
        title="Testimonials"
        description={<>The quote cards above the logo slider. Collection: <CollectionName>testimonials</CollectionName>.</>}
      />

      <div className="ap-card">
        <CardHeader title={`Quotes (${editor.items.length})`} addLabel="Add testimonial" onAdd={editor.openAdd} />

        {editor.items.map((item, i) => (
          <ListRow
            key={item.id}
            index={i}
            title={item.author}
            subtitle={item.role}
            onEdit={() => editor.openEdit(item)}
            onRemove={() => editor.remove(item.id)}
          />
        ))}

        {editor.editingId !== null && (
          <div className="ap-edit-panel">
            <label className="ap-label">Quote text</label>
            <textarea
              className="ap-textarea"
              value={form.text}
              onChange={field("text")}
              placeholder="De Wet's work is like a good boerie roll..."
            />
            <div className="ap-row2">
              <div>
                <label className="ap-label">Author name</label>
                <input className="ap-input" value={form.author} onChange={field("author")} placeholder="Nelia Joubert-Hartman" />
              </div>
              <div>
                <label className="ap-label">Role / company</label>
                <input
                  className="ap-input"
                  value={form.role}
                  onChange={field("role")}
                  placeholder="Chief Firestarter, Fire & Feast SA"
                />
              </div>
            </div>
            <div className="ap-order-field">
              <label className="ap-label">Sort order</label>
              <input className="ap-input" type="number" value={form.order} onChange={field("order")} />
            </div>

            <FormActions isNew={editor.isNew} saving={editor.saving} onSave={editor.save} onCancel={editor.cancel} />
          </div>
        )}
      </div>
    </>
  );
}
