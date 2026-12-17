// Store only tool IDs. A blocked storage API still allows saving during this visit.
const savedKey = 'filezenith.savedTools.v1';
let sessionBookmarks: string | undefined;

export function readBookmarks() {
  try { return sessionBookmarks ?? localStorage.getItem(savedKey) ?? ''; }
  catch { return sessionBookmarks ?? ''; }
}

export function subscribeToBookmarks(refresh: () => void) {
  window.addEventListener('storage', refresh);
  window.addEventListener('fz-bookmarks', refresh);
  return () => {
    window.removeEventListener('storage', refresh);
    window.removeEventListener('fz-bookmarks', refresh);
  };
}

export function toggleBookmark(id: string, saved: Set<string>) {
  const next = new Set(saved);
  if (!next.delete(id)) next.add(id);
  const ids = [...next].join(',');
  try {
    localStorage.setItem(savedKey, ids);
    sessionBookmarks = undefined;
  } catch { sessionBookmarks = ids; }
  window.dispatchEvent(new window.Event('fz-bookmarks'));
}
