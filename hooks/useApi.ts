"use client";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";

export function useApi<T>(path: string | null, opts: { auth?: boolean } = {}) {
  const auth = opts.auth ?? true;
  const [tick, setTick] = useState(0);
  const [res, setRes] = useState<{
    key: string;
    data: T | null;
    error: string;
  } | null>(null);
  const key = path ? `${path}#${tick}` : "";

  useEffect(() => {
    if (!path) return;
    let off = false;
    api<T>(path, { auth })
      .then((data) => !off && setRes({ key, data, error: "" }))
      .catch(
        (e) =>
          !off &&
          setRes({
            key,
            data: null,
            error: e instanceof Error ? e.message : "Request failed",
          }),
      );
    return () => {
      off = true;
    };
  }, [key, path, auth]);

  const reload = useCallback(() => setTick((t) => t + 1), []);
  const ready = !!key && res?.key === key;
  return {
    data: ready ? res.data : null,
    error: ready ? res.error : "",
    loading: !!key && !ready,
    reload,
  };
}
