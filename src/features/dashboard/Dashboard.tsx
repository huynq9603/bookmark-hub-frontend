
import { useEffect, useMemo, useState } from "react";
import {
  Activity, ArrowRight, Bookmark, Braces, Clock, FolderOpen,
  Globe2, KeyRound, Plus, Search, Sparkles, Terminal, Zap,
  ImagePlus, Pencil, Trash2, X, Tag as TagIcon,
} from "lucide-react";
import type {
  Bookmark as BookmarkType, Command, CredentialItem, Snippet, User,
} from "../../types";
import type { TagCollection } from "../../api";
import type { RecentItem, AppTab } from "../../hooks/useBookmarkHub";
import { PaginationBar } from "../../components/common/PaginationBar";
import { formatCreatedAt } from "../../utils/format";
import type { ItemKind } from "../../components/common/ItemModal";

type Props = {
  user: User;
  bookmarks: BookmarkType[];
  snippets: Snippet[];
  commands: Command[];
  credentials: CredentialItem[];
  tags: TagCollection[];
  pinnedItems: RecentItem[];
  recent: RecentItem[];
  allRecent: RecentItem[];
  showAllRecent: boolean;
  setShowAllRecent: (v: boolean | ((p: boolean) => boolean)) => void;
  safeRecentPage: number;
  recentPageSize: number;
  setRecentPage: (v: number) => void;
  setRecentPageSize: (v: number) => void;
  onCreate: (type: ItemKind) => void;
  setTab: (tab: AppTab) => void;
  query: string;
  onSearch: (value: string) => void;
  onSaveTagAppearance: (
    tagName: string,
    options: { image?: File | null; backgroundColor?: string }
  ) => Promise<void>;
  onRemoveTagImage: (tagName: string) => Promise<void>;
};

export function Dashboard({
  user, bookmarks, snippets, commands, credentials, tags,
  pinnedItems, recent, allRecent, showAllRecent, setShowAllRecent,
  safeRecentPage, recentPageSize, setRecentPage, setRecentPageSize,
  onCreate, setTab, query, onSearch,
  onSaveTagAppearance, onRemoveTagImage,
}: Props) {
  const displayName = user.full_name.trim() || "bạn";

  const bookmarkRecent = allRecent
    .filter(item => item.kind === "Bookmark")
    .slice(0, 4);

  const activityRecent = showAllRecent ? recent : recent.slice(0, 4);

  const [editingTag, setEditingTag] = useState<TagCollection | null>(null);

  // Sắp xếp collection theo tên A-Z và chỉ hiển thị 4 collection đầu tiên.
  const displayedTags = useMemo(
    () =>
      [...tags]
        .sort((a, b) =>
          a.name.localeCompare(b.name, "vi", { sensitivity: "base" })
        )
        .slice(0, 4),
    [tags]
  );

  return (
    <section className="dashboard-page dragon-dashboard">
      <div className="dragon-hero dragon-hero--showcase">
        <div className="hero-brand-lockup">
          <img
            className="hero-dragon-logo"
            src="/images/dragonball/db-logo.png"
            alt="DRAGON BALL"
            draggable={false}
            loading="eager"
            decoding="async"
          />
          <div className="hero-brand-copy">
            <strong>Bookmark Hub</strong>
            <small>Collect · Organize · Explore</small>
          </div>
        </div>

        <div className="hero-welcome">
          <div className="hero-kicker">
            <span className="capsule-mini">C</span>
            CAPSULE CORP. KNOWLEDGE SYSTEM
          </div>
          <h1>Chào {displayName} <span>✦</span></h1>
          <p>
            Khám phá, lưu trữ và quản lý kho tri thức của bạn một cách hiệu quả!
          </p>
          <button
            className="hero-add-button"
            onClick={() => onCreate("bookmark")}
          >
            <Plus size={17}/> Thêm nội dung <span>⌄</span>
          </button>
        </div>

        <span className="hero-floating-ball ball-one">★</span>
        <span className="hero-floating-ball ball-two">★★</span>
      </div>

      <div className="stats-grid dragon-stats">
        <Stat
          icon={<Bookmark/>}
          label="Total Bookmarks"
          value={bookmarks.length}
          tone="gold"
          note="Website & tài liệu"
          art="/images/dragonball/stat-dragonballs-seven.png"
        />
        <Stat
          icon={<Braces/>}
          label="Code Snippets"
          value={snippets.length}
          tone="purple"
          note="Đoạn code hữu ích"
          art="/images/dragonball/stat-goku.png"
        />
        <Stat
          icon={<Terminal/>}
          label="Commands"
          value={commands.length}
          tone="navy"
          note="Linux · Docker · K8s"
          art="/images/dragonball/stat-gohan.png"
        />
        <Stat
          icon={<KeyRound/>}
          label="Credentials"
          value={credentials.length}
          tone="mint"
          note="Thông tin bảo mật"
          art="/images/dragonball/stat-piccolo.png"
        />
      </div>

      <div className="dashboard-search">
        <Search size={23}/>
        <input
          value={query}
          onChange={e => onSearch(e.target.value)}
          placeholder="Tìm kiếm bookmark, snippet, command..."
          aria-label="Tìm kiếm toàn bộ nội dung"
        />
        <button onClick={() => onSearch(query)}>
          <span>Search</span><b>✦</b>
        </button>
      </div>

      <div className="dashboard-two-column top-panels">
        <section className="dragon-panel collections-panel">
          <div className="panel-heading">
            <div>
              <span className="panel-heading-icon">
                <FolderOpen size={19}/>
              </span>
              <h2>Your Collections</h2>
            </div>

            {tags.length > 4 ? (
              <button
                className="panel-link"
                onClick={() => setTab("collections")}
              >
                View all <ArrowRight size={15}/>
              </button>
            ) : (
              <span className="panel-hint">
                {tags.length} collections
              </span>
            )}
          </div>

          {displayedTags.length > 0 ? (
            <div className="collection-tiles dynamic-collection-tiles">
              {displayedTags.map(tag => (
                <article
                  className="collection-tile dynamic-collection-tile"
                  key={tag.normalized_name}
                  style={{
                    "--collection-color": tag.background_color,
                  } as React.CSSProperties}
                >
                  <button
                    className="collection-tile-open"
                    onClick={() => onSearch(tag.name)}
                    title={`Tìm kiếm ${tag.name}`}
                  >
                    <span className="dynamic-collection-art">
                      {tag.image_src ? (
                        <img src={tag.image_src} alt={tag.name}/>
                      ) : (
                        <span className="collection-default-icon">
                          <TagIcon size={34}/>
                        </span>
                      )}
                    </span>

                    <span className="collection-tile-label">
                      <b>{tag.name}</b>
                      <small>{tag.count} items</small>
                    </span>
                  </button>

                  <button
                    className="collection-edit-button"
                    title={`Chỉnh sửa ${tag.name}`}
                    aria-label={`Chỉnh sửa collection ${tag.name}`}
                    onClick={() => setEditingTag(tag)}
                  >
                    <Pencil size={15}/>
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="panel-empty">
              <FolderOpen size={25}/>
              <b>Chưa có collection</b>
              <span>
                Thêm tag vào Bookmark, Snippet hoặc Command để tạo collection đầu tiên.
              </span>
            </div>
          )}
        </section>

        <section className="dragon-panel quick-panel">
          <div className="panel-heading">
            <div>
              <span className="panel-heading-icon lightning">
                <Zap size={20}/>
              </span>
              <h2>Quick Access</h2>
            </div>
            <span className="panel-hint">Lối tắt thao tác</span>
          </div>

          <div className="quick-grid dragon-quick-grid">
            <QuickCard
              title="Bookmark"
              desc="Lưu website"
              onClick={() => onCreate("bookmark")}
              tone="pink"
              art="/images/dragonball/quick-door.png"
            />
            <QuickCard
              title="Code Snippet"
              desc="Lưu đoạn code"
              onClick={() => onCreate("snippet")}
              tone="blue"
              art="/images/dragonball/quick-capsule.png"
            />
            <QuickCard
              title="CLI Command"
              desc="Lưu câu lệnh"
              onClick={() => onCreate("command")}
              tone="green"
              art="/images/dragonball/quick-radar.png"
            />
            <QuickCard
              title="Credentials"
              desc="Quản lý tài khoản"
              onClick={() => setTab("credentials")}
              tone="orange"
              art="/images/dragonball/quick-dragonballs.png"
            />
          </div>
        </section>
      </div>

      <div className="dashboard-two-column bottom-panels">
        <section className="dragon-panel recent-panel">
          <div className="panel-heading">
            <div>
              <span className="panel-heading-icon">
                <Clock size={19}/>
              </span>
              <h2>Recent Bookmarks</h2>
            </div>

            {bookmarks.length > 4 && (
              <button
                className="panel-link"
                onClick={() => setTab("bookmarks")}
              >
                View all <ArrowRight size={15}/>
              </button>
            )}
          </div>

          {bookmarkRecent.length ? (
            <div className="reference-bookmark-list">
              {bookmarkRecent.map(item => {
                const timeLabel = formatCreatedAt(item.createdAt);

                return (
                  <button
                    className="reference-bookmark-entry"
                    key={item.id}
                    onClick={() => openRecent(item, setTab)}
                  >
                    <span className="bookmark-site-icon">
                      <Globe2 size={19}/>
                    </span>

                    <span className="bookmark-site-copy">
                      <b>{item.title}</b>
                      <small>{item.sub || item.url || "Bookmark"}</small>
                    </span>

                    <span className="bookmark-entry-meta">
                      {timeLabel && (
                        <small>
                          <Clock size={11}/>{timeLabel}
                        </small>
                      )}
                      <em>Bookmark</em>
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="panel-empty">
              <Bookmark size={22}/>
              <b>Chưa có bookmark gần đây</b>
              <span>
                Lưu website yêu thích để chúng xuất hiện tại đây.
              </span>
            </div>
          )}
        </section>

        <section className="dragon-panel activity-panel">
          <div className="panel-heading">
            <div>
              <span className="panel-heading-icon pulse">
                <Activity size={19}/>
              </span>
              <h2>Latest Activity</h2>
            </div>

            {allRecent.length > 4 && (
              <button
                className="panel-link"
                onClick={() => {
                  setShowAllRecent((value: boolean) => !value);
                  setRecentPage(1);
                }}
              >
                {showAllRecent ? "Thu gọn" : "View all"}
                <ArrowRight size={15}/>
              </button>
            )}
          </div>

          {activityRecent.length ? (
            <div className="activity-list">
              {activityRecent.map(item => (
                <button
                  className="activity-entry"
                  key={`${item.kind}-${item.id}`}
                  onClick={() => openRecent(item, setTab)}
                >
                  <span className={`activity-type-icon ${item.kind.toLowerCase()}`}>
                    {item.kind === "Bookmark" ? (
                      <Bookmark size={20}/>
                    ) : item.kind === "Snippet" ? (
                      <Braces size={20}/>
                    ) : item.kind === "Command" ? (
                      <Terminal size={20}/>
                    ) : (
                      <KeyRound size={20}/>
                    )}
                  </span>

                  <span className="activity-copy">
                    <b>{activityLabel(item)}</b>
                  </span>

                  <small>{relativeTime(item.createdAt)}</small>
                </button>
              ))}
            </div>
          ) : (
            <div className="panel-empty">
              <Sparkles size={22}/>
              <b>Chưa có hoạt động</b>
              <span>
                Các nội dung bạn thêm gần đây sẽ xuất hiện tại đây.
              </span>
            </div>
          )}
        </section>
      </div>

      {pinnedItems.length > 0 && (
        <section className="dragon-panel pinned-strip">
          <div className="panel-heading">
            <div>
              <span className="panel-heading-icon pulse">
                <Sparkles size={19}/>
              </span>
              <h2>Đã ghim</h2>
            </div>
            <span className="panel-hint">Pinned items</span>
          </div>

          <div className="pinned-inline-list">
            {pinnedItems.slice(0, 4).map(item => (
              <button
                key={`${item.kind}-${item.id}`}
                onClick={() => openRecent(item, setTab)}
              >
                <b>{item.title}</b>
                <ArrowRight size={14}/>
              </button>
            ))}
          </div>
        </section>
      )}

      {showAllRecent && allRecent.length > recentPageSize && (
        <div className="dashboard-pagination">
          <PaginationBar
            totalItems={allRecent.length}
            page={safeRecentPage}
            pageSize={recentPageSize}
            onPageChange={setRecentPage}
            onPageSizeChange={setRecentPageSize}
          />
        </div>
      )}

      <div className="dashboard-footer-note">
        <span>✦</span> Your knowledge universe, one bookmark at a time.
      </div>

      {editingTag && (
        <TagAppearanceEditor
          tag={editingTag}
          onClose={() => setEditingTag(null)}
          onSave={async (options) => {
            await onSaveTagAppearance(editingTag.name, options);
            setEditingTag(null);
          }}
          onRemoveImage={async () => {
            await onRemoveTagImage(editingTag.name);
            setEditingTag(null);
          }}
        />
      )}
    </section>
  );
}

export function TagAppearanceEditor({
  tag, onClose, onSave, onRemoveImage,
}: {
  tag: TagCollection;
  onClose: () => void;
  onSave: (options: {
    image?: File | null;
    backgroundColor?: string;
  }) => Promise<void>;
  onRemoveImage: () => Promise<void>;
}) {
  const [color, setColor] = useState(tag.background_color || "#1E3A8A");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(tag.image_src || null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!file) {
      setPreview(tag.image_src || null);
      return;
    }

    const url = URL.createObjectURL(file);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file, tag.image_src]);

  const chooseFile = (selected: File | undefined) => {
    if (!selected) return;

    if (!["image/png", "image/jpeg", "image/webp"].includes(selected.type)) {
      setError("Chỉ hỗ trợ ảnh PNG, JPG hoặc WebP.");
      return;
    }

    if (selected.size > 5 * 1024 * 1024) {
      setError("Ảnh không được vượt quá 5 MB.");
      return;
    }

    setError("");
    setFile(selected);
  };

  const save = async () => {
    setSaving(true);
    setError("");

    try {
      await onSave({
        image: file,
        backgroundColor: color,
      });
    } catch (e: any) {
      setError(e?.response?.data?.detail || "Không thể lưu thay đổi.");
    } finally {
      setSaving(false);
    }
  };

  const removeImage = async () => {
    if (!window.confirm(`Xóa ảnh của collection "${tag.name}"?`)) return;

    setSaving(true);
    setError("");

    try {
      await onRemoveImage();
    } catch (e: any) {
      setError(e?.response?.data?.detail || "Không thể xóa ảnh.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="tag-editor-backdrop"
      onMouseDown={e => {
        if (e.target === e.currentTarget && !saving) onClose();
      }}
    >
      <section
        className="tag-editor-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tag-editor-title"
      >
        <div className="tag-editor-heading">
          <div>
            <span className="tag-editor-eyebrow">
              CAPSULE CORP. COLLECTION
            </span>
            <h3 id="tag-editor-title">Tùy chỉnh {tag.name}</h3>
          </div>

          <button
            type="button"
            className="tag-editor-close"
            onClick={onClose}
            disabled={saving}
            aria-label="Đóng"
          >
            <X size={20}/>
          </button>
        </div>

        <div
          className="tag-editor-preview"
          style={{ backgroundColor: color }}
        >
          {preview ? (
            <img src={preview} alt="Preview collection"/>
          ) : (
            <TagIcon size={48}/>
          )}
          <span>{tag.name}</span>
          <small>{tag.count} items</small>
        </div>

        <label className="tag-editor-label">Ảnh đại diện</label>

        <label className="tag-editor-upload">
          <ImagePlus size={20}/>
          <span>
            {file ? file.name : "Chọn ảnh từ máy tính"}
          </span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={e => chooseFile(e.target.files?.[0])}
          />
        </label>

        <small className="tag-editor-hint">
          PNG, JPG hoặc WebP · Tối đa 5 MB
        </small>

        <label
          className="tag-editor-label"
          htmlFor="tag-background-color"
        >
          Màu nền collection
        </label>

        <div className="tag-editor-color">
          <input
            id="tag-background-color"
            type="color"
            value={color}
            onChange={e => setColor(e.target.value.toUpperCase())}
          />
          <span>{color}</span>
        </div>

        {error && (
          <div className="tag-editor-error">{error}</div>
        )}

        <div className="tag-editor-actions">
          {tag.image_url && (
            <button
              type="button"
              className="tag-editor-delete"
              onClick={removeImage}
              disabled={saving}
            >
              <Trash2 size={16}/> Xóa ảnh
            </button>
          )}

          <button
            type="button"
            className="tag-editor-cancel"
            onClick={onClose}
            disabled={saving}
          >
            Hủy
          </button>

          <button
            type="button"
            className="tag-editor-save"
            onClick={save}
            disabled={saving}
          >
            {saving ? "Đang lưu..." : "Lưu thay đổi"}
          </button>
        </div>
      </section>
    </div>
  );
}

function activityLabel(item: RecentItem) {
  const verb = item.kind === "Credential"
    ? "Updated credential"
    : "Added " + item.kind.toLowerCase();

  return `${verb}: ${item.title}`;
}

function relativeTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  const minutes = Math.max(
    0,
    Math.floor((Date.now() - date.getTime()) / 60000)
  );

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hr ago`;

  return `${Math.floor(hours / 24)} day ago`;
}

function openRecent(
  item: RecentItem,
  setTab: (tab: AppTab) => void
) {
  if (item.kind === "Bookmark" && item.url) {
    window.open(item.url, "_blank", "noopener,noreferrer");
  } else {
    setTab(item.targetTab);
  }
}

function Stat({
  icon, label, value, tone, note, art,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  tone: string;
  note: string;
  art: string;
}) {
  return (
    <div className={`stat-card dragon-stat ${tone}`}>
      <div className="stat-icon">{icon}</div>

      <div className="stat-copy">
        <span>{label}</span>
        <b>{value.toString().padStart(2, "0")}</b>
        <small>{note}</small>
      </div>

      <img
        className="stat-character-art"
        src={art}
        alt=""
        aria-hidden="true"
        draggable={false}
        loading="eager"
        decoding="async"
      />
    </div>
  );
}

function QuickCard({
  title, desc, onClick, tone, art,
}: {
  title: string;
  desc: string;
  onClick: () => void;
  tone: string;
  art: string;
}) {
  return (
    <button
      className={`quick-card dragon-quick-card ${tone}`}
      onClick={onClick}
    >
      <img className="quick-tile-art" src={art} alt=""/>
      <span className="quick-copy">
        <b>{title}</b>
        <small>{desc}</small>
      </span>
    </button>
  );
}
