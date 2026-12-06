export interface User {
  id: string;
  email: string;
  full_name: string;
  is_active: boolean;
}

export type Visibility = "PRIVATE" | "TEAM" | "PUBLIC";

export interface Bookmark {
  id: string;
  title: string;
  description?: string | null;
  url: string;
  visibility: Visibility;
  team_id?: string | null;
  owner_id: string;
  is_pinned?: boolean;
  tags?: string[];
  created_at?: string | null;
  updated_at?: string | null;
}

export interface Snippet {
  id: string;
  title: string;
  description?: string | null;
  language: string;
  content: string;
  visibility: Visibility;
  team_id?: string | null;
  owner_id: string;
  is_pinned?: boolean;
  tags?: string[];
  created_at?: string | null;
  updated_at?: string | null;
}

export interface Command {
  id: string;
  title: string;
  description?: string | null;
  command: string;
  platform?: string | null;
  environment?: string | null;
  warning?: string | null;
  visibility: Visibility;
  team_id?: string | null;
  owner_id: string;
  is_pinned?: boolean;
  tags?: string[];
  created_at?: string | null;
  updated_at?: string | null;
}

export interface SearchResult {
  type: "bookmark" | "snippet" | "command" | "credential";
  id: string;
  title: string;
  description?: string | null;
}

export interface CredentialItem {
  id: string;
  title: string;
  url?: string | null;
  username: string;
  password: string;
  environment?: string | null;
  description?: string | null;
  visibility: string;
  created_at: string;
  updated_at: string;
}

export interface CredentialPayload {
  title: string;
  url?: string;
  username: string;
  password: string;
  environment?: string;
  description?: string;
}