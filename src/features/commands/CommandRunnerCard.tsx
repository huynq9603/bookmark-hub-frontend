import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Check,
  Clock,
  Copy,
  Pencil,
  Pin,
  Terminal,
  Trash2,
} from "lucide-react";
import type { Command } from "../../types";
import { formatCreatedAt } from "../../utils/format";

export function CommandRunnerCard({
  item,
  onDelete,
  onEdit,
  onTogglePin,
}: {
  item: Command;
  onDelete: (id: string) => void;
  onEdit: (item: Command) => void;
  onTogglePin: (item: Command) => void;
}) {
  const variables = useMemo(() => {
    const matches = item.command.matchAll(/\{\{\s*([a-zA-Z0-9_.-]+)\s*\}\}/g);
    return Array.from(new Set(Array.from(matches, (m) => m[1])));
  }, [item.command]);

  const [values, setValues] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  const renderedCommand = useMemo(() => {
    return item.command.replace(/\{\{\s*([a-zA-Z0-9_.-]+)\s*\}\}/g, (_, key) =>
      values[key]?.trim() ? values[key] : `{{${key}}}`
    );
  }, [item.command, values]);

  const copyCommand = async () => {
    await navigator.clipboard.writeText(renderedCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const timeLabel = formatCreatedAt(item.created_at);

  return (
    <div
      className="list-row collection-row command-runner-card"
      style={{
        flexDirection: "column",
        alignItems: "stretch",
        gap: 12,
        borderColor: item.is_pinned ? "rgba(250, 204, 21, 0.35)" : undefined,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div className="item-icon">
          <Terminal size={18} />
        </div>
        <div className="item-main">
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <b>{item.title}</b>
            {item.platform && <span className="type-pill">{item.platform}</span>}
            {item.environment && (
              <span className="type-pill">{item.environment}</span>
            )}
            {item.tags?.map((tag) => (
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
          {item.description && <span>{item.description}</span>}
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
          >
            <Clock size={12} />
            {timeLabel}
          </span>
        )}

        <span className={`visibility ${item.visibility.toLowerCase()}`}>
          {item.visibility}
        </span>

        <button
          className="icon-button"
          title={item.is_pinned ? "Bỏ ghim" : "Ghim lệnh"}
          onClick={() => onTogglePin(item)}
          style={{ color: item.is_pinned ? "#facc15" : undefined }}
        >
          <Pin size={16} />
        </button>

        <button
          className="icon-button"
          title="Chỉnh sửa"
          onClick={() => onEdit(item)}
        >
          <Pencil size={16} />
        </button>

        <button
          className="icon-button danger"
          title="Xóa"
          onClick={() => onDelete(item.id)}
        >
          <Trash2 size={16} />
        </button>
      </div>

      {item.warning && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 12,
            color: "#fbbf24",
            background: "rgba(245, 158, 11, 0.1)",
            padding: "6px 10px",
            borderRadius: 8,
          }}
        >
          <AlertTriangle size={14} />
          <span>{item.warning}</span>
        </div>
      )}

      {variables.length > 0 && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: 8,
          }}
        >
          {variables.map((v) => (
            <input
              key={v}
              value={values[v] || ""}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, [v]: e.target.value }))
              }
              placeholder={v}
              style={{
                padding: "6px 10px",
                borderRadius: 8,
                background: "rgba(15, 23, 42, 0.7)",
                border: "1px solid rgba(148, 163, 184, 0.2)",
                color: "#e2e8f0",
                fontSize: 12,
              }}
            />
          ))}
        </div>
      )}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          background: "#090d16",
          padding: "10px 12px",
          borderRadius: 8,
          border: "1px solid rgba(148, 163, 184, 0.14)",
        }}
      >
        <code
          style={{
            fontFamily: "monospace",
            fontSize: 13,
            color: "#38bdf8",
            whiteSpace: "pre-wrap",
            wordBreak: "break-all",
          }}
        >
          {renderedCommand}
        </code>
        <button
          type="button"
          className="secondary-button"
          onClick={copyCommand}
          style={{ padding: "5px 10px", fontSize: 12, flexShrink: 0 }}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Đã copy" : "Copy"}
        </button>
      </div>
    </div>
  );
}