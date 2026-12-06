import { useState, type FormEvent } from "react";
import { Check, X } from "lucide-react";
import api from "../../api";
import type {
  Bookmark as BookmarkType,
  Command as CommandType,
  Snippet,
  Visibility,
} from "../../types";

export type ItemKind = "bookmark" | "snippet" | "command";

const visibilityOptions: Visibility[] = ["PRIVATE", "TEAM", "PUBLIC"];

export function ItemModal({
  type,
  initialItem,
  onClose,
  onSaved,
}: {
  type: ItemKind;
  initialItem?: BookmarkType | Snippet | CommandType | null;
  onClose: () => void;
  onSaved: (isEdit: boolean) => void;
}) {
  const isEdit = Boolean(initialItem);

  const [title, setTitle] = useState(initialItem?.title || "");
  const [description, setDescription] = useState(
    initialItem?.description || ""
  );
  const [visibility, setVisibility] = useState<Visibility>(
    initialItem?.visibility || "PRIVATE"
  );
  const [isPinned, setIsPinned] = useState<boolean>(
    Boolean(initialItem?.is_pinned)
  );
  const [tagsInput, setTagsInput] = useState<string>(
    initialItem?.tags?.join(", ") || ""
  );

  const [url, setUrl] = useState(
    type === "bookmark" && initialItem ? (initialItem as BookmarkType).url : ""
  );

  const [language, setLanguage] = useState(
    type === "snippet" && initialItem
      ? (initialItem as Snippet).language
      : "text"
  );

  const [content, setContent] = useState(
    type === "snippet" && initialItem
      ? (initialItem as Snippet).content
      : type === "command" && initialItem
      ? (initialItem as CommandType).command
      : ""
  );

  const [platform, setPlatform] = useState(
    type === "command" && initialItem
      ? (initialItem as CommandType).platform || ""
      : "Linux"
  );
  const [environment, setEnvironment] = useState(
    type === "command" && initialItem
      ? (initialItem as CommandType).environment || ""
      : ""
  );
  const [warning, setWarning] = useState(
    type === "command" && initialItem
      ? (initialItem as CommandType).warning || ""
      : ""
  );

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");

    const parsedTags = Array.from(
      new Set(
        tagsInput
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      )
    );

    const common = {
      title,
      description: description || null,
      visibility,
      is_pinned: isPinned,
      tags: parsedTags,
    };

    const payload =
      type === "bookmark"
        ? { ...common, url }
        : type === "snippet"
        ? { ...common, language, content }
        : {
            ...common,
            command: content,
            platform: platform || null,
            environment: environment || null,
            warning: warning || null,
          };

    const endpoint =
      type === "bookmark"
        ? "bookmarks"
        : type === "snippet"
        ? "snippets"
        : "commands";

    try {
      if (isEdit && initialItem) {
        await api.put(`/${endpoint}/${initialItem.id}`, payload);
      } else {
        await api.post(`/${endpoint}`, payload);
      }
      onSaved(isEdit);
    } catch (err: any) {
      setError(err?.response?.data?.detail || "Không thể lưu nội dung");
    } finally {
      setBusy(false);
    }
  };

  const isCode = type !== "bookmark";

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`modal ${isCode ? "wide" : ""}`}>
        <div className="modal-head">
          <div>
            <div className="eyebrow">
              {isEdit ? "EDIT LIBRARY ITEM" : "ADD TO YOUR LIBRARY"}
            </div>
            <h2>
              {isEdit ? "Chỉnh sửa " : "Thêm "}
              {type === "bookmark"
                ? "bookmark"
                : type === "snippet"
                ? "code snippet"
                : "CLI command"}
            </h2>
          </div>
          <button className="icon-button" onClick={onClose}>
            <X />
          </button>
        </div>

        <form onSubmit={submit} className="modal-form">
          <label>
            Tiêu đề
            <input
              required
              maxLength={255}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Nhập tiêu đề"
            />
          </label>

          {type === "bookmark" && (
            <label>
              URL
              <input
                required
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
              />
            </label>
          )}

          <label>
            Mô tả
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Mô tả ngắn (không bắt buộc)"
            />
          </label>

          {type === "snippet" && (
            <>
              <label>
                Ngôn ngữ
                <input
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  placeholder="python, bash, yaml..."
                />
              </label>

              <label>
                Nội dung code
                <textarea
                  required
                  rows={9}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Dán đoạn code tại đây..."
                  style={{ fontFamily: "monospace", fontSize: 13 }}
                />
              </label>
            </>
          )}

          {type === "command" && (
            <>
              <div className="two-cols">
                <label>
                  Platform
                  <input
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value)}
                    placeholder="Linux, Windows, Kubernetes..."
                  />
                </label>

                <label>
                  Environment
                  <input
                    value={environment}
                    onChange={(e) => setEnvironment(e.target.value)}
                    placeholder="DEV, SIT, PROD..."
                  />
                </label>
              </div>

              <label>
                Command
                <textarea
                  required
                  rows={5}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="kubectl logs -n {{namespace}} {{pod_name}} --tail={{lines}}"
                  style={{ fontFamily: "monospace", fontSize: 13 }}
                />
              </label>

              <label>
                Cảnh báo
                <textarea
                  rows={2}
                  value={warning}
                  onChange={(e) => setWarning(e.target.value)}
                  placeholder="Lưu ý khi chạy lệnh..."
                />
              </label>
            </>
          )}

          <div className="two-cols">
            <label>
              Tags (ngăn cách bằng dấu phẩy)
              <input
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="k8s, prod, monitoring..."
              />
            </label>

            <label>
              Quyền truy cập
              <select
                value={visibility}
                onChange={(e) => setVisibility(e.target.value as Visibility)}
              >
                {visibilityOptions.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
          </div>

          <label
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={isPinned}
              onChange={(e) => setIsPinned(e.target.checked)}
              style={{ width: "auto" }}
            />
            <span>Ghim mục này lên đầu danh sách & Trang tổng quan</span>
          </label>

          {error && <div className="form-error">{error}</div>}

          <div className="modal-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
            >
              Hủy
            </button>
            <button
              className="primary-button"
              disabled={busy || (isCode && !content.trim())}
            >
              {busy
                ? "Đang lưu..."
                : isEdit
                ? "Lưu thay đổi"
                : "Lưu nội dung"}{" "}
              <Check size={16} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}