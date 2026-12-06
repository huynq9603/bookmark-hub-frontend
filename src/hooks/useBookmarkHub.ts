
import { useEffect, useMemo, useRef, useState } from "react";
import api, {
  getCredentials,
  getTags,
  getTagImage,
  updateTagAppearance,
  deleteTagImage,
} from "../api";
import type { TagCollection } from "../api";
import type {
  Bookmark,
  Command,
  CredentialItem,
  CredentialPayload,
  SearchResult,
  Snippet,
  User,
} from "../types";
import type { CollectionTab } from "../features/collections/CollectionPage";
import type { ItemKind } from "../components/common/ItemModal";


export type AppTab = "overview" | "collections" | "credentials" | CollectionTab;
export type ModalState = { type: ItemKind; item?: Bookmark | Snippet | Command | null } | null;

export type RecentItem = {
  id: string;
  title: string;
  sub: string;
  kind: "Bookmark" | "Snippet" | "Command" | "Credential";
  targetTab: AppTab;
  url: string;
  isPinned: boolean;
  createdAt: string;
};

export function useBookmarkHub() {
  const [token, setToken] = useState(localStorage.getItem("bookmark_hub_token") || "");
  const [user, setUser] = useState<User | null>(null);
  const [tab, setTab] = useState<AppTab>("overview");
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [commands, setCommands] = useState<Command[]>([]);
  const [credentials, setCredentials] = useState<CredentialItem[]>([]);
  const [tags, setTags] = useState<TagCollection[]>([]);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [modalState, setModalState] = useState<ModalState>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [showAllRecent, setShowAllRecent] = useState(false);
  const [recentPage, setRecentPage] = useState(1);
  const [recentPageSize, setRecentPageSize] = useState(10);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const imageUrlsRef = useRef<string[]>([]);

  const refresh = async () => {
    const [b, s, c, cred, tagData] = await Promise.all([
      api.get<Bookmark[]>("/bookmarks"),
      api.get<Snippet[]>("/snippets"),
      api.get<Command[]>("/commands"),
      getCredentials().catch(() => [] as CredentialItem[]),
      getTags().catch(() => [] as TagCollection[]),
    ]);

    setBookmarks(b.data);
    setSnippets(s.data);
    setCommands(c.data);
    setCredentials(cred);

    const previousUrls = imageUrlsRef.current;
    imageUrlsRef.current = [];

    const updatedTags = await Promise.all(
      tagData.map(async (tag) => {
        const imageSrc = tag.image_url ? await getTagImage(tag.name) : null;

        if (imageSrc) imageUrlsRef.current.push(imageSrc);

        return { ...tag, image_src: imageSrc };
      })
    );

    previousUrls.forEach((url) => URL.revokeObjectURL(url));
    setTags(updatedTags);
  };

  useEffect(() => {
    return () => {
      imageUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      imageUrlsRef.current = [];
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      } else if (e.key === "Escape" && document.activeElement === searchInputRef.current) {
        setQuery("");
        setResults([]);
        searchInputRef.current?.blur();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!token) {
      setUser(null);
      return;
    }

    api.get<User>("/auth/me")
      .then(async (r) => {
        setUser(r.data);
        await refresh();
      })
      .catch(() => {
        localStorage.removeItem("bookmark_hub_token");
        setToken("");
        setUser(null);
      });
  }, [token]);

  useEffect(() => {
    if (!notice) return;

    const timer = window.setTimeout(() => setNotice(""), 2800);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const allRecent = useMemo<RecentItem[]>(() => {
    const merged: RecentItem[] = [
      ...bookmarks.map((x) => ({
        id: `bookmark-${x.id}`,
        title: x.title,
        sub: x.url,
        kind: "Bookmark" as const,
        targetTab: "bookmarks" as AppTab,
        url: x.url,
        isPinned: Boolean(x.is_pinned),
        createdAt: x.created_at || "",
      })),
      ...snippets.map((x) => ({
        id: `snippet-${x.id}`,
        title: x.title,
        sub: x.language,
        kind: "Snippet" as const,
        targetTab: "snippets" as AppTab,
        url: "",
        isPinned: Boolean(x.is_pinned),
        createdAt: x.created_at || "",
      })),
      ...commands.map((x) => ({
        id: `command-${x.id}`,
        title: x.title,
        sub: x.platform || "CLI",
        kind: "Command" as const,
        targetTab: "commands" as AppTab,
        url: "",
        isPinned: Boolean(x.is_pinned),
        createdAt: x.created_at || "",
      })),
      ...credentials.map((x) => ({
        id: `credential-${x.id}`,
        title: x.title,
        sub: x.username,
        kind: "Credential" as const,
        targetTab: "credentials" as AppTab,
        url: "",
        isPinned: false,
        createdAt: x.created_at || "",
      })),
    ];

    return merged.sort(
      (a, b) =>
        (b.createdAt ? new Date(b.createdAt).getTime() : 0) -
        (a.createdAt ? new Date(a.createdAt).getTime() : 0)
    );
  }, [bookmarks, snippets, commands, credentials]);

  const pinnedItems = useMemo(
    () => allRecent.filter((x) => x.isPinned),
    [allRecent]
  );

  const recentTotalPages = Math.max(1, Math.ceil(allRecent.length / recentPageSize));
  const safeRecentPage = Math.min(recentPage, recentTotalPages);

  const recent = showAllRecent
    ? allRecent.slice((safeRecentPage - 1) * recentPageSize, safeRecentPage * recentPageSize)
    : allRecent.slice(0, 6);

  const logout = () => {
    localStorage.removeItem("bookmark_hub_token");
    setToken("");
    setUser(null);
    setBookmarks([]);
    setSnippets([]);
    setCommands([]);
    setCredentials([]);
    setTags([]);
    setTab("overview");
  };

  const login = (accessToken: string, currentUser: User) => {
    localStorage.setItem("bookmark_hub_token", accessToken);
    setToken(accessToken);
    setUser(currentUser);
  };

  const runSearch = async (value: string) => {
    setQuery(value);

    if (value.trim().length < 2) {
      setResults([]);
      return;
    }

    setSearching(true);

    try {
      const r = await api.get("/search", { params: { q: value.trim() } });
      setResults(r.data.items || []);
    } catch {
      setResults([]);
    } finally {
      setSearching(false);
    }
  };

  const clearSearch = () => {
    setQuery("");
    setResults([]);
  };

  const openSearchResult = (r: SearchResult) => {
    if (r.type === "bookmark") {
      const found = bookmarks.find((b) => b.id === r.id);

      if (found?.url) {
        window.open(found.url, "_blank", "noopener,noreferrer");
        return;
      }

      setTab("bookmarks");
    } else if (r.type === "snippet") {
      setTab("snippets");
    } else if (r.type === "command") {
      setTab("commands");
    } else {
      setTab("credentials");
    }

    clearSearch();
  };

  const openCreate = (type: ItemKind) => {
    setError("");
    setModalState({ type, item: null });
  };

  const openEdit = (type: ItemKind, item: Bookmark | Snippet | Command) => {
    setError("");
    setModalState({ type, item });
  };

  const togglePin = async (kind: CollectionTab, item: Bookmark | Snippet | Command) => {
    const nextPinned = !item.is_pinned;

    const base = {
      title: item.title,
      description: item.description ?? null,
      visibility: item.visibility,
      team_id: item.team_id ?? null,
      is_pinned: nextPinned,
      tags: item.tags ?? [],
    };

    const payload =
      kind === "bookmarks"
        ? { ...base, url: (item as Bookmark).url }
        : kind === "snippets"
          ? {
              ...base,
              language: (item as Snippet).language,
              content: (item as Snippet).content,
            }
          : {
              ...base,
              command: (item as Command).command,
              platform: (item as Command).platform ?? null,
              environment: (item as Command).environment ?? null,
              warning: (item as Command).warning ?? null,
            };

    try {
      await api.put(`/${kind}/${item.id}`, payload);
      await refresh();
      setNotice(nextPinned ? "Đã ghim mục" : "Đã bỏ ghim mục");
    } catch (e: any) {
      setError(e?.response?.data?.detail || "Không thể cập nhật trạng thái ghim");
    }
  };

  const deleteItem = async (kind: CollectionTab, id: string) => {
    if (!window.confirm("Bạn chắc chắn muốn xóa mục này?")) return;

    try {
      await api.delete(`/${kind}/${id}`);
      await refresh();
      setNotice("Đã xóa thành công");
    } catch (e: any) {
      setError(e?.response?.data?.detail || "Không thể xóa mục");
    }
  };

  const createCredential = async (payload: CredentialPayload) => {
    try {
      await createCredentialApi(payload);
      await refresh();
      setNotice("Đã lưu tài khoản vào Vault");
    } catch (e: any) {
      setError(e?.response?.data?.detail || "Không thể lưu tài khoản");
    }
  };

  const updateCredentialItem = async (
    id: string,
    payload: Partial<CredentialPayload>
  ) => {
    try {
      await updateCredentialApi(id, payload);
      await refresh();
      setNotice("Đã cập nhật tài khoản");
    } catch (e: any) {
      setError(e?.response?.data?.detail || "Không thể cập nhật tài khoản");
    }
  };

  const deleteCredentialItem = async (id: string) => {
    if (!window.confirm("Bạn chắc chắn muốn xóa tài khoản này?")) return;

    try {
      await deleteCredentialApi(id);
      await refresh();
      setNotice("Đã xóa tài khoản");
    } catch (e: any) {
      setError(e?.response?.data?.detail || "Không thể xóa tài khoản");
    }
  };

  const savedItem = async (isEdit: boolean) => {
    setModalState(null);
    await refresh();
    setNotice(isEdit ? "Đã cập nhật nội dung" : "Đã lưu nội dung thành công");
  };

  const saveTagAppearance = async (
    tagName: string,
    options: { image?: File | null; backgroundColor?: string }
  ) => {
    try {
      await updateTagAppearance(tagName, options);
      await refresh();
      setNotice(`Đã cập nhật collection "${tagName}"`);
    } catch (e: any) {
      setError(e?.response?.data?.detail || "Không thể cập nhật collection");
      throw e;
    }
  };

  const removeTagImage = async (tagName: string) => {
    try {
      await deleteTagImage(tagName);
      await refresh();
      setNotice(`Đã xóa ảnh collection "${tagName}"`);
    } catch (e: any) {
      setError(e?.response?.data?.detail || "Không thể xóa ảnh collection");
      throw e;
    }
  };

  return {
    token,
    user,
    tab,
    setTab,
    bookmarks,
    snippets,
    commands,
    credentials,
    tags,
    query,
    results,
    searching,
    modalState,
    setModalState,
    error,
    setError,
    notice,
    setNotice,
    showAllRecent,
    setShowAllRecent,
    recentPage,
    setRecentPage,
    recentPageSize,
    setRecentPageSize,
    searchInputRef,
    refresh,
    allRecent,
    pinnedItems,
    recent,
    safeRecentPage,
    recentTotalPages,
    logout,
    login,
    runSearch,
    clearSearch,
    openSearchResult,
    openCreate,
    openEdit,
    togglePin,
    deleteItem,
    createCredential,
    updateCredentialItem,
    deleteCredentialItem,
    savedItem,
    saveTagAppearance,
    removeTagImage,
  };
}

import {
  createCredential as createCredentialApi,
  updateCredential as updateCredentialApi,
  deleteCredential as deleteCredentialApi,
} from "../api";

