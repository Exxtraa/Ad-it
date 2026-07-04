import { supabase } from "./supabase";

const BASE_URL = import.meta.env.VITE_API_URL;

async function getAccessToken() {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  return session?.access_token ?? null;
}

async function request(method, path, body = null, isFormData = false) {
  const token = await getAccessToken();

  const headers = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? (isFormData ? body : JSON.stringify(body)) : null,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || data.details || "Request failed");
  }

  return data;
}

export const api = {
  get: (path) => request("GET", path),
  post: (path, body) => request("POST", path, body),
  postForm: (path, formData) => request("POST", path, formData, true),
  patch: (path, body) => request("PATCH", path, body),
  delete: (path) => request("DELETE", path),

  generateVideo: (body) => request("POST", "/api/video/generate", body),
  getVideoStatus: (id) => request("GET", `/api/video/status/${id}`),
};