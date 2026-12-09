export const money = (n?: number) => `$${Number(n ?? 0).toFixed(2)}`;

export const fmtDate = (d?: string) =>
  d
    ? new Date(`${d}T00:00:00`).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "-";

export const fmtDateTime = (d?: string) =>
  d
    ? new Date(d).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "-";

// Today's date in the salon's timezone (YYYY-MM-DD)
export const todayISO = () =>
  new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });
