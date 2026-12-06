
import { AuthScreen } from "./features/auth/AuthScreen";
import { CollectionPage } from "./features/collections/CollectionPage";
import { CollectionsPage } from "./features/collections/CollectionsPage";
import { CredentialsSection } from "./features/credentials/CredentialsSection";
import { ItemModal } from "./components/common/ItemModal";
import { AppSidebar } from "./components/layout/AppSidebar";
import { AppHeader } from "./components/layout/AppHeader";
import { Dashboard } from "./features/dashboard/Dashboard";
import { SearchResults } from "./features/search/SearchResults";
import { useBookmarkHub } from "./hooks/useBookmarkHub";

function App() {
  const app = useBookmarkHub();

  if (!app.token || !app.user) {
    return <AuthScreen onLogin={app.login} />;
  }

  return (
    <div className="app-shell">
      <AppSidebar
        tab={app.tab}
        setTab={app.setTab}
        bookmarksCount={app.bookmarks.length}
        snippetsCount={app.snippets.length}
        commandsCount={app.commands.length}
        credentialsCount={app.credentials.length}
        user={app.user}
        onLogout={app.logout}
      />

      <main className="main-area">
        <AppHeader
          tab={app.tab}
          query={app.query}
          onSearch={app.runSearch}
          onClear={app.clearSearch}
          inputRef={app.searchInputRef}
        />

        <div className="content">
          {app.query.trim().length >= 2 ? (
            <SearchResults
              query={app.query}
              results={app.results}
              searching={app.searching}
              onSelect={app.openSearchResult}
            />
          ) : app.tab === "overview" ? (
            <Dashboard
              user={app.user}
              bookmarks={app.bookmarks}
              snippets={app.snippets}
              commands={app.commands}
              credentials={app.credentials}
              tags={app.tags}
              pinnedItems={app.pinnedItems}
              recent={app.recent}
              allRecent={app.allRecent}
              showAllRecent={app.showAllRecent}
              setShowAllRecent={app.setShowAllRecent}
              safeRecentPage={app.safeRecentPage}
              recentPageSize={app.recentPageSize}
              setRecentPage={app.setRecentPage}
              setRecentPageSize={app.setRecentPageSize}
              onCreate={app.openCreate}
              setTab={app.setTab}
              query={app.query}
              onSearch={app.runSearch}
              onSaveTagAppearance={app.saveTagAppearance}
              onRemoveTagImage={app.removeTagImage}
            />
          ) : app.tab === "collections" ? (
            <CollectionsPage
              tags={app.tags}
              onSearch={app.runSearch}
              onSaveTagAppearance={app.saveTagAppearance}
              onRemoveTagImage={app.removeTagImage}
            />
          ) : app.tab === "credentials" ? (
            <CredentialsSection
              items={app.credentials}
              onCreate={app.createCredential}
              onUpdate={app.updateCredentialItem}
              onDelete={app.deleteCredentialItem}
            />
          ) : (
            <CollectionPage
              tab={app.tab}
              bookmarks={app.bookmarks}
              snippets={app.snippets}
              commands={app.commands}
              onCreate={app.openCreate}
              onEdit={app.openEdit}
              onTogglePin={app.togglePin}
              onDelete={app.deleteItem}
            />
          )}
        </div>
      </main>

      {app.modalState && (
        <ItemModal
          type={app.modalState.type}
          initialItem={app.modalState.item}
          onClose={() => app.setModalState(null)}
          onSaved={app.savedItem}
        />
      )}

      {app.error && (
        <div className="toast error">
          <span>{app.error}</span>
          <button onClick={() => app.setError("")}>×</button>
        </div>
      )}

      {app.notice && <div className="toast success">{app.notice}</div>}
    </div>
  );
}

export default App;
