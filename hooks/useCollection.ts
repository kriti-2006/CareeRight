"use client";

import { useCallback, useEffect, useState } from "react";
import {
  list,
  upsert as svcUpsert,
  remove as svcRemove,
  setStatus as svcSetStatus,
  resetCollection,
} from "@/services/dataService";
import type { CollectionName, Status } from "@/services/types";

/**
 * Reactive access to a content collection. Reads after mount (so server and
 * client markup match), then re-reads whenever the local store changes —
 * whether from this tab or another.
 */
export function useCollection<T extends { id: string }>(name: CollectionName) {
  const [items, setItems] = useState<T[]>([]);
  const [ready, setReady] = useState(false);

  const refresh = useCallback(() => {
    setItems(list<T>(name));
    setReady(true);
  }, [name]);

  useEffect(() => {
    refresh();
    const onChange = () => refresh();
    window.addEventListener("careerright:change", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("careerright:change", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, [refresh]);

  return {
    items,
    ready,
    upsert: (record: T) => svcUpsert(name, record),
    remove: (id: string) => svcRemove(name, id),
    setStatus: (id: string, status: Status) => svcSetStatus(name, id, status),
    reset: () => {
      resetCollection(name);
      refresh();
    },
  };
}
