import { useState, type FormEvent } from "react";
import { ArrowRight, Bookmark, Boxes, Braces, Shield, Terminal } from "lucide-react";
import api from "../../api";
import type { User } from "../../types";

export function AuthScreen({
  onLogin,
}: {
  onLogin: (token: string, user: User) => void;
}) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      if (mode === "register") {
        await api.post("/auth/register", {
          email,
          full_name: fullName,
          password,
        });
      }
      const login = await api.post("/auth/login", { email, password });
      const me = await api.get<User>("/auth/me", {
        headers: { Authorization: `Bearer ${login.data.access_token}` },
      });
      onLogin(login.data.access_token, me.data);
    } catch (err: any) {
      setError(
        err?.response?.data?.detail ||
          "Không thể xác thực. Kiểm tra Backend và thông tin đăng nhập."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-art">
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-content">
          <div className="brand-mark large">
            <Boxes size={27} />
          </div>
          <div className="eyebrow">BOOKMARK HUB</div>
          <h1>
            Keep your
            <br />
            <span>knowledge</span>
            <br />
            in one place.
          </h1>
          <p>
            Một không gian gọn gàng để lưu trữ, tổ chức và tìm lại những điều
            quan trọng trong công việc kỹ thuật.
          </p>
          <div className="art-pills">
            <span>
              <Bookmark size={14} /> Bookmarks
            </span>
            <span>
              <Braces size={14} /> Snippets
            </span>
            <span>
              <Terminal size={14} /> Commands
            </span>
          </div>
        </div>
        <div className="art-footer">
          PERSONAL KNOWLEDGE MANAGEMENT · 2026
        </div>
      </div>

      <div className="auth-panel">
        <div className="auth-box">
          <div className="mobile-brand">
            <div className="brand-mark">
              <Boxes />
            </div>
            <b>Bookmark Hub</b>
          </div>

          <div className="eyebrow">
            {mode === "login" ? "WELCOME BACK" : "GET STARTED"}
          </div>
          <h2>{mode === "login" ? "Đăng nhập" : "Tạo tài khoản"}</h2>
          <p className="auth-sub">
            {mode === "login"
              ? "Đăng nhập để tiếp tục không gian làm việc của bạn."
              : "Tạo tài khoản để bắt đầu lưu trữ kiến thức."}
          </p>

          <form onSubmit={submit}>
            {mode === "register" && (
              <label>
                Họ và tên
                <input
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nguyễn Văn A"
                />
              </label>
            )}

            <label>
              Email
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
              />
            </label>

            <label>
              Mật khẩu
              <input
                required
                type="password"
                minLength={mode === "register" ? 12 : 1}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={
                  mode === "register" ? "Tối thiểu 12 ký tự" : "Nhập mật khẩu"
                }
              />
            </label>

            {error && <div className="form-error">{error}</div>}

            <button className="primary-button full" disabled={busy}>
              {busy
                ? "Đang xử lý..."
                : mode === "login"
                ? "Đăng nhập"
                : "Tạo tài khoản"}{" "}
              <ArrowRight size={17} />
            </button>
          </form>

          <div className="auth-switch">
            {mode === "login" ? "Chưa có tài khoản?" : "Đã có tài khoản?"}{" "}
            <button
              type="button"
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                setError("");
              }}
            >
              {mode === "login" ? "Đăng ký" : "Đăng nhập"}
            </button>
          </div>

          <div className="auth-note">
            <Shield size={15} /> Kết nối bảo mật qua JWT Authentication
          </div>
        </div>

        <div className="auth-version">
          BOOKMARK HUB <span>·</span> LOCAL DEVELOPMENT
        </div>
      </div>
    </div>
  );
}