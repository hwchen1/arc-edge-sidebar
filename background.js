const DEFAULT_SETTINGS = {
  strictFullscreenOnly: true,
  sidebarWidth: 282,
  triggerWidth: 16,
  pinned: false,
  theme: "auto" // "auto" | "light" | "dark"
};

const GROUP_COLORS = ["blue", "purple", "pink", "cyan", "green", "orange", "yellow", "red", "grey"];
const TAB_GROUP_ID_NONE = chrome.tabGroups?.TAB_GROUP_ID_NONE ?? -1;
const PREV_WIN_STATE_KEY = "prevWindowStateByWindow";
const SYNCED_ORIGIN_KEY = "syncedOriginByTabId";

async function getSyncedOrigins() {
  try {
    const res = await chrome.storage.session.get(SYNCED_ORIGIN_KEY);
    return res[SYNCED_ORIGIN_KEY] || {};
  } catch {
    return {};
  }
}

async function saveSyncedOrigins(map) {
  try {
    await chrome.storage.session.set({ [SYNCED_ORIGIN_KEY]: map });
  } catch {
    // Ignore
  }
}

async function setSyncedOrigin(localTabId, remoteTabId, remoteGroupId) {
  if (typeof localTabId !== "number" || typeof remoteTabId !== "number") return;
  const map = await getSyncedOrigins();
  map[String(localTabId)] = { remoteTabId, remoteGroupId };
  await saveSyncedOrigins(map);
}

async function clearSyncedOrigin(localTabId) {
  if (typeof localTabId !== "number") return;
  const map = await getSyncedOrigins();
  if (map[String(localTabId)]) {
    delete map[String(localTabId)];
    await saveSyncedOrigins(map);
  }
}

async function getPrevWindowStates() {
  try {
    const res = await chrome.storage.session.get(PREV_WIN_STATE_KEY);
    return res[PREV_WIN_STATE_KEY] || {};
  } catch {
    return {};
  }
}

async function savePrevWindowStates(map) {
  try {
    await chrome.storage.session.set({ [PREV_WIN_STATE_KEY]: map });
  } catch {
    // Ignore
  }
}

const lastFullscreenToggleByWindow = new Map();

async function toggleWindowFullscreen(windowId) {
  const win =
    windowId !== undefined
      ? await chrome.windows.get(windowId)
      : await chrome.windows.getLastFocused();
  if (!win || typeof win.id !== "number") {
    return { ok: false, isFullscreen: false };
  }

  const now = Date.now();
  const lastAt = lastFullscreenToggleByWindow.get(win.id) || 0;
  if (now - lastAt < 450) {
    return { ok: true, isFullscreen: win.state === "fullscreen" };
  }
  lastFullscreenToggleByWindow.set(win.id, now);

  const prevStates = await getPrevWindowStates();
  const winKey = String(win.id);
  let nextState;

  if (win.state === "fullscreen") {
    const saved = prevStates[winKey];
    nextState = saved === "maximized" ? "maximized" : "normal";
    delete prevStates[winKey];
    await savePrevWindowStates(prevStates);
  } else {
    prevStates[winKey] = win.state === "maximized" ? "maximized" : "normal";
    await savePrevWindowStates(prevStates);
    nextState = "fullscreen";
  }

  await chrome.windows.update(win.id, { state: nextState });

  // Sync active tab right away and after macOS fullscreen transition settles
  notifyActiveTab(win.id);
  setTimeout(() => notifyActiveTab(win.id), 350);
  setTimeout(() => notifyActiveTab(win.id), 850);

  return { ok: true, isFullscreen: nextState === "fullscreen" };
}

async function getSettings() {
  const stored = await chrome.storage.local.get(DEFAULT_SETTINGS);
  return { ...DEFAULT_SETTINGS, ...stored };
}

function normalizeUrlInput(raw) {
  const text = (raw || "").trim();
  if (!text) return null;

  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(text)) {
    return text;
  }

  if (
    !/\s/.test(text) &&
    (/^localhost(:\d+)?(\/.*)?$/i.test(text) ||
      /^\d{1,3}(\.\d{1,3}){3}(:\d+)?(\/.*)?$/.test(text) ||
      /^[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+(:\d+)?(\/.*)?$/.test(text))
  ) {
    return `https://${text}`;
  }

  return `https://www.google.com/search?q=${encodeURIComponent(text)}`;
}

function getDomainLabel(url) {
  try {
    const u = new URL(url);
    if (!/^https?:$/.test(u.protocol)) return null;
    const host = u.hostname.replace(/^www\./, "");
    const parts = host.split(".");
    if (parts.length >= 2) {
      // Handle common 2-level TLDs like co.uk, com.cn, org.cn
      const lastTwo = parts.slice(-2).join(".");
      if (/^(com|org|net|gov|edu|co)\.[a-z]{2}$/i.test(lastTwo) && parts.length >= 3) {
        return parts.slice(-3).join(".");
      }
      return lastTwo;
    }
    return host;
  } catch {
    return null;
  }
}

async function getWindowStateForTab(senderTab) {
  const windowId = senderTab?.windowId;

  const [allTabs, win, settings, allGroups, syncedOrigins] = await Promise.all([
    chrome.tabs.query({}),
    windowId !== undefined ? chrome.windows.get(windowId) : chrome.windows.getCurrent(),
    getSettings(),
    chrome.tabGroups ? chrome.tabGroups.query({}).catch(() => []) : Promise.resolve([]),
    getSyncedOrigins()
  ]);

  const currentWindowId = win?.id ?? windowId;
  const tabs = allTabs
    .filter((t) => t.windowId === currentWindowId)
    .sort((a, b) => a.index - b.index);
  const groups = allGroups.filter((g) => g.windowId === currentWindowId);

  let isBookmarked = false;
  if (senderTab?.url && /^https?:\/\//.test(senderTab.url)) {
    try {
      const found = await chrome.bookmarks.search({ url: senderTab.url });
      isBookmarked = found.length > 0;
    } catch {
      isBookmarked = false;
    }
  }

  const groupMap = {};
  for (const g of groups) {
    groupMap[g.id] = {
      id: g.id,
      title: g.title || "",
      color: g.color || "grey",
      collapsed: Boolean(g.collapsed)
    };
  }

  // Build cross-window synced groups from all other open Chrome windows
  const remoteTabsByGroup = new Map();
  for (const t of allTabs) {
    if (t.windowId === currentWindowId) continue;
    if (typeof t.groupId === "number" && t.groupId !== TAB_GROUP_ID_NONE) {
      if (!remoteTabsByGroup.has(t.groupId)) {
        remoteTabsByGroup.set(t.groupId, []);
      }
      remoteTabsByGroup.get(t.groupId).push(t);
    }
  }

  const syncedGroups = [];
  for (const g of allGroups) {
    if (g.windowId === currentWindowId) continue;
    const gTabs = (remoteTabsByGroup.get(g.id) || []).sort((a, b) => a.index - b.index);
    if (gTabs.length === 0) continue;
    syncedGroups.push({
      id: g.id,
      windowId: g.windowId,
      title: g.title || "",
      color: g.color || "grey",
      collapsed: Boolean(g.collapsed),
      tabs: gTabs.map((t) => ({
        id: t.id,
        windowId: t.windowId,
        index: t.index,
        title: t.title || t.url || "新标签页",
        url: t.url || "",
        favIconUrl: t.favIconUrl || "",
        audible: Boolean(t.audible),
        muted: Boolean(t.mutedInfo?.muted),
        groupId: g.id
      }))
    });
  }

  const activeTab = tabs.find((t) => t.id === senderTab?.id) || tabs.find((t) => t.active);
  const winHeight = typeof win?.height === "number" ? win.height : 0;
  const tabHeight = typeof activeTab?.height === "number" ? activeTab.height : 0;

  return {
    tabs: tabs.map((t) => ({
      id: t.id,
      index: t.index,
      title: t.title || t.url || "新标签页",
      url: t.url || "",
      favIconUrl: t.favIconUrl || "",
      active: Boolean(t.active),
      pinned: Boolean(t.pinned),
      audible: Boolean(t.audible),
      muted: Boolean(t.mutedInfo?.muted),
      groupId: typeof t.groupId === "number" ? t.groupId : TAB_GROUP_ID_NONE
    })),
    groups: groupMap,
    syncedGroups,
    syncedOrigins,
    activeTabId: senderTab?.id ?? tabs.find((t) => t.active)?.id ?? null,
    isFullscreen: win?.state === "fullscreen",
    winHeight,
    tabHeight,
    windowState: win?.state || "normal",
    isBookmarked,
    settings
  };
}

async function notifyActiveTab(windowId, payload = { type: "STATE_CHANGED" }) {
  try {
    const query =
      windowId !== undefined ? { windowId, active: true } : { active: true, lastFocusedWindow: true };
    const tabs = await chrome.tabs.query(query);
    for (const tab of tabs) {
      if (tab.id !== undefined) {
        chrome.tabs.sendMessage(tab.id, payload).catch(() => {});
      }
    }
  } catch {
    // Ignore when no injectable tab exists
  }
}

async function notifyAllActiveTabs(payload = { type: "STATE_CHANGED" }) {
  try {
    const tabs = await chrome.tabs.query({ active: true });
    for (const tab of tabs) {
      if (tab.id !== undefined) {
        chrome.tabs.sendMessage(tab.id, payload).catch(() => {});
      }
    }
  } catch {
    // Ignore when no injectable tab exists
  }
}

async function broadcastSettings() {
  const settings = await getSettings();
  const tabs = await chrome.tabs.query({});
  for (const tab of tabs) {
    if (tab.id !== undefined) {
      chrome.tabs.sendMessage(tab.id, { type: "SETTINGS_CHANGED", settings }).catch(() => {});
    }
  }
}

async function autoGroupByDomain(windowId) {
  const tabs = await chrome.tabs.query(windowId !== undefined ? { windowId } : { currentWindow: true });
  const existingGroups = await chrome.tabGroups.query(windowId !== undefined ? { windowId } : {});
  const groupByTitle = new Map();
  for (const g of existingGroups) {
    if (g.title) groupByTitle.set(g.title.toLowerCase(), g.id);
  }

  const buckets = new Map();
  for (const t of tabs) {
    if (t.pinned) continue;
    if (t.groupId !== undefined && t.groupId !== TAB_GROUP_ID_NONE) continue;
    const domain = getDomainLabel(t.url);
    if (!domain) continue;
    if (!buckets.has(domain)) buckets.set(domain, []);
    buckets.get(domain).push(t.id);
  }

  let colorIdx = existingGroups.length;
  let groupedCount = 0;

  for (const [domain, tabIds] of buckets.entries()) {
    const existingGroupId = groupByTitle.get(domain.toLowerCase());
    if (existingGroupId !== undefined) {
      await chrome.tabs.group({ tabIds, groupId: existingGroupId });
      groupedCount += tabIds.length;
    } else if (tabIds.length >= 2) {
      const newGroupId = await chrome.tabs.group({
        tabIds,
        createProperties: windowId !== undefined ? { windowId } : undefined
      });
      const color = GROUP_COLORS[colorIdx % GROUP_COLORS.length];
      colorIdx += 1;
      await chrome.tabGroups.update(newGroupId, { title: domain, color });
      groupedCount += tabIds.length;
    }
  }

  return groupedCount;
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  (async () => {
    try {
      const tab = sender.tab;
      const winId = tab?.windowId;

      switch (message.type) {
        case "GET_STATE": {
          const state = await getWindowStateForTab(tab);
          sendResponse({ ok: true, data: state });
          break;
        }
        case "SWITCH_TAB": {
          if (typeof message.tabId === "number") {
            await chrome.tabs.update(message.tabId, { active: true });
          }
          sendResponse({ ok: true });
          break;
        }
        case "CLOSE_TAB": {
          if (typeof message.tabId === "number") {
            await chrome.tabs.remove(message.tabId);
          }
          sendResponse({ ok: true });
          break;
        }
        case "TOGGLE_PIN_TAB": {
          if (typeof message.tabId === "number") {
            const target = await chrome.tabs.get(message.tabId);
            await chrome.tabs.update(message.tabId, { pinned: !target.pinned });
          }
          sendResponse({ ok: true });
          break;
        }
        case "TOGGLE_MUTE_TAB": {
          if (typeof message.tabId === "number") {
            const target = await chrome.tabs.get(message.tabId);
            await chrome.tabs.update(message.tabId, { muted: !target.mutedInfo?.muted });
          }
          sendResponse({ ok: true });
          break;
        }
        case "NEW_TAB": {
          const url = message.input ? normalizeUrlInput(message.input) : undefined;
          const createProps = { active: true };
          if (winId !== undefined) createProps.windowId = winId;
          if (url) createProps.url = url;
          const created = await chrome.tabs.create(createProps);
          if (typeof message.groupId === "number" && message.groupId !== TAB_GROUP_ID_NONE && created?.id !== undefined) {
            await chrome.tabs.group({ tabIds: [created.id], groupId: message.groupId });
          }
          sendResponse({ ok: true });
          break;
        }
        case "TOGGLE_GROUP_COLLAPSE": {
          if (typeof message.groupId === "number") {
            const group = await chrome.tabGroups.get(message.groupId);
            await chrome.tabGroups.update(message.groupId, { collapsed: !group.collapsed });
          }
          sendResponse({ ok: true });
          break;
        }
        case "UPDATE_GROUP": {
          if (typeof message.groupId === "number") {
            const updateProps = {};
            if (typeof message.title === "string") updateProps.title = message.title;
            if (typeof message.color === "string" && GROUP_COLORS.includes(message.color)) {
              updateProps.color = message.color;
            }
            if (typeof message.collapsed === "boolean") updateProps.collapsed = message.collapsed;
            await chrome.tabGroups.update(message.groupId, updateProps);
          }
          sendResponse({ ok: true });
          break;
        }
        case "CREATE_GROUP": {
          const targetTabId = typeof message.tabId === "number" ? message.tabId : tab?.id;
          if (typeof targetTabId !== "number") {
            sendResponse({ ok: false, error: "No tab to group" });
            break;
          }
          const newGroupId = await chrome.tabs.group({
            tabIds: [targetTabId],
            createProperties: winId !== undefined ? { windowId: winId } : undefined
          });
          const title = typeof message.title === "string" ? message.title.trim() : "";
          const color =
            typeof message.color === "string" && GROUP_COLORS.includes(message.color)
              ? message.color
              : GROUP_COLORS[Math.floor(Math.random() * GROUP_COLORS.length)];
          await chrome.tabGroups.update(newGroupId, { title, color });
          sendResponse({ ok: true, groupId: newGroupId });
          break;
        }
        case "ADD_TAB_TO_GROUP": {
          if (typeof message.tabId === "number" && typeof message.groupId === "number") {
            await chrome.tabs.group({ tabIds: [message.tabId], groupId: message.groupId });
          }
          sendResponse({ ok: true });
          break;
        }
        case "UNGROUP_TAB": {
          if (typeof message.tabId === "number") {
            await chrome.tabs.ungroup([message.tabId]);
          }
          sendResponse({ ok: true });
          break;
        }
        case "UNGROUP_ALL_IN_GROUP": {
          if (typeof message.groupId === "number") {
            const groupTabs = await chrome.tabs.query({ groupId: message.groupId });
            const ids = groupTabs.map((t) => t.id).filter((id) => typeof id === "number");
            if (ids.length) {
              await chrome.tabs.ungroup(ids);
            }
          }
          sendResponse({ ok: true });
          break;
        }
        case "AUTO_GROUP_BY_DOMAIN": {
          const groupedCount = await autoGroupByDomain(winId);
          sendResponse({ ok: true, groupedCount });
          break;
        }
        case "MOVE_TAB": {
          const tabId = message.tabId;
          if (typeof tabId !== "number") {
            sendResponse({ ok: false, error: "Invalid tabId" });
            break;
          }
          const dragTab = await chrome.tabs.get(tabId);
          const targetWinId = dragTab.windowId;

          if (message.mode === "into-group" && typeof message.targetGroupId === "number") {
            if (!dragTab.pinned) {
              await chrome.tabs.group({ tabIds: [tabId], groupId: message.targetGroupId });
            }
            sendResponse({ ok: true });
            break;
          }

          if (message.mode === "to-end") {
            if (!dragTab.pinned) {
              if (dragTab.groupId !== undefined && dragTab.groupId !== TAB_GROUP_ID_NONE) {
                await chrome.tabs.ungroup([tabId]);
              }
              await chrome.tabs.move(tabId, { index: -1 });
            }
            sendResponse({ ok: true });
            break;
          }

          if (message.mode === "relative-to-group" && typeof message.targetGroupId === "number") {
            if (dragTab.pinned) {
              sendResponse({ ok: false });
              break;
            }
            if (dragTab.groupId !== undefined && dragTab.groupId !== TAB_GROUP_ID_NONE) {
              await chrome.tabs.ungroup([tabId]);
            }
            const [freshDrag, allTabs] = await Promise.all([
              chrome.tabs.get(tabId),
              chrome.tabs.query({ windowId: targetWinId })
            ]);
            const targetGroupTabs = allTabs.filter((t) => t.groupId === message.targetGroupId);
            if (!targetGroupTabs.length) {
              sendResponse({ ok: false });
              break;
            }
            const pinnedCount = allTabs.filter((t) => t.pinned).length;
            const rawDest =
              message.position === "before"
                ? targetGroupTabs[0].index
                : targetGroupTabs[targetGroupTabs.length - 1].index + 1;
            let newIndex = freshDrag.index < rawDest ? rawDest - 1 : rawDest;
            newIndex = Math.max(pinnedCount, Math.min(allTabs.length - 1, newIndex));
            await chrome.tabs.move(tabId, { index: newIndex });
            sendResponse({ ok: true });
            break;
          }

          if (message.mode === "relative-to-tab" && typeof message.targetTabId === "number") {
            if (tabId === message.targetTabId) {
              sendResponse({ ok: true });
              break;
            }
            const targetTabInitial = await chrome.tabs.get(message.targetTabId);
            if (Boolean(dragTab.pinned) !== Boolean(targetTabInitial.pinned)) {
              sendResponse({ ok: false });
              break;
            }

            if (!dragTab.pinned) {
              const targetGid =
                typeof targetTabInitial.groupId === "number" ? targetTabInitial.groupId : TAB_GROUP_ID_NONE;
              const dragGid = typeof dragTab.groupId === "number" ? dragTab.groupId : TAB_GROUP_ID_NONE;

              if (targetGid !== TAB_GROUP_ID_NONE && dragGid !== targetGid) {
                await chrome.tabs.group({ tabIds: [tabId], groupId: targetGid });
              } else if (targetGid === TAB_GROUP_ID_NONE && dragGid !== TAB_GROUP_ID_NONE) {
                await chrome.tabs.ungroup([tabId]);
              }
            }

            const [freshDrag, freshTarget] = await Promise.all([
              chrome.tabs.get(tabId),
              chrome.tabs.get(message.targetTabId)
            ]);
            const rawDest = message.position === "before" ? freshTarget.index : freshTarget.index + 1;
            let newIndex = freshDrag.index < rawDest ? rawDest - 1 : rawDest;
            if (newIndex < 0) newIndex = 0;
            await chrome.tabs.move(tabId, { index: newIndex });
            sendResponse({ ok: true });
            break;
          }

          sendResponse({ ok: false, error: "Unsupported move mode" });
          break;
        }
        case "MOVE_GROUP": {
          const groupId = message.groupId;
          if (typeof groupId !== "number") {
            sendResponse({ ok: false, error: "Invalid groupId" });
            break;
          }
          const group = await chrome.tabGroups.get(groupId);
          const allTabs = await chrome.tabs.query({ windowId: group.windowId });
          const groupTabs = allTabs.filter((t) => t.groupId === groupId);
          if (!groupTabs.length) {
            sendResponse({ ok: false });
            break;
          }
          const pinnedCount = allTabs.filter((t) => t.pinned).length;
          const gStart = groupTabs[0].index;
          const gLen = groupTabs.length;

          let rawDest = allTabs.length;
          if (message.mode === "to-end") {
            rawDest = allTabs.length;
          } else if (message.mode === "relative-to-group" && typeof message.targetGroupId === "number") {
            if (message.targetGroupId === groupId) {
              sendResponse({ ok: true });
              break;
            }
            const targetTabs = allTabs.filter((t) => t.groupId === message.targetGroupId);
            if (!targetTabs.length) {
              sendResponse({ ok: false });
              break;
            }
            rawDest =
              message.position === "before"
                ? targetTabs[0].index
                : targetTabs[targetTabs.length - 1].index + 1;
          } else if (message.mode === "relative-to-tab" && typeof message.targetTabId === "number") {
            const targetTab = allTabs.find((t) => t.id === message.targetTabId);
            if (!targetTab || targetTab.pinned) {
              sendResponse({ ok: false });
              break;
            }
            rawDest = message.position === "before" ? targetTab.index : targetTab.index + 1;
          }

          let finalIndex = gStart < rawDest ? rawDest - gLen : rawDest;
          const maxIndex = Math.max(pinnedCount, allTabs.length - gLen);
          finalIndex = Math.max(pinnedCount, Math.min(maxIndex, finalIndex));

          if (finalIndex !== gStart) {
            await chrome.tabGroups.move(groupId, { index: finalIndex });
          }
          sendResponse({ ok: true });
          break;
        }
        case "NAVIGATE": {
          const url = normalizeUrlInput(message.input);
          if (!url) {
            sendResponse({ ok: false, error: "Empty URL" });
            break;
          }
          if (message.newTab) {
            await chrome.tabs.create({
              url,
              active: true,
              windowId: winId
            });
          } else if (tab?.id !== undefined) {
            await chrome.tabs.update(tab.id, { url });
          }
          sendResponse({ ok: true });
          break;
        }
        case "GO_BACK": {
          if (tab?.id !== undefined) {
            await chrome.tabs.goBack(tab.id).catch(() => {});
          }
          sendResponse({ ok: true });
          break;
        }
        case "GO_FORWARD": {
          if (tab?.id !== undefined) {
            await chrome.tabs.goForward(tab.id).catch(() => {});
          }
          sendResponse({ ok: true });
          break;
        }
        case "RELOAD": {
          if (tab?.id !== undefined) {
            await chrome.tabs.reload(tab.id, { bypassCache: Boolean(message.bypassCache) });
          }
          sendResponse({ ok: true });
          break;
        }
        case "TOGGLE_FULLSCREEN": {
          const result = await toggleWindowFullscreen(winId);
          sendResponse(result);
          break;
        }
        case "OPEN_URL_IN_CURRENT_WINDOW": {
          const targetUrl = message.url;
          const remoteTabId = typeof message.remoteTabId === "number" ? message.remoteTabId : null;
          const remoteGroupId = typeof message.remoteGroupId === "number" ? message.remoteGroupId : null;
          if (!targetUrl) {
            sendResponse({ ok: false });
            break;
          }
          const targetWinId = winId ?? (await chrome.windows.getLastFocused()).id;
          if (!message.forceNewTab) {
            const [localTabs, origins] = await Promise.all([
              chrome.tabs.query({ windowId: targetWinId }),
              getSyncedOrigins()
            ]);
            // 1. Prefer an existing ungrouped local tab already linked to this remote tab
            let existing = null;
            if (remoteTabId !== null) {
              existing = localTabs.find(
                (t) =>
                  !t.pinned &&
                  (t.groupId === undefined || t.groupId === TAB_GROUP_ID_NONE) &&
                  origins[String(t.id)]?.remoteTabId === remoteTabId
              );
            }
            // 2. Fallback to exact URL match in current window
            if (!existing) {
              existing = localTabs.find(
                (t) =>
                  !t.pinned &&
                  (t.groupId === undefined || t.groupId === TAB_GROUP_ID_NONE) &&
                  t.url === targetUrl
              );
            }
            if (existing?.id !== undefined) {
              if (remoteTabId !== null) {
                await setSyncedOrigin(existing.id, remoteTabId, remoteGroupId);
              }
              await chrome.tabs.update(existing.id, { active: true });
              sendResponse({ ok: true, reused: true, tabId: existing.id });
              break;
            }
          }
          const created = await chrome.tabs.create({ windowId: targetWinId, url: targetUrl, active: true });
          if (created?.id !== undefined && remoteTabId !== null) {
            await setSyncedOrigin(created.id, remoteTabId, remoteGroupId);
          }
          sendResponse({ ok: true, reused: false, tabId: created?.id ?? null });
          break;
        }
        case "FOCUS_REMOTE_TAB": {
          if (typeof message.windowId === "number") {
            await chrome.windows.update(message.windowId, { focused: true }).catch(() => {});
          }
          if (typeof message.tabId === "number") {
            await chrome.tabs.update(message.tabId, { active: true }).catch(() => {});
          }
          sendResponse({ ok: true });
          break;
        }
        case "PULL_TAB_TO_CURRENT_WINDOW": {
          if (typeof message.tabId === "number") {
            const targetWinId = winId ?? (await chrome.windows.getLastFocused()).id;
            await chrome.tabs.move(message.tabId, { windowId: targetWinId, index: -1 });
            await chrome.tabs.update(message.tabId, { active: true });
            await notifyAllActiveTabs();
            sendResponse({ ok: true });
            break;
          }
          sendResponse({ ok: false });
          break;
        }
        case "TOGGLE_BOOKMARK": {
          if (!tab?.url || !/^https?:\/\//.test(tab.url)) {
            sendResponse({ ok: false, isBookmarked: false });
            break;
          }
          const existing = await chrome.bookmarks.search({ url: tab.url });
          if (existing.length > 0) {
            for (const bm of existing) {
              await chrome.bookmarks.remove(bm.id);
            }
            sendResponse({ ok: true, isBookmarked: false });
          } else {
            await chrome.bookmarks.create({
              title: tab.title || tab.url,
              url: tab.url
            });
            sendResponse({ ok: true, isBookmarked: true });
          }
          break;
        }
        case "SEARCH_SUGGESTIONS": {
          const q = (message.query || "").trim();
          if (!q) {
            sendResponse({ ok: true, items: [] });
            break;
          }
          const [bookmarks, historyItems] = await Promise.all([
            chrome.bookmarks.search(q).catch(() => []),
            chrome.history.search({ text: q, maxResults: 12, startTime: 0 }).catch(() => [])
          ]);

          const seen = new Set();
          const items = [];

          for (const bm of bookmarks) {
            if (!bm.url || seen.has(bm.url)) continue;
            seen.add(bm.url);
            items.push({
              title: bm.title || bm.url,
              url: bm.url,
              source: "bookmark"
            });
            if (items.length >= 4) break;
          }

          for (const h of historyItems) {
            if (!h.url || seen.has(h.url)) continue;
            seen.add(h.url);
            items.push({
              title: h.title || h.url,
              url: h.url,
              source: "history"
            });
            if (items.length >= 8) break;
          }

          sendResponse({ ok: true, items });
          break;
        }
        case "UPDATE_SETTINGS": {
          const patch = message.patch || {};
          await chrome.storage.local.set(patch);
          await broadcastSettings();
          const settings = await getSettings();
          sendResponse({ ok: true, settings });
          break;
        }
        default:
          sendResponse({ ok: false, error: "Unknown message type" });
      }
    } catch (err) {
      sendResponse({ ok: false, error: String(err) });
    }
  })();
  return true;
});

// Keep active tabs synced across all windows when tabs or tab groups change
chrome.tabs.onCreated.addListener(() => notifyAllActiveTabs());
chrome.tabs.onRemoved.addListener(async (tabId) => {
  await clearSyncedOrigin(tabId);
  notifyAllActiveTabs();
});
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, t) => {
  // If user explicitly pinned or moved a synced-opened tab into a local group, detach its synced link
  if (
    changeInfo.pinned === true ||
    (changeInfo.groupId !== undefined && changeInfo.groupId !== TAB_GROUP_ID_NONE)
  ) {
    await clearSyncedOrigin(tabId);
  }
  if (
    changeInfo.title ||
    changeInfo.favIconUrl ||
    changeInfo.status === "complete" ||
    changeInfo.pinned !== undefined ||
    changeInfo.audible !== undefined ||
    changeInfo.mutedInfo ||
    changeInfo.groupId !== undefined
  ) {
    if (changeInfo.groupId !== undefined || (typeof t.groupId === "number" && t.groupId !== TAB_GROUP_ID_NONE)) {
      notifyAllActiveTabs();
    } else {
      notifyActiveTab(t.windowId);
    }
  }
});
chrome.tabs.onMoved.addListener(() => notifyAllActiveTabs());
chrome.tabs.onActivated.addListener((info) => notifyActiveTab(info.windowId));
chrome.windows.onBoundsChanged.addListener((win) => notifyActiveTab(win.id));
chrome.windows.onRemoved.addListener(async (windowId) => {
  const prevStates = await getPrevWindowStates();
  if (prevStates[String(windowId)]) {
    delete prevStates[String(windowId)];
    await savePrevWindowStates(prevStates);
  }
  notifyAllActiveTabs();
});

if (chrome.tabGroups) {
  chrome.tabGroups.onCreated.addListener(() => notifyAllActiveTabs());
  chrome.tabGroups.onUpdated.addListener(() => notifyAllActiveTabs());
  chrome.tabGroups.onRemoved.addListener(() => notifyAllActiveTabs());
  chrome.tabGroups.onMoved.addListener(() => notifyAllActiveTabs());
}

async function injectIntoTab(tabId, url) {
  if (typeof tabId !== "number" || !url || !/^https?:\/\//i.test(url)) return false;
  try {
    await chrome.scripting.executeScript({
      target: { tabId },
      files: ["content.js"]
    });
    return true;
  } catch {
    return false;
  }
}

async function injectIntoAllOpenTabs() {
  try {
    const tabs = await chrome.tabs.query({});
    await Promise.all(tabs.map((tab) => injectIntoTab(tab.id, tab.url)));
  } catch {
    // Ignore
  }
}

async function sendOrInjectAndSend(tab, payload) {
  if (!tab || typeof tab.id !== "number") return;
  try {
    await chrome.tabs.sendMessage(tab.id, payload);
  } catch {
    const injected = await injectIntoTab(tab.id, tab.url);
    if (injected) {
      await chrome.tabs.sendMessage(tab.id, payload).catch(() => {});
    }
  }
}

chrome.runtime.onInstalled.addListener(() => {
  injectIntoAllOpenTabs();
});

chrome.runtime.onStartup.addListener(() => {
  injectIntoAllOpenTabs();
});

chrome.action.onClicked.addListener(async (tab) => {
  try {
    await toggleWindowFullscreen(tab?.windowId);
  } catch {
    // Ignore
  }
});

chrome.commands.onCommand.addListener(async (command) => {
  if (command === "toggle-window-fullscreen" || command === "toggle-fullscreen") {
    try {
      const win = await chrome.windows.getLastFocused();
      await toggleWindowFullscreen(win?.id);
    } catch {
      // Ignore
    }
    return;
  }
  const [tab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
  if (!tab?.id) return;
  if (command === "toggle-sidebar") {
    await sendOrInjectAndSend(tab, { type: "TOGGLE_SIDEBAR" });
  } else if (command === "focus-url-bar") {
    await sendOrInjectAndSend(tab, { type: "FOCUS_URL_BAR" });
  }
});
