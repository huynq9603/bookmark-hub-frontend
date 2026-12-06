import {
  Bookmark,
  Braces,
  FolderOpen,
  KeyRound,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  Terminal,
  Sparkles,
} from "lucide-react";

import type { AppTab } from "../../hooks/useBookmarkHub";
import type { User } from "../../types";

export function AppSidebar({
  tab,
  setTab,
  bookmarksCount,
  snippetsCount,
  commandsCount,
  credentialsCount,
  user,
  onLogout,
}: {
  tab: AppTab;
  setTab: (tab: AppTab) => void;
  bookmarksCount: number;
  snippetsCount: number;
  commandsCount: number;
  credentialsCount: number;
  user: User;
  onLogout: () => void;
}) {
  return (
    <aside className="sidebar dragon-sidebar">
      <div className="brand dragon-brand">
        <div className="capsule-brand-mark">
          <img
            src="/images/dragonball/20-capsule-corp-logo.png"
            alt="Capsule Corp"
          />
        </div>

        <div className="brand-name">
          <strong>
            Bookmark <em>Hub</em>
          </strong>
          <span>PERSONAL KNOWLEDGE BASE</span>
        </div>
      </div>

      <div className="workspace-label">
        <span>WORKSPACE</span>
        <span className="workspace-indicator" />
      </div>

      <nav className="dragon-sidebar-nav">
        <Nav
          active={tab === "overview"}
          icon={<LayoutDashboard size={19} />}
          label="Tổng quan"
          onClick={() => setTab("overview")}
        />

        <Nav
          active={tab === "collections"}
          icon={<FolderOpen size={19} />}
          label="Collections"
          onClick={() => setTab("collections")}
        />

        <div className="sidebar-nav-divider" />

        <Nav
          active={tab === "bookmarks"}
          icon={<Bookmark size={19} />}
          label="Bookmarks"
          count={bookmarksCount}
          onClick={() => setTab("bookmarks")}
        />

        <Nav
          active={tab === "snippets"}
          icon={<Braces size={19} />}
          label="Code Snippets"
          count={snippetsCount}
          onClick={() => setTab("snippets")}
        />

        <Nav
          active={tab === "commands"}
          icon={<Terminal size={19} />}
          label="CLI Commands"
          count={commandsCount}
          onClick={() => setTab("commands")}
        />

        <Nav
          active={tab === "credentials"}
          icon={<KeyRound size={19} />}
          label="Credentials"
          count={credentialsCount}
          onClick={() => setTab("credentials")}
        />
      </nav>

      <div className="sidebar-capsule-card">
        <div className="capsule-card-decoration capsule-decoration-one" />
        <div className="capsule-card-decoration capsule-decoration-two" />

        <div className="capsule-card-top">
          <div className="capsule-card-logo">
            <img
              src="/images/dragonball/20-capsule-corp-logo.png"
              alt="Capsule Corp"
            />
          </div>

          <span className="capsule-card-badge">
            <Sparkles size={11} />
            YOUR WORKSPACE
          </span>
        </div>

        <div className="capsule-card-copy">
          <strong>CAPSULE CORP.</strong>
          <span>Knowledge is power.</span>
        </div>

        <div className="capsule-card-footer">
          <span>BOOKMARK HUB</span>
          <span className="capsule-card-dot" />
          <span>EST. 2026</span>
        </div>
      </div>

      <div className="sidebar-bottom">
        <div className="secure-card dragon-secure">
          <div className="secure-icon">
            <ShieldCheck size={17} />
          </div>

          <div className="secure-copy">
            <b>Dữ liệu của bạn</b>
            <span>Được bảo vệ bằng JWT</span>
          </div>

          <span className="secure-status" />
        </div>

        <div className="profile dragon-profile">
          <div className="avatar">
            {user.full_name.slice(0, 1).toUpperCase()}
          </div>

          <div className="profile-info">
            <b>{user.full_name}</b>
            <span>{user.email}</span>
          </div>

          <button
            className="icon-button sidebar-logout"
            title="Đăng xuất"
            aria-label="Đăng xuất"
            onClick={onLogout}
          >
            <LogOut size={17} />
          </button>
        </div>
      </div>
    </aside>
  );
}

function Nav({
  active,
  icon,
  label,
  count,
  onClick,
}: {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  count?: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`nav-button dragon-nav-button ${active ? "active" : ""}`}
      onClick={onClick}
    >
      <span className="nav-icon">{icon}</span>
      <span className="nav-label">{label}</span>

      {count !== undefined && (
        <small className="nav-count">{count}</small>
      )}

      {active && <span className="nav-active-indicator" />}
    </button>
  );
}