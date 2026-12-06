import { useEffect, useMemo, useState } from "react";
import {
  Braces,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Filter,
  Globe2,
  Pencil,
  Pin,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import type {
  Bookmark as BookmarkType,
  Command as CommandType,
  Snippet,
} from "../../types";
import { formatCreatedAt } from "../../utils/format";
import { CommandRunnerCard } from "../commands/CommandRunnerCard";
import type { ItemKind } from "../../components/common/ItemModal";
import { PaginationBar } from "../../components/common/PaginationBar";

export type CollectionTab = "bookmarks" | "snippets" | "commands";

function collectionTitle(tab: CollectionTab) {
  return {
    bookmarks: "Bookmarks",
    snippets: "Code Snippets",
    commands: "CLI Commands",
  }[tab];
}

export function CollectionPage({
  tab,
  bookmarks,
  snippets,
  commands,
  onCreate,
  onEdit,
  onTogglePin,
  onDelete,
}: {
  tab: CollectionTab;
  bookmarks: BookmarkType[];
  snippets: Snippet[];
  commands: CommandType[];
  onCreate: (type: ItemKind) => void;
  onEdit: (
    type: ItemKind,
    item: BookmarkType | Snippet | CommandType
  ) => void;
  onTogglePin: (
    kind: CollectionTab,
    item: BookmarkType | Snippet | CommandType
  ) => void;
  onDelete: (kind: CollectionTab, id: string) => void;
}) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [selectedTag, setSelectedTag] = useState<string>("ALL");
  const [selectedSubFilter, setSelectedSubFilter] = useState<string>("ALL");
  const [selectedEnv, setSelectedEnv] = useState<string>("ALL");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setPage(1);
    setSelectedTag("ALL");
    setSelectedSubFilter("ALL");
    setSelectedEnv("ALL");
  }, [tab]);

  const rawData =
    tab === "bookmarks" ? bookmarks : tab === "snippets" ? snippets : commands;

  const availableTags = useMemo(() => {
    const set = new Set<string>();
    rawData.forEach((item) => item.tags?.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [rawData]);

  const availableSubFilters = useMemo(() => {
    const set = new Set<string>();
    if (tab === "snippets") {
      snippets.forEach((s) => s.language && set.add(s.language));
    } else if (tab === "commands") {
      commands.forEach((c) => c.platform && set.add(c.platform));
    }
    return Array.from(set).sort();
  }, [tab, snippets, commands]);

  const availableEnvs = useMemo(() => {
    if (tab !== "commands") return [];
    const set = new Set<string>();
    commands.forEach((c) => c.environment && set.add(c.environment));
    return Array.from(set).sort();
  }, [tab, commands]);

  const filteredAndSorted = useMemo(() => {
    const filtered = rawData.filter((item: any) => {
      if (selectedTag !== "ALL" && !(item.tags || []).includes(selectedTag)) {
        return false;
      }
      if (selectedSubFilter !== "ALL") {
        if (tab === "snippets" && item.language !== selectedSubFilter) {
          return false;
        }
        if (tab === "commands" && item.platform !== selectedSubFilter) {
          return false;
        }
      }
      if (
        tab === "commands" &&
        selectedEnv !== "ALL" &&
        item.environment !== selectedEnv
      ) {
        return false;
      }
      return true;
    });

    return filtered.sort((a, b) => {
      const pinDiff = Number(Boolean(b.is_pinned)) - Number(Boolean(a.is_pinned));
      if (pinDiff !== 0) return pinDiff;
      const ta = a.created_at ? new Date(a.created_at).getTime() : 0;
      const tb = b.created_at ? new Date(b.created_at).getTime() : 0;
      return tb - ta;
    });
  }, [rawData, tab, selectedTag, selectedSubFilter, selectedEnv]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAndSorted.length / pageSize)
  );
  const safePage = Math.min(page, totalPages);
  const pagedData = filteredAndSorted.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const handleCopy = async (id: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  const title = collectionTitle(tab);
  const itemKind: ItemKind =
    tab === "bookmarks"
      ? "bookmark"
      : tab === "snippets"
      ? "snippet"
      : "command";

  const hasFilters =
    availableTags.length > 0 ||
    availableSubFilters.length > 0 ||
    availableEnvs.length > 0;

  return (
    <section className="collection-page">
      <div className="collection-top">
        <div className="page-heading">
          <div className="eyebrow">YOUR LIBRARY</div>
          <h1>{title}</h1>
          <p>{`Quản lý ${title.toLowerCase()} của bạn.`}</p>
        </div>
        <button
          className="primary-button"
          onClick={() => onCreate(itemKind)}
        >
          <Plus size={17} /> Thêm mới
        </button>
      </div>

      {hasFilters && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 8,
            marginBottom: 16,
            padding: "10px 12px",
            borderRadius: 10,
            background: "rgba(15, 23, 42, 0.55)",
            border: "1px solid rgba(148, 163, 184, 0.14)",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              fontSize: 12,
              color: "#94a3b8",
              marginRight: 4,
            }}
          >
            <Filter size={13} /> Lọc nhanh:
          </span>

          {availableSubFilters.length > 0 && (
            <select
              value={selectedSubFilter}
              onChange={(e) => {
                setSelectedSubFilter(e.target.value);
                setPage(1);
              }}
              style={{
                padding: "4px 8px",
                borderRadius: 6,
                background: "#0f172a",
                color: "#e2e8f0",
                border: "1px solid rgba(148, 163, 184, 0.25)",
                fontSize: 12,
              }}
            >
              <option value="ALL">
                {tab === "snippets" ? "Tất cả ngôn ngữ" : "Tất cả Platform"}
              </option>
              {availableSubFilters.map((val) => (
                <option key={val} value={val}>
                  {val}
                </option>
              ))}
            </select>
          )}

          {availableEnvs.length > 0 && (
            <select
              value={selectedEnv}
              onChange={(e) => {
                setSelectedEnv(e.target.value);
                setPage(1);
              }}
              style={{
                padding: "4px 8px",
                borderRadius: 6,
                background: "#0f172a",
                color: "#e2e8f0",
                border: "1px solid rgba(148, 163, 184, 0.25)",
                fontSize: 12,
              }}
            >
              <option value="ALL">Tất cả Environment</option>
              {availableEnvs.map((env) => (
                <option key={env} value={env}>
                  {env}
                </option>
              ))}
            </select>
          )}

          {availableTags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  setSelectedTag(active ? "ALL" : tag);
                  setPage(1);
                }}
                style={{
                  padding: "3px 9px",
                  borderRadius: 999,
                  fontSize: 12,
                  cursor: "pointer",
                  border: active
                    ? "1px solid #818cf8"
                    : "1px solid rgba(148, 163, 184, 0.2)",
                  background: active
                    ? "rgba(99, 102, 241, 0.28)"
                    : "rgba(15, 23, 42, 0.7)",
                  color: active ? "#e0e7ff" : "#94a3b8",
                }}
              >
                #{tag}
              </button>
            );
          })}
        </div>
      )}

      {filteredAndSorted.length ? (
        <>
          <div className="item-list">
            {tab === "commands"
              ? (pagedData as CommandType[]).map((cmd) => (
                  <CommandRunnerCard
                    key={cmd.id}
                    item={cmd}
                    onDelete={(id) => onDelete("commands", id)}
                    onEdit={(c) => onEdit("command", c)}
                    onTogglePin={(c) => onTogglePin("commands", c)}
                  />
                ))
              : pagedData.map((item: any) => {
                  const timeLabel = formatCreatedAt(item.created_at);
                  const copyText =
                    tab === "bookmarks" ? item.url : item.content;
                  const isCopied = copiedId === item.id;

                  return (
                    <div
                      className="list-row collection-row"
                      key={item.id}
                      style={{
                        borderColor: item.is_pinned
                          ? "rgba(250, 204, 21, 0.35)"
                          : undefined,
                      }}
                    >
                      <div className="item-icon">
                        {tab === "bookmarks" ? (
                          <Globe2 size={18} />
                        ) : (
                          <Braces size={18} />
                        )}
                      </div>
                      <div className="item-main">
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            flexWrap: "wrap",
                          }}
                        >
                          <b>{item.title}</b>
                          {item.tags?.map((tag: string) => (
                            <span
                              key={tag}
                              style={{
                                fontSize: 11,
                                padding: "2px 8px",
                                borderRadius: 999,
                                background: "rgba(99, 102, 241, 0.16)",
                                color: "#a5b4fc",
                              }}
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                        <span>
                          {tab === "bookmarks"
                            ? item.url
                            : `${item.language} · ${
                                item.description || "Không có mô tả"
                              }`}
                        </span>
                      </div>

                      {timeLabel && (
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4,
                            fontSize: 12,
                            color: "#94a3b8",
                            whiteSpace: "nowrap",
                          }}
                          title="Thời gian tạo"
                        >
                          <Clock size={12} />
                          {timeLabel}
                        </span>
                      )}

                      <span
                        className={`visibility ${item.visibility.toLowerCase()}`}
                      >
                        {item.visibility}
                      </span>

                      {tab === "bookmarks" && (
                        <button
                          className="icon-button"
                          title="Mở liên kết"
                          onClick={() =>
                            window.open(
                              item.url,
                              "_blank",
                              "noopener,noreferrer"
                            )
                          }
                        >
                          <ExternalLink size={16} />
                        </button>
                      )}

                      <button
                        className="icon-button"
                        title={
                          tab === "bookmarks" ? "Copy URL" : "Copy đoạn code"
                        }
                        onClick={() => handleCopy(item.id, copyText)}
                      >
                        {isCopied ? (
                          <Check size={16} color="#4ade80" />
                        ) : (
                          <Copy size={16} />
                        )}
                      </button>

                      <button
                        className="icon-button"
                        title={item.is_pinned ? "Bỏ ghim" : "Ghim mục"}
                        onClick={() => onTogglePin(tab, item)}
                        style={{
                          color: item.is_pinned ? "#facc15" : undefined,
                        }}
                      >
                        <Pin size={16} />
                      </button>

                      <button
                        className="icon-button"
                        title="Chỉnh sửa"
                        onClick={() => onEdit(itemKind, item)}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        className="icon-button danger"
                        title="Xóa"
                        onClick={() => onDelete(tab, item.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  );
                })}
          </div>

          <PaginationBar
            totalItems={filteredAndSorted.length}
            page={safePage}
            pageSize={pageSize}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
          />
        </>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">
            <Sparkles size={22} />
          </div>
          <b>Không có dữ liệu phù hợp</b>
          <span>
            Thử đổi bộ lọc hoặc tạo nội dung mới để hiển thị tại đây.
          </span>
        </div>
      )}
    </section>
  );
}