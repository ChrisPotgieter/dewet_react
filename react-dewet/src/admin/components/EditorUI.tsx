// Building blocks shared by the admin section editors.

import type { ReactNode } from "react";
import Spinner from "./Spinner";

type EditorHeaderProps = {
  title: string;
  description: ReactNode;
  hint?: ReactNode;
};

/** Section title, one-line description, and optional highlighted hint box. */
export function EditorHeader({ title, description, hint }: EditorHeaderProps) {
  return (
    <>
      <div className="ap-section-title">{title}</div>
      <div className="ap-section-sub">{description}</div>
      {hint && <div className="ap-hint">{hint}</div>}
    </>
  );
}

/** Inline monospace-style name of a Firestore collection or document. */
export function CollectionName({ children }: { children: ReactNode }) {
  return <code className="ap-code">{children}</code>;
}

type CardHeaderProps = {
  title: ReactNode;
  addLabel: string;
  onAdd: () => void;
};

/** Card title with an "+ Add …" button on the right. */
export function CardHeader({ title, addLabel, onAdd }: CardHeaderProps) {
  return (
    <div className="ap-card-header">
      <span className="ap-card-title">{title}</span>
      <button className="ap-btn ap-btn-sm" onClick={onAdd}>
        <i className="ti ti-plus" aria-hidden="true" /> {addLabel}
      </button>
    </div>
  );
}

type ListRowProps = {
  index: number;
  title: ReactNode;
  subtitle?: ReactNode;
  /** Rendered before the row number, e.g. a colour swatch. */
  leading?: ReactNode;
  /** Rendered before the action buttons, e.g. a status badge. */
  trailing?: ReactNode;
  onEdit: () => void;
  onRemove: () => void;
};

/** One numbered item in an editor list, with edit and delete buttons. */
export function ListRow({ index, title, subtitle, leading, trailing, onEdit, onRemove }: ListRowProps) {
  return (
    <div className="ap-list-row">
      {leading}
      <span className="ap-list-num">{index + 1}</span>
      <div className="ap-list-label">
        {title}
        {subtitle && <div className="ap-list-sub">{subtitle}</div>}
      </div>
      {trailing}
      <div className="ap-list-actions">
        <button className="ap-btn ap-btn-sm" onClick={onEdit} aria-label="Edit">
          <i className="ti ti-edit" aria-hidden="true" />
        </button>
        <button className="ap-btn ap-btn-sm ap-btn-danger" onClick={onRemove} aria-label="Delete">
          <i className="ti ti-trash" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

type FormActionsProps = {
  isNew: boolean;
  saving: boolean;
  onSave: () => void;
  onCancel: () => void;
};

/** Save / Cancel bar at the bottom of an add/edit form. */
export function FormActions({ isNew, saving, onSave, onCancel }: FormActionsProps) {
  return (
    <div className="ap-save-bar">
      <button className="ap-btn ap-btn-primary" onClick={onSave} disabled={saving}>
        {saving ? <Spinner /> : <i className="ti ti-device-floppy" aria-hidden="true" />}
        {isNew ? "Add" : "Update"}
      </button>
      <button className="ap-btn" onClick={onCancel}>
        Cancel
      </button>
    </div>
  );
}
