import { useEffect, useState, type ChangeEvent } from "react";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query
} from "firebase/firestore";
import { db } from "../../lib/firebase";
import { useToast } from "./useToast";

/** Every editable collection is sorted by an `order` field. */
type OrderedDoc = { id: string; order: number };

type FieldElement = HTMLInputElement | HTMLTextAreaElement;

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * Shared CRUD state for an admin list editor backed by a Firestore collection.
 *
 * Subscribes to `collectionName` (ordered by `order`), and manages a single add/edit
 * form whose shape is defined by `emptyItem`.
 *
 * @param itemLabel Lowercase noun used in toasts and confirms, e.g. "client".
 */
export function useCollectionEditor<T extends OrderedDoc>(
  collectionName: string,
  emptyItem: Omit<T, "id">,
  itemLabel: string
) {
  type Form = Omit<T, "id">;

  const { showToast, ToastEl } = useToast();
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  /** Doc id being edited, "new" while adding, or null when the form is closed. */
  const [editingId, setEditingId] = useState<string | "new" | null>(null);
  const [form, setForm] = useState<Form>(emptyItem);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const q = query(collection(db, collectionName), orderBy("order", "asc"));
    return onSnapshot(
      q,
      (snap) => {
        setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as T));
        setLoading(false);
      },
      () => {
        showToast(`Couldn't load ${collectionName}.`, "error");
        setLoading(false);
      }
    );
  }, [collectionName, showToast]);

  const openAdd = () => {
    setForm({ ...emptyItem, order: items.length });
    setEditingId("new");
  };

  const openEdit = (item: T) => {
    // Copy only the fields the form knows about (drops `id` and any stray Firestore fields).
    const next = { ...emptyItem };
    for (const key of Object.keys(emptyItem) as (keyof Form)[]) {
      // Older docs may lack newer fields; fall back to the default so inputs stay controlled and saves never write undefined.
      next[key] = (item as unknown as Form)[key] ?? emptyItem[key];
    }
    setForm(next);
    setEditingId(item.id);
  };

  const cancel = () => {
    setEditingId(null);
    setForm(emptyItem);
  };

  const save = async () => {
    setSaving(true);
    try {
      if (editingId === "new") {
        await addDoc(collection(db, collectionName), form);
        showToast(`${capitalize(itemLabel)} added!`);
      } else if (editingId) {
        await updateDoc(doc(db, collectionName, editingId), { ...form });
        showToast(`${capitalize(itemLabel)} updated!`);
      }
      cancel();
    } catch {
      showToast("Save failed.", "error");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: string) => {
    if (!confirm(`Remove this ${itemLabel}?`)) return;
    await deleteDoc(doc(db, collectionName, id));
    showToast("Removed.");
  };

  /**
   * onChange handler factory for a form field. Coerces the value to match the field's
   * type in `emptyItem`: numbers via Number(), booleans from a checkbox's `checked`.
   */
  const field = (key: keyof Form) => (e: ChangeEvent<FieldElement>) => {
    const target = e.target;
    const template = emptyItem[key];
    const value =
      typeof template === "number"
        ? Number(target.value)
        : typeof template === "boolean"
          ? (target as HTMLInputElement).checked
          : target.value;
    setForm((f) => ({ ...f, [key]: value }));
  };

  return {
    items,
    loading,
    form,
    setForm,
    field,
    editingId,
    isNew: editingId === "new",
    openAdd,
    openEdit,
    cancel,
    save,
    remove,
    saving,
    ToastEl,
  };
}
