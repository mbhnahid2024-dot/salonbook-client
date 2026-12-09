export type Theme = "light" | "dark";

const KEY = "salonbook-theme";
const listeners = new Set<() => void>();

export const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
};

export const getSnapshot = (): Theme =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

export const getServerSnapshot = (): Theme => "light";

export function setTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* storage can be blocked; the theme still changes for this visit */
  }
  listeners.forEach((l) => l());
}
