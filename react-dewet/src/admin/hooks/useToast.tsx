import { useCallback, useState } from "react";

type ToastType = "success" | "error";

const TOAST_DURATION_MS = 2800;

/** Transient status message. Render `ToastEl` somewhere in the component. */
export function useToast() {
  const [toast, setToast] = useState<{ msg: string; type: ToastType } | null>(null);

  const showToast = useCallback((msg: string, type: ToastType = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), TOAST_DURATION_MS);
  }, []);

  const ToastEl = toast ? (
    <div className={`ap-toast${toast.type === "error" ? " error" : ""}`}>{toast.msg}</div>
  ) : null;

  return { showToast, ToastEl };
}
