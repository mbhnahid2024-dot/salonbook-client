"use client";
import { useSyncExternalStore } from "react";
import { Toaster } from "sonner";
import { getServerSnapshot, getSnapshot, subscribe } from "@/lib/theme";

export default function ThemedToaster() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return <Toaster richColors position="top-right" theme={theme} />;
}
