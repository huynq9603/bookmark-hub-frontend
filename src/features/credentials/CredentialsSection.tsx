import React, { useState } from "react";
import { KeyRound, Copy, Check, Eye, EyeOff, Plus, Pencil, Trash2, ExternalLink, X } from "lucide-react";
import type { CredentialItem, CredentialPayload } from "../../types";

interface Props {
  items: CredentialItem[];
  onCreate: (payload: CredentialPayload) => Promise<void>;
  onUpdate: (id: string, payload: Partial<CredentialPayload>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export const CredentialsSection: React.FC<Props> = ({ items, onCreate, onUpdate, onDelete }) => {
  const [visibleIds, setVisibleIds] = useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  // State tạo mới
  const [createForm, setCreateForm] = useState<CredentialPayload>({
    title: "",
    url: "",
    username: "",
    password: "",
    environment: "DEV",
    description: "",
  });

  // State sửa trực tiếp trên từng thẻ (Inline Edit)
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<CredentialPayload>({
    title: "",
    url: "",
    username: "",
    password: "",
    environment: "DEV",
    description: "",
  });

  const handleCopy = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const toggleReveal = (id: string) => {
    setVisibleIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!createForm.title || !createForm.username || !createForm.password) return;
    await onCreate(createForm);
    setCreateForm({ title: "", url: "", username: "", password: "", environment: "DEV", description: "" });
    setShowCreateForm(false);
  };

  const startInlineEdit = (item: CredentialItem) => {
    setEditingId(item.id);
    setEditForm({
      title: item.title,
      url: item.url || "",
      username: item.username,
      password: item.password,
      environment: item.environment || "DEV",
      description: item.description || "",
    });
  };

  const cancelInlineEdit = () => {
    setEditingId(null);
  };

  const handleSaveInlineEdit = async (e: React.FormEvent, id: string) => {
    e.preventDefault();
    if (!editForm.title || !editForm.username || !editForm.password) return;
    await onUpdate(id, editForm);
    setEditingId(null);
  };

  return (
    <div className="space-y-6 credentials-section">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Credentials Vault</h2>
          <p className="text-sm text-slate-400">
            Lưu trữ tài khoản & mật khẩu được mã hóa, copy nhanh 1 chạm.
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
        >
          <Plus className="h-4 w-4" />
          Thêm tài khoản
        </button>
      </div>

      {showCreateForm && (
        <form
          onSubmit={handleCreateSubmit}
          className="grid grid-cols-1 gap-4 rounded-xl border border-slate-800 bg-slate-900/80 p-5 md:grid-cols-2"
        >
          <input
            required
            placeholder="Tên dịch vụ (vd: Grafana PROD, PostgreSQL Local)"
            value={createForm.title}
            onChange={(e) => setCreateForm({ ...createForm, title: e.target.value })}
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
          <select
            value={createForm.environment}
            onChange={(e) => setCreateForm({ ...createForm, environment: e.target.value })}
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          >
            <option value="DEV">DEV</option>
            <option value="STAGING">STAGING</option>
            <option value="PROD">PROD</option>
          </select>
          <input
            required
            placeholder="Username / Email"
            value={createForm.username}
            onChange={(e) => setCreateForm({ ...createForm, username: e.target.value })}
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
          <input
            required
            type="password"
            placeholder="Password / Token"
            value={createForm.password}
            onChange={(e) => setCreateForm({ ...createForm, password: e.target.value })}
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
          <input
            placeholder="URL đăng nhập (tùy chọn)"
            value={createForm.url}
            onChange={(e) => setCreateForm({ ...createForm, url: e.target.value })}
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white md:col-span-2"
          />
          <input
            placeholder="Ghi chú ngắn (tùy chọn)"
            value={createForm.description}
            onChange={(e) => setCreateForm({ ...createForm, description: e.target.value })}
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white md:col-span-2"
          />
          <div className="flex justify-end gap-2 md:col-span-2">
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
            >
              Lưu vào Vault
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {items.map((item) => {
          const isRevealed = !!visibleIds[item.id];
          const isEditing = editingId === item.id;

          if (isEditing) {
            return (
              <form
                key={item.id}
                onSubmit={(e) => handleSaveInlineEdit(e, item.id)}
                className="flex flex-col gap-3 rounded-xl border border-indigo-500/60 bg-slate-900 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                    Đang chỉnh sửa
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="submit"
                      className="flex items-center gap-1 rounded bg-indigo-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-indigo-500"
                    >
                      <Check className="h-3.5 w-3.5" /> Lưu
                    </button>
                    <button
                      type="button"
                      onClick={cancelInlineEdit}
                      className="rounded bg-slate-800 p-1 text-slate-300 hover:bg-slate-700"
                      title="Hủy"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <input
                    required
                    value={editForm.title}
                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    placeholder="Tên dịch vụ"
                    className="col-span-2 rounded border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-white"
                  />
                  <select
                    value={editForm.environment}
                    onChange={(e) => setEditForm({ ...editForm, environment: e.target.value })}
                    className="rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-xs text-white"
                  >
                    <option value="DEV">DEV</option>
                    <option value="STAGING">STAGING</option>
                    <option value="PROD">PROD</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <input
                    required
                    value={editForm.username}
                    onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                    placeholder="Username"
                    className="rounded border border-slate-700 bg-slate-950 px-2.5 py-1.5 font-mono text-xs text-white"
                  />
                  <input
                    required
                    type="text"
                    value={editForm.password}
                    onChange={(e) => setEditForm({ ...editForm, password: e.target.value })}
                    placeholder="Password"
                    className="rounded border border-slate-700 bg-slate-950 px-2.5 py-1.5 font-mono text-xs text-white"
                  />
                </div>

                <input
                  value={editForm.url}
                  onChange={(e) => setEditForm({ ...editForm, url: e.target.value })}
                  placeholder="URL đăng nhập"
                  className="rounded border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-white"
                />

                <input
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  placeholder="Ghi chú"
                  className="rounded border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-white"
                />
              </form>
            );
          }

          return (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/60 p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="rounded-lg bg-amber-500/10 p-2 text-amber-400">
                    <KeyRound className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium text-white">{item.title}</h3>
                      {item.environment && (
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                            item.environment === "PROD"
                              ? "bg-rose-500/20 text-rose-300"
                              : "bg-slate-800 text-slate-300"
                          }`}
                        >
                          {item.environment}
                        </span>
                      )}
                    </div>
                    {item.description && (
                      <p className="mt-0.5 text-xs text-slate-400">{item.description}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                      title="Mở trang đăng nhập"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  <button
                    onClick={() => startInlineEdit(item)}
                    className="rounded p-1.5 text-slate-400 hover:bg-slate-800 hover:text-indigo-400"
                    title="Chỉnh sửa trực tiếp"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onDelete(item.id)}
                    className="rounded p-1.5 text-slate-400 hover:bg-slate-800 hover:text-rose-400"
                    title="Xóa"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-2 rounded-lg bg-slate-950/80 p-3 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">User:</span>
                  <span className="truncate font-mono text-slate-200">{item.username}</span>
                  <button
                    onClick={() => handleCopy(item.username, `${item.id}-u`)}
                    className="flex items-center gap-1 rounded bg-slate-800 px-2 py-1 text-slate-200 hover:bg-slate-700"
                  >
                    {copiedKey === `${item.id}-u` ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    Copy
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Pass:</span>
                  <span className="truncate font-mono text-slate-200">
                    {isRevealed ? item.password : "••••••••••••"}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => toggleReveal(item.id)}
                      className="rounded bg-slate-800 p-1 text-slate-300 hover:bg-slate-700"
                      title={isRevealed ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                    >
                      {isRevealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    </button>
                    <button
                      onClick={() => handleCopy(item.password, `${item.id}-p`)}
                      className="flex items-center gap-1 rounded bg-slate-800 px-2 py-1 text-slate-200 hover:bg-slate-700"
                    >
                      {copiedKey === `${item.id}-p` ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      Copy
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};