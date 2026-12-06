
import { useMemo, useState } from "react";
import { FolderOpen, Search, Tag as TagIcon, Pencil } from "lucide-react";
import type { TagCollection } from "../../api";
import { TagAppearanceEditor } from "../dashboard/Dashboard";

type Props = {
  tags: TagCollection[];
  onSearch: (value: string) => void;
  onSaveTagAppearance: (
    tagName: string,
    options: { image?: File | null; backgroundColor?: string }
  ) => Promise<void>;
  onRemoveTagImage: (tagName: string) => Promise<void>;
};

export function CollectionsPage({
  tags,
  onSearch,
  onSaveTagAppearance,
  onRemoveTagImage,
}: Props) {
  const [search, setSearch] = useState("");
  const [editingTag, setEditingTag] = useState<TagCollection | null>(null);

  const sortedTags = useMemo(
    () =>
      [...tags].sort((a, b) =>
        a.name.localeCompare(b.name, "vi", { sensitivity: "base" })
      ),
    [tags]
  );

  const filteredTags = sortedTags.filter((tag) =>
    tag.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <section className="dashboard-page">
      <div className="collection-top">
        <div className="page-heading">
          <div className="eyebrow">CAPSULE CORP. KNOWLEDGE SYSTEM</div>
          <h1>Your Collections</h1>
          <p>Quản lý và khám phá toàn bộ bộ sưu tập của bạn.</p>
        </div>
        <span className="panel-hint">{tags.length} collections</span>
      </div>

      <div className="dashboard-search">
        <Search size={21} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Tìm kiếm collection..."
          aria-label="Tìm kiếm collection"
        />
      </div>

      {filteredTags.length > 0 ? (
        <div className="collection-tiles dynamic-collection-tiles">
          {filteredTags.map((tag) => (
            <article
              className="collection-tile dynamic-collection-tile"
              key={tag.normalized_name}
              style={
                { "--collection-color": tag.background_color } as React.CSSProperties
              }
            >
              <button
                className="collection-tile-open"
                onClick={() => onSearch(tag.name)}
                title={`Tìm kiếm ${tag.name}`}
              >
                <span className="dynamic-collection-art">
                  {tag.image_src ? (
                    <img src={tag.image_src} alt={tag.name} />
                  ) : (
                    <span className="collection-default-icon">
                      <TagIcon size={34} />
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
                <Pencil size={15} />
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="panel-empty">
          <FolderOpen size={25} />
          <b>
            {tags.length === 0
              ? "Chưa có collection"
              : "Không tìm thấy collection"}
          </b>
          <span>
            {tags.length === 0
              ? "Thêm tag vào Bookmark, Snippet hoặc Command để tạo collection."
              : "Thử tìm kiếm bằng tên collection khác."}
          </span>
        </div>
      )}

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
