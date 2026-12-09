import { authClient } from "./auth-client";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

let cached: { token: string; exp: number } | null = null;
export const clearToken = () => {
  cached = null;
};

// Better Auth gives us a short-lived JWT (cookie session -> token).
async function getToken(force = false): Promise<string> {
  if (!force && cached && cached.exp > Date.now() + 30_000) return cached.token;
  const { data, error } = await authClient.token();
  if (error || !data?.token)
    throw new ApiError("Please sign in to continue", 401);
  const payload = JSON.parse(
    atob(data.token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")),
  );
  cached = { token: data.token, exp: payload.exp * 1000 };
  return data.token;
}

type Opts = { method?: string; body?: unknown; auth?: boolean };

async function request<T>(
  path: string,
  opts: Opts,
  fresh: boolean,
): Promise<T> {
  const { method = "GET", body, auth = true } = opts;
  const headers: Record<string, string> = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (auth) headers.Authorization = `Bearer ${await getToken(fresh)}`;

  let res: Response;
  try {
    res = await fetch(path, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });
  } catch {
    throw new ApiError(
      "Cannot reach the server. Please check your connection.",
      0,
    );
  }

  // Expired token: get a fresh one and retry once.
  if (res.status === 401 && auth && !fresh) {
    clearToken();
    return request<T>(path, opts, true);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok)
    throw new ApiError(
      (data as { message?: string }).message || "Something went wrong",
      res.status,
    );
  return data as T;
}

export const api = <T = unknown>(path: string, opts: Opts = {}) =>
  request<T>(path, opts, false);

export async function uploadImage(
  file: File,
  kind: "service" | "profile" | "signup",
): Promise<string> {
  const fd = new FormData();
  fd.append("image", file);
  const headers: Record<string, string> = {};
  if (kind !== "signup") headers.Authorization = `Bearer ${await getToken()}`;
  let res: Response;
  try {
    res = await fetch(`/api/uploads/${kind}`, {
      method: "POST",
      headers,
      body: fd,
    });
  } catch {
    throw new ApiError("Image upload failed. Check your connection.", 0);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok)
    throw new ApiError(
      (data as { message?: string }).message || "Image upload failed",
      res.status,
    );
  return (data as { url: string }).url;
}
