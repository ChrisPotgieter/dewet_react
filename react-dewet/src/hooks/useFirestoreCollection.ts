// Live Firestore readers. Both report `loading` until the server has answered — an empty
// result served from the local cache on a first visit is not treated as "loaded".

import { useEffect, useState } from "react";
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  where,
  type QueryConstraint,
  type WhereFilterOp,
} from "firebase/firestore";
import { db } from "../lib/firebase";

type CollectionOptions = {
  orderByField?: string;
  orderDirection?: "asc" | "desc";
  whereField?: string;
  whereOp?: WhereFilterOp;
  whereValue?: unknown;
};

export type FirestoreResult<T> = {
  data: T;
  loading: boolean;
  /** Set when the read failed, e.g. blocked by security rules. */
  error: Error | null;
};

/**
 * Live-updating array of documents (each with its `id`) from a collection.
 *
 * Note: combining `where` on one field with `orderBy` on another needs a composite index
 * in Firestore; prefer ordering in the query and filtering on the client.
 */
export function useFirestoreCollection<T extends { id?: string }>(
  collectionName: string,
  { orderByField, orderDirection = "asc", whereField, whereOp = "==", whereValue }: CollectionOptions = {}
): FirestoreResult<T[]> {
  const [result, setResult] = useState<FirestoreResult<T[]>>({ data: [], loading: true, error: null });

  useEffect(() => {
    const constraints: QueryConstraint[] = [];
    if (whereField && whereValue !== undefined) {
      constraints.push(where(whereField, whereOp, whereValue));
    }
    if (orderByField) {
      constraints.push(orderBy(orderByField, orderDirection));
    }

    const q = query(collection(db, collectionName), ...constraints);
    return onSnapshot(
      q,
      { includeMetadataChanges: true },
      (snap) => {
        if (snap.empty && snap.metadata.fromCache) return;
        setResult({ data: snap.docs.map((d) => ({ id: d.id, ...d.data() }) as T), loading: false, error: null });
      },
      (error) => setResult({ data: [], loading: false, error })
    );
  }, [collectionName, orderByField, orderDirection, whereField, whereOp, whereValue]);

  return result;
}

/** Live-updating single document; `data` is null if it doesn't exist. */
export function useFirestoreDoc<T>(collectionName: string, docId: string): FirestoreResult<T | null> {
  const [result, setResult] = useState<FirestoreResult<T | null>>({ data: null, loading: true, error: null });

  useEffect(() => {
    return onSnapshot(
      doc(db, collectionName, docId),
      { includeMetadataChanges: true },
      (snap) => {
        if (!snap.exists() && snap.metadata.fromCache) return;
        setResult({ data: snap.exists() ? (snap.data() as T) : null, loading: false, error: null });
      },
      (error) => setResult({ data: null, loading: false, error })
    );
  }, [collectionName, docId]);

  return result;
}
