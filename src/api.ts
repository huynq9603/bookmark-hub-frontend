
import axios from "axios";
import type { CredentialItem, CredentialPayload } from "./types";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api/v1",
  headers: { "Content-Type": "application/json" }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("bookmark_hub_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export interface TagCollection {
  name: string;
  normalized_name: string;
  count: number;
  background_color: string;
  image_url: string | null;
  image_src?: string | null;
}

export const getTags = async (): Promise<TagCollection[]> => {
  const res = await api.get<TagCollection[]>("/tags");
  return res.data;
};

export const updateTagAppearance = async (
  tagName: string,
  options: { image?: File | null; backgroundColor?: string }
): Promise<void> => {
  const form = new FormData();

  if (options.image) form.append("image", options.image);
  if (options.backgroundColor) {
    form.append("background_color", options.backgroundColor);
  }

  await api.put(
    `/tags/${encodeURIComponent(tagName)}/appearance`,
    form,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
};

export const deleteTagImage = async (tagName: string): Promise<void> => {
  await api.delete(`/tags/${encodeURIComponent(tagName)}/image`);
};

export const getTagImage = async (tagName: string): Promise<string | null> => {
  try {
    const res = await api.get(`/tags/${encodeURIComponent(tagName)}/image`, {
      responseType: "blob"
    });
    return URL.createObjectURL(res.data);
  } catch {
    return null;
  }
};

export const getCredentials = async (q?: string): Promise<CredentialItem[]> => {
  const res = await api.get<CredentialItem[]>("/credentials/", {
    params: q ? { q } : undefined,
  });
  return res.data;
};

export const createCredential = async (payload: CredentialPayload): Promise<CredentialItem> => {
  const res = await api.post<CredentialItem>("/credentials/", payload);
  return res.data;
};

export const updateCredential = async (
  id: string,
  payload: Partial<CredentialPayload>
): Promise<CredentialItem> => {
  const res = await api.put<CredentialItem>(`/credentials/${id}`, payload);
  return res.data;
};

export const deleteCredential = async (id: string): Promise<void> => {
  await api.delete(`/credentials/${id}`);
};

export default api;
