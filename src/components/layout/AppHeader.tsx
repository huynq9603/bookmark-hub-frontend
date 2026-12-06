
import { CircleHelp, Search, X } from "lucide-react";
import type { RefObject } from "react";
import type { AppTab } from "../../hooks/useBookmarkHub";

const labels: Record<AppTab, string> = {
  overview: "Tổng quan",
  collections: "Collections",
  bookmarks: "Bookmarks",
  snippets: "Code Snippets",
  commands: "CLI Commands",
  credentials: "Credentials",
};

export function AppHeader({
  tab,
  query,
  onSearch,
  onClear,
  inputRef,
}: {
  tab: AppTab;
  query: string;
  onSearch: (value: string) => void;
  onClear: () => void;
  inputRef: RefObject<HTMLInputElement | null>;
}) {
  return (
    <header className="topbar">
      <div className="crumb">
        Workspace <span>/</span> <b>{labels[tab]}</b>
      </div>

      <div className="top-actions">
        <div className="search-wrap">
          <Search size={17} />

          <input
            ref={inputRef}
            value={query}
            onChange={e => onSearch(e.target.value)}
            placeholder="Tìm bookmark, snippet, command..."
          />

          {query ? (
            <button
              type="button"
              onClick={onClear}
              title="Xóa tìm kiếm"
              style={{
                background: "none",
                border: "none",
                color: "#94a3b8",
                cursor: "pointer",
                display: "flex",
              }}
            >
              <X size={14} />
            </button>
          ) : (
            <kbd>Ctrl K</kbd>
          )}
        </div>

        <button
          className="help-button"
          title="API documentation"
          onClick={() =>
            window.open("http://127.0.0.1:8000/docs", "_blank")
          }
        >
          <CircleHelp size={19} />
        </button>
      </div>
    </header>
  );
}
