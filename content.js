(() => {
  if (window !== window.top) return;
  if (window.__ARC_EDGE_SIDEBAR_MOUNTED__) return;
  window.__ARC_EDGE_SIDEBAR_MOUNTED__ = true;

  // Solid opaque rich Chrome Tab Group colors with crisp white text
  const GROUP_COLORS_SOLID = {
    blue:   { dot: "#1a73e8", bg: "#1967d2", border: "#1558b0", text: "#ffffff" },
    purple: { dot: "#9334e6", bg: "#7b2cbf", border: "#64209e", text: "#ffffff" },
    pink:   { dot: "#e52592", bg: "#c2185b", border: "#a0134b", text: "#ffffff" },
    red:    { dot: "#d93025", bg: "#c5221f", border: "#a51b18", text: "#ffffff" },
    orange: { dot: "#e8710a", bg: "#d56e0c", border: "#b35b08", text: "#ffffff" },
    yellow: { dot: "#f9ab00", bg: "#b87900", border: "#996400", text: "#ffffff" },
    green:  { dot: "#1e8e3e", bg: "#188038", border: "#13672c", text: "#ffffff" },
    cyan:   { dot: "#129eaf", bg: "#007b83", border: "#006369", text: "#ffffff" },
    grey:   { dot: "#5f6368", bg: "#4a4e54", border: "#3b3e43", text: "#ffffff" }
  };

  const darkSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
  let GROUP_COLORS = GROUP_COLORS_SOLID;
  const COLOR_KEYS = Object.keys(GROUP_COLORS_SOLID);

  const ICONS = {
    back: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3.5L5.5 8l4.5 4.5"/></svg>`,
    forward: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5L10.5 8 6 12.5"/></svg>`,
    reload: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8a5 5 0 1 1-1.35-3.42"/><path d="M13 3.2v2.7h-2.7"/></svg>`,
    link: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6.8 9.2l2.4-2.4"/><path d="M5.6 10.4a2.4 2.4 0 0 1 0-3.4l1.2-1.2a2.4 2.4 0 0 1 3.4 0"/><path d="M10.4 5.6a2.4 2.4 0 0 1 0 3.4l-1.2 1.2a2.4 2.4 0 0 1-3.4 0"/></svg>`,
    check: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.3l3 3 6-6.5"/></svg>`,
    star: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M8 2.2l1.8 3.65 4.03.58-2.92 2.84.69 4.01L8 11.38l-3.6 1.9.69-4.01-2.92-2.84 4.03-.58L8 2.2z"/></svg>`,
    starFilled: `<svg viewBox="0 0 16 16" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"><path d="M8 2.2l1.8 3.65 4.03.58-2.92 2.84.69 4.01L8 11.38l-3.6 1.9.69-4.01-2.92-2.84 4.03-.58L8 2.2z"/></svg>`,
    fullscreen: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.8 6V2.8H6M10 2.8h3.2V6M13.2 10v3.2H10M6 13.2H2.8V10"/></svg>`,
    pin: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9.8 2.8l3.4 3.4-1.6 1.6-1.1-.4-2.2 2.2.4 2-1.2 1.2-2.3-2.3L2.8 13l2.5-2.4-2.3-2.3 1.2-1.2 2 .4 2.2-2.2-.4-1.1 1.8-1.4z"/></svg>`,
    plus: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M8 3.2v9.6M3.2 8h9.6"/></svg>`,
    close: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></svg>`,
    globe: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="8" cy="8" r="5.5"/><path d="M2.8 8h10.4M8 2.5c1.7 1.6 2.5 3.4 2.5 5.5S9.7 11.9 8 13.5C6.3 11.9 5.5 10.1 5.5 8S6.3 4.1 8 2.5z"/></svg>`,
    volume: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.2h2.6l3.2-2.7v9l-3.2-2.7H3z"/><path d="M11.4 5.8a3.2 3.2 0 0 1 0 4.4"/></svg>`,
    muted: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.2h2.6l3.2-2.7v9l-3.2-2.7H3z"/><path d="M11.2 6.2l3 3.6M14.2 6.2l-3 3.6"/></svg>`,
    search: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="7.2" cy="7.2" r="4.3"/><path d="M10.5 10.5l3 3"/></svg>`,
    chevron: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4l4 4-4 4"/></svg>`,
    folder: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2.3 4.5a1.2 1.2 0 0 1 1.2-1.2h3l1.4 1.5h4.6a1.2 1.2 0 0 1 1.2 1.2v5.5a1.2 1.2 0 0 1-1.2 1.2h-9a1.2 1.2 0 0 1-1.2-1.2V4.5z"/></svg>`,
    edit: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10.9 3.1l2 2-7.1 7.1-2.5.5.5-2.5 7.1-7.1z"/></svg>`,
    ungroup: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 4H3.5v8h3M9.5 8h4M11.5 6l2 2-2 2"/></svg>`,
    sparkles: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.2l1.1 3.2 3.2 1.1-3.2 1.1L8 10.8 6.9 7.6 3.7 6.5l3.2-1.1L8 2.2z"/><path d="M12.2 10.2l.5 1.5 1.5.5-1.5.5-.5 1.5-.5-1.5-1.5-.5 1.5-.5.5-1.5z"/></svg>`,
    sun: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="8" cy="8" r="2.8"/><path d="M8 2v1.4M8 12.6V14M2 8h1.4M12.6 8H14M3.8 3.8l1 1M11.2 11.2l1 1M12.2 3.8l-1 1M4.8 11.2l-1 1"/></svg>`,
    moon: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12.8 9.6A5 5 0 0 1 6.4 3.2a5.2 5.2 0 1 0 6.4 6.4z"/></svg>`,
    themeAuto: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="5.3"/><path d="M8 2.7v10.6a5.3 5.3 0 0 0 0-10.6z" fill="currentColor"/></svg>`,
    external: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3.5h6v6"/><path d="M12.5 3.5l-7.5 7.5"/></svg>`,
    pull: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 12.5h-6v-6"/><path d="M3.5 12.5l7.5-7.5"/></svg>`
  };

  let state = {
    tabs: [],
    groups: {},
    syncedGroups: [],
    activeTabId: null,
    isFullscreen: false,
    winHeight: 0,
    tabHeight: 0,
    isBookmarked: false,
    settings: {
      strictFullscreenOnly: true,
      sidebarWidth: 282,
      triggerWidth: 16,
      pinned: false,
      theme: "auto"
    }
  };

  const syncedCollapsedMap = new Map();

  let isOpen = false;
  let isInputFocused = false;
  let isPointerOverSidebar = false;
  let dragState = null;
  let editingGroupId = null;
  let groupPickerTabId = null;
  let openTimer = null;
  let closeTimer = null;
  let suggestTimer = null;
  let suggestions = [];
  let selectedSuggestionIdx = -1;
  let copyFeedbackTimer = null;

  function sendMessage(payload) {
    return new Promise((resolve) => {
      try {
        chrome.runtime.sendMessage(payload, (res) => {
          if (chrome.runtime.lastError) {
            resolve({ ok: false });
            return;
          }
          resolve(res || { ok: false });
        });
      } catch {
        resolve({ ok: false });
      }
    });
  }

  function createHost() {
    const existing = document.getElementById("arc-edge-sidebar-root");
    if (existing) existing.remove();
    const host = document.createElement("div");
    host.id = "arc-edge-sidebar-root";
    host.style.cssText =
      "all:initial;position:fixed;inset:0;pointer-events:none;z-index:2147483647;font-family:-apple-system,BlinkMacSystemFont,'SF Pro Text','PingFang SC','Helvetica Neue',sans-serif;";
    const shadow = host.attachShadow({ mode: "open" });

    shadow.innerHTML = `
      <style>
        *, *::before, *::after {
          box-sizing: border-box;
        }
        /* Chrome Native GM3 Daytime (Light) Theme */
        :host,
        .sidebar-shell[data-theme="light"] {
          --bg-shell: rgba(237, 242, 250, 0.97);
          --border-shell: rgba(68, 71, 70, 0.16);
          --shadow-shell: 0 12px 32px rgba(0, 0, 0, 0.14), 0 2px 6px rgba(0, 0, 0, 0.08);
          --text-primary: #1f1f1f;
          --text-secondary: #444746;
          --text-muted: #5f6368;
          --hover-bg: rgba(31, 31, 31, 0.07);
          --hover-strong: rgba(31, 31, 31, 0.12);
          --active-tab-bg: #ffffff;
          --active-tab-text: #1f1f1f;
          --active-tab-shadow: 0 1px 3px rgba(0, 0, 0, 0.10), 0 0 0 1px rgba(68, 71, 70, 0.08);
          --omnibox-bg: #ffffff;
          --omnibox-hover: #f8fafd;
          --omnibox-focus-bg: #ffffff;
          --accent: #0b57d0;
          --accent-soft: rgba(11, 87, 208, 0.14);
          --accent-ring: rgba(11, 87, 208, 0.24);
          --pill-bg: rgba(255, 255, 255, 0.78);
          --pill-border: rgba(68, 71, 70, 0.14);
          --divider: rgba(68, 71, 70, 0.12);
          --popover-bg: #ffffff;
          --popover-shadow: 0 8px 24px rgba(0, 0, 0, 0.14);
          --switch-off: rgba(68, 71, 70, 0.28);
          --switch-knob: #ffffff;
          --toast-bg: #1f1f1f;
          --toast-text: #ffffff;
          --scrollbar: rgba(68, 71, 70, 0.22);
          --indicator: rgba(26, 115, 232, 0.52);
          --star-active: #1a73e8;
        }

        :host {
          all: initial;
          font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Helvetica Neue", sans-serif;
          -webkit-font-smoothing: antialiased;
          color: var(--text-primary);
        }

        /* Chrome Native GM3 Night (Dark) Theme */
        .sidebar-shell[data-theme="dark"] {
          --bg-shell: rgba(32, 33, 36, 0.97);
          --border-shell: rgba(255, 255, 255, 0.12);
          --shadow-shell: 0 16px 40px rgba(0, 0, 0, 0.48), 0 2px 8px rgba(0, 0, 0, 0.28);
          --text-primary: #e3e3e3;
          --text-secondary: #c4c7c5;
          --text-muted: #9aa0a6;
          --hover-bg: rgba(255, 255, 255, 0.08);
          --hover-strong: rgba(255, 255, 255, 0.14);
          --active-tab-bg: #35363a;
          --active-tab-text: #ffffff;
          --active-tab-shadow: 0 1px 3px rgba(0, 0, 0, 0.28), 0 0 0 1px rgba(255, 255, 255, 0.08);
          --omnibox-bg: #292a2d;
          --omnibox-hover: #303134;
          --omnibox-focus-bg: #202124;
          --accent: #8ab4f8;
          --accent-soft: rgba(138, 180, 248, 0.20);
          --accent-ring: rgba(138, 180, 248, 0.28);
          --pill-bg: rgba(41, 42, 45, 0.85);
          --pill-border: rgba(255, 255, 255, 0.11);
          --divider: rgba(255, 255, 255, 0.10);
          --popover-bg: #292a2d;
          --popover-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);
          --switch-off: rgba(255, 255, 255, 0.22);
          --switch-knob: #ffffff;
          --toast-bg: #303134;
          --toast-text: #e8eaed;
          --scrollbar: rgba(255, 255, 255, 0.18);
          --indicator: rgba(138, 180, 248, 0.55);
          --star-active: #8ab4f8;
        }

        .trigger-zone {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: 16px;
          pointer-events: auto;
          z-index: 1;
          background: transparent;
        }
        .trigger-zone.disabled {
          pointer-events: none;
        }
        .trigger-indicator {
          position: fixed;
          left: 2px;
          top: 50%;
          transform: translateY(-50%);
          width: 3px;
          height: 48px;
          border-radius: 99px;
          background: var(--indicator);
          opacity: 0.35;
          transition: opacity 0.2s ease, transform 0.2s ease;
          pointer-events: none;
        }
        .trigger-zone.disabled + .trigger-indicator {
          opacity: 0;
        }
        .trigger-zone:hover + .trigger-indicator {
          opacity: 0.92;
          transform: translateY(-50%) scaleY(1.15);
        }

        .sidebar-shell {
          position: fixed;
          top: 8px;
          left: 8px;
          bottom: 8px;
          width: 282px;
          border-radius: 14px;
          background: var(--bg-shell);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid var(--border-shell);
          box-shadow: var(--shadow-shell);
          display: flex;
          flex-direction: column;
          padding: 10px;
          gap: 8px;
          pointer-events: none;
          opacity: 0;
          transform: translate3d(calc(-100% - 16px), 0, 0);
          transition:
            transform 150ms cubic-bezier(0.2, 0.85, 0.25, 1),
            opacity 120ms ease;
          z-index: 2;
          user-select: none;
        }
        .sidebar-shell.open {
          pointer-events: auto;
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }

        /* Top controls */
        .topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4px;
          flex-shrink: 0;
        }
        .btn-group {
          display: flex;
          align-items: center;
          gap: 2px;
        }
        .icon-btn {
          width: 28px;
          height: 28px;
          border: none;
          border-radius: 999px;
          background: transparent;
          color: var(--text-secondary);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          padding: 0;
          transition: background 120ms ease, color 120ms ease, transform 100ms ease;
        }
        .icon-btn:hover {
          background: var(--hover-bg);
          color: var(--text-primary);
        }
        .icon-btn:active {
          transform: scale(0.94);
        }
        .icon-btn.active {
          background: var(--accent-soft);
          color: var(--accent);
        }
        .icon-btn.bookmarked {
          color: var(--star-active);
        }
        .icon-btn svg {
          width: 15px;
          height: 15px;
        }

        /* Chrome-native Pill Omnibox */
        .url-wrap {
          position: relative;
          flex-shrink: 0;
        }
        .url-box {
          display: flex;
          align-items: center;
          gap: 6px;
          height: 34px;
          padding: 0 5px 0 12px;
          border-radius: 999px;
          background: var(--omnibox-bg);
          border: 1px solid transparent;
          transition: background 140ms ease, border-color 140ms ease, box-shadow 140ms ease;
        }
        .url-copy-btn {
          width: 24px;
          height: 24px;
          border: none;
          border-radius: 999px;
          background: transparent;
          color: var(--text-muted);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          padding: 0;
          flex-shrink: 0;
          transition: background 120ms ease, color 120ms ease, transform 100ms ease;
        }
        .url-copy-btn:hover {
          background: var(--hover-strong);
          color: var(--text-primary);
        }
        .url-copy-btn:active {
          transform: scale(0.92);
        }
        .url-copy-btn svg {
          width: 14px;
          height: 14px;
        }
        .url-copy-btn .copy-icon-link,
        .url-copy-btn .copy-icon-check {
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .url-copy-btn .copy-icon-check {
          display: none;
        }
        .url-copy-btn.copied {
          color: #188038;
        }
        .sidebar-shell[data-theme="dark"] .url-copy-btn.copied {
          color: #81c995;
        }
        .url-copy-btn.copied .copy-icon-link {
          display: none;
        }
        .url-copy-btn.copied .copy-icon-check {
          display: inline-flex;
        }
        .url-box:hover {
          background: var(--omnibox-hover);
        }
        .url-box.focused {
          background: var(--omnibox-focus-bg);
          border-color: var(--accent);
          box-shadow: 0 0 0 2px var(--accent-ring);
        }
        .url-icon {
          width: 14px;
          height: 14px;
          color: var(--text-muted);
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .url-icon svg {
          width: 14px;
          height: 14px;
        }
        .url-input {
          flex: 1;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          color: var(--text-primary);
          font-size: 12.5px;
          font-family: inherit;
          line-height: 1.4;
          text-overflow: ellipsis;
        }
        .url-input::placeholder {
          color: var(--text-muted);
        }

        /* Autocomplete dropdown */
        .suggestions {
          position: absolute;
          top: calc(100% + 6px);
          left: 0;
          right: 0;
          max-height: 260px;
          overflow-y: auto;
          background: var(--popover-bg);
          border: 1px solid var(--border-shell);
          border-radius: 12px;
          box-shadow: var(--popover-shadow);
          padding: 4px;
          display: none;
          z-index: 20;
        }
        .suggestions.visible {
          display: block;
        }
        .suggest-item {
          display: flex;
          flex-direction: column;
          gap: 2px;
          padding: 7px 9px;
          border-radius: 8px;
          cursor: pointer;
          transition: background 100ms ease;
        }
        .suggest-item:hover,
        .suggest-item.selected {
          background: var(--active-tab-bg);
        }
        .suggest-title {
          font-size: 12px;
          color: var(--text-primary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .suggest-badge {
          font-size: 10px;
          padding: 1px 5px;
          border-radius: 4px;
          background: var(--hover-bg);
          color: var(--text-secondary);
          flex-shrink: 0;
        }
        .suggest-url {
          font-size: 11px;
          color: var(--text-muted);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        /* Pinned tabs grid */
        .pinned-grid {
          display: none;
          grid-template-columns: repeat(5, 1fr);
          gap: 6px;
          flex-shrink: 0;
        }
        .pinned-grid.has-items {
          display: grid;
        }
        .pinned-tile {
          height: 36px;
          border-radius: 10px;
          background: var(--pill-bg);
          border: 1px solid var(--pill-border);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 120ms ease, border-color 120ms ease;
        }
        .pinned-tile:hover {
          background: var(--hover-bg);
        }
        .pinned-tile.active {
          background: var(--active-tab-bg);
          border-color: var(--accent-ring);
        }
        .pinned-tile img {
          width: 16px;
          height: 16px;
          border-radius: 3px;
        }

        /* Quick actions row */
        .quick-actions {
          display: flex;
          align-items: center;
          gap: 4px;
          flex-shrink: 0;
        }
        .action-pill {
          height: 30px;
          padding: 0 9px;
          border-radius: 999px;
          border: 1px solid var(--pill-border);
          background: var(--pill-bg);
          color: var(--text-secondary);
          font-size: 11.5px;
          font-family: inherit;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          cursor: pointer;
          transition: background 120ms ease, color 120ms ease, border-color 120ms ease;
          white-space: nowrap;
        }
        .action-pill.grow {
          flex: 1;
          justify-content: flex-start;
        }
        .action-pill:hover {
          background: var(--hover-bg);
          color: var(--text-primary);
        }
        .action-pill svg {
          width: 13px;
          height: 13px;
          flex-shrink: 0;
        }

        .divider {
          height: 1px;
          background: var(--divider);
          margin: 0 2px;
          flex-shrink: 0;
        }

        /* Tab list & groups */
        .tabs-list {
          flex: 1;
          overflow-y: auto;
          overflow-x: hidden;
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding-right: 2px;
        }
        .tabs-list::-webkit-scrollbar {
          width: 4px;
        }
        .tabs-list::-webkit-scrollbar-thumb {
          background: var(--scrollbar);
          border-radius: 99px;
        }

        .group-block {
          display: flex;
          flex-direction: column;
          border-radius: 12px;
          background: var(--pill-bg);
          border: 1px solid var(--pill-border);
          padding: 4px;
          gap: 2px;
          flex-shrink: 0;
          color: #ffffff;
        }
        .group-block .group-header:hover {
          background: rgba(255, 255, 255, 0.14);
        }
        .group-block .group-count {
          color: rgba(255, 255, 255, 0.92);
          background: rgba(255, 255, 255, 0.18);
        }
        .group-block .group-children {
          border-left-color: rgba(255, 255, 255, 0.32) !important;
        }
        .group-block .tab-item {
          color: rgba(255, 255, 255, 0.92);
        }
        .group-block .tab-item:hover {
          background: rgba(255, 255, 255, 0.16);
          color: #ffffff;
        }
        .group-block .tab-item.active {
          background: rgba(255, 255, 255, 0.26);
          color: #ffffff;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.16);
          font-weight: 600;
        }
        .group-block .tab-favicon {
          color: rgba(255, 255, 255, 0.85);
        }
        .group-block .tab-mini-btn {
          color: rgba(255, 255, 255, 0.86);
        }
        .group-block .tab-mini-btn:hover {
          background: rgba(255, 255, 255, 0.22);
          color: #ffffff;
        }
        .group-header {
          display: flex;
          align-items: center;
          gap: 6px;
          height: 30px;
          padding: 0 6px;
          border-radius: 8px;
          cursor: pointer;
          transition: background 110ms ease;
        }
        .group-header:hover {
          background: var(--hover-bg);
        }
        .group-chevron {
          width: 14px;
          height: 14px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          transition: transform 140ms ease;
          flex-shrink: 0;
        }
        .group-chevron.expanded {
          transform: rotate(90deg);
        }
        .group-chevron svg {
          width: 12px;
          height: 12px;
        }
        .group-title-wrap {
          flex: 1;
          min-width: 0;
          display: flex;
          align-items: center;
        }
        .group-chip {
          display: inline-block;
          max-width: 100%;
          font-size: 12px;
          font-weight: 600;
          line-height: 1.3;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          letter-spacing: 0.1px;
        }
        .picker-group-pill {
          display: inline-flex;
          align-items: center;
          max-width: 100%;
          height: 22px;
          padding: 0 9px;
          border-radius: 999px;
          font-size: 11.5px;
          font-weight: 600;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .group-count {
          font-size: 10.5px;
          color: var(--text-muted);
          padding: 1px 6px;
          border-radius: 99px;
          background: var(--hover-bg);
          flex-shrink: 0;
        }
        .group-actions {
          display: none;
          align-items: center;
          gap: 1px;
          flex-shrink: 0;
        }
        .group-header:hover .group-actions {
          display: flex;
        }
        .group-header:hover .group-count {
          display: none;
        }

        .group-editor {
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding: 6px;
          border-radius: 8px;
          background: var(--popover-bg);
          border: 1px solid var(--accent);
          margin: 2px;
        }
        .group-editor-input {
          width: 100%;
          height: 26px;
          padding: 0 8px;
          border-radius: 6px;
          border: 1px solid var(--pill-border);
          background: var(--omnibox-bg);
          color: var(--text-primary);
          font-size: 12px;
          font-family: inherit;
          outline: none;
        }
        .group-editor-input:focus {
          border-color: var(--accent);
        }
        .color-palette {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4px;
        }
        .color-swatch {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          border: 2px solid transparent;
          cursor: pointer;
          padding: 0;
          transition: transform 100ms ease, border-color 100ms ease;
        }
        .color-swatch:hover {
          transform: scale(1.15);
        }
        .color-swatch.selected {
          border-color: var(--text-primary);
          transform: scale(1.15);
        }

        .group-children {
          display: flex;
          flex-direction: column;
          gap: 2px;
          padding-left: 10px;
          margin-left: 9px;
          border-left: 2px solid var(--divider);
        }
        .group-children.collapsed {
          display: none;
        }

        .tab-item {
          display: flex;
          align-items: center;
          gap: 8px;
          height: 32px;
          padding: 0 8px;
          border-radius: 8px;
          cursor: pointer;
          color: var(--text-secondary);
          transition: background 110ms ease, color 110ms ease;
          flex-shrink: 0;
          position: relative;
        }
        .tab-item:hover {
          background: var(--hover-bg);
          color: var(--text-primary);
        }
        .tab-item.active {
          background: var(--active-tab-bg);
          color: var(--active-tab-text);
          box-shadow: var(--active-tab-shadow);
          font-weight: 500;
        }
        .tab-favicon {
          width: 15px;
          height: 15px;
          border-radius: 4px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          overflow: hidden;
        }
        .tab-favicon img {
          width: 15px;
          height: 15px;
          object-fit: contain;
        }
        .tab-favicon svg {
          width: 14px;
          height: 14px;
        }
        .tab-title {
          flex: 1;
          min-width: 0;
          font-size: 12.5px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .tab-actions {
          display: flex;
          align-items: center;
          gap: 1px;
          flex-shrink: 0;
        }
        .tab-mini-btn {
          width: 21px;
          height: 21px;
          border: none;
          border-radius: 999px;
          background: transparent;
          color: var(--text-muted);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          padding: 0;
          opacity: 0;
          transition: opacity 100ms ease, background 100ms ease, color 100ms ease;
        }
        .tab-mini-btn.always-show {
          opacity: 0.9;
        }
        .tab-item:hover .tab-mini-btn,
        .group-header:hover .tab-mini-btn {
          opacity: 1;
        }
        .tab-mini-btn:hover {
          background: var(--hover-strong);
          color: var(--text-primary);
        }
        .tab-mini-btn svg {
          width: 12px;
          height: 12px;
        }

        /* Inline add-to-group picker */
        .group-picker {
          margin: 2px 4px 4px 20px;
          padding: 4px;
          border-radius: 10px;
          background: var(--popover-bg);
          border: 1px solid var(--border-shell);
          box-shadow: var(--popover-shadow);
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .picker-option {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 5px 8px;
          border-radius: 6px;
          border: none;
          background: transparent;
          color: var(--text-primary);
          font-size: 11.5px;
          font-family: inherit;
          cursor: pointer;
          text-align: left;
        }
        .picker-option:hover {
          background: var(--active-tab-bg);
          color: var(--active-tab-text);
        }

        /* Footer */
        .footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 5px 4px 0;
          border-top: 1px solid var(--divider);
          flex-shrink: 0;
          font-size: 11px;
          color: var(--text-muted);
        }
        .toggle-label {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          color: var(--text-secondary);
        }
        .toggle-label:hover {
          color: var(--text-primary);
        }
        .switch {
          position: relative;
          width: 26px;
          height: 15px;
          border-radius: 99px;
          background: var(--switch-off);
          transition: background 150ms ease;
        }
        .switch::after {
          content: "";
          position: absolute;
          top: 2px;
          left: 2px;
          width: 11px;
          height: 11px;
          border-radius: 50%;
          background: var(--switch-knob);
          transition: transform 150ms ease;
        }
        .switch.on {
          background: var(--accent);
        }
        .switch.on::after {
          transform: translateX(11px);
        }

        .toast {
          position: absolute;
          bottom: 40px;
          left: 50%;
          transform: translateX(-50%) translateY(6px);
          background: var(--toast-bg);
          color: var(--toast-text);
          font-size: 11.5px;
          padding: 5px 10px;
          border-radius: 8px;
          opacity: 0;
          pointer-events: none;
          transition: opacity 150ms ease, transform 150ms ease;
          white-space: nowrap;
          z-index: 30;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.22);
        }
        .toast.visible {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }

        /* Drag & Drop indicators */
        .dragging {
          opacity: 0.36;
        }
        .synced-section-label {
          display: flex;
          align-items: center;
          gap: 6px;
          margin: 10px 4px 4px;
          font-size: 10.5px;
          font-weight: 600;
          color: var(--text-muted);
          letter-spacing: 0.2px;
        }
        .synced-section-label::after {
          content: "";
          flex: 1;
          height: 1px;
          background: var(--divider);
        }
        .synced-open-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.85);
          flex-shrink: 0;
        }
        .group-block .tab-item.synced-remote {
          opacity: 0.86;
        }
        .group-block .tab-item.synced-remote:hover,
        .group-block .tab-item.active {
          opacity: 1;
        }
        .drop-before {
          box-shadow: inset 0 2px 0 0 var(--accent) !important;
        }
        .drop-after {
          box-shadow: inset 0 -2px 0 0 var(--accent) !important;
        }
        .drop-left {
          box-shadow: inset 2px 0 0 0 var(--accent) !important;
        }
        .drop-right {
          box-shadow: inset -2px 0 0 0 var(--accent) !important;
        }
        .drop-into {
          outline: 1.5px solid var(--accent) !important;
          background: var(--accent-soft) !important;
        }
      </style>

      <div class="trigger-zone" id="triggerZone"></div>
      <div class="trigger-indicator" id="triggerIndicator"></div>

      <aside class="sidebar-shell" id="sidebar">
        <div class="topbar">
          <div class="btn-group">
            <button class="icon-btn" id="btnBack" title="后退">${ICONS.back}</button>
            <button class="icon-btn" id="btnForward" title="前进">${ICONS.forward}</button>
            <button class="icon-btn" id="btnReload" title="刷新 (Shift+点击 强制刷新)">${ICONS.reload}</button>
          </div>
          <div class="btn-group">
            <button class="icon-btn" id="btnTheme" title="主题：跟随系统（点击切换白天/夜晚）">${ICONS.themeAuto}</button>
            <button class="icon-btn" id="btnBookmark" title="收藏/取消收藏当前网页">${ICONS.star}</button>
            <button class="icon-btn" id="btnFullscreen" title="切换当前窗口完全全屏 (⇧⌘F)">${ICONS.fullscreen}</button>
            <button class="icon-btn" id="btnPin" title="固定侧边栏">${ICONS.pin}</button>
          </div>
        </div>

        <div class="url-wrap">
          <div class="url-box" id="urlBox">
            <span class="url-icon">${ICONS.search}</span>
            <input
              type="text"
              class="url-input"
              id="urlInput"
              placeholder="输入网址或搜索（⌘+Enter 新标签）"
              autocomplete="off"
              spellcheck="false"
            />
            <button class="url-copy-btn" id="btnCopyUrl" title="复制当前网址">
              <span class="copy-icon-link">${ICONS.link}</span>
              <span class="copy-icon-check">${ICONS.check}</span>
            </button>
          </div>
          <div class="suggestions" id="suggestions"></div>
        </div>

        <div class="pinned-grid" id="pinnedGrid"></div>

        <div class="quick-actions">
          <button class="action-pill grow" id="btnNewTab" title="新建标签页">
            ${ICONS.plus}
            <span>新标签</span>
          </button>
          <button class="action-pill" id="btnNewGroup" title="将当前标签放入新分组">
            ${ICONS.folder}
            <span>建分组</span>
          </button>
          <button class="action-pill" id="btnAutoGroup" title="将相同域名的未分组标签自动合并成组">
            ${ICONS.sparkles}
            <span>自动分组</span>
          </button>
        </div>

        <div class="divider"></div>

        <div class="tabs-list" id="tabsList"></div>

        <div class="footer">
          <span id="tabCount">0 个标签</span>
          <label class="toggle-label" id="fullscreenOnlyToggle" title="开启后仅在无顶部导航栏的完全全屏下生效（普通窗口及带顶栏的 Mac 全屏不触发）">
            <span>仅完全全屏</span>
            <span class="switch" id="fullscreenOnlySwitch"></span>
          </label>
        </div>

        <div class="toast" id="toast"></div>
      </aside>
    `;

    (document.documentElement || document.body).appendChild(host);
    return { host, shadow };
  }

  const { host, shadow } = createHost();
  const els = {
    triggerZone: shadow.getElementById("triggerZone"),
    sidebar: shadow.getElementById("sidebar"),
    btnBack: shadow.getElementById("btnBack"),
    btnForward: shadow.getElementById("btnForward"),
    btnReload: shadow.getElementById("btnReload"),
    btnCopyUrl: shadow.getElementById("btnCopyUrl"),
    btnTheme: shadow.getElementById("btnTheme"),
    btnBookmark: shadow.getElementById("btnBookmark"),
    btnFullscreen: shadow.getElementById("btnFullscreen"),
    btnPin: shadow.getElementById("btnPin"),
    urlBox: shadow.getElementById("urlBox"),
    urlInput: shadow.getElementById("urlInput"),
    suggestions: shadow.getElementById("suggestions"),
    pinnedGrid: shadow.getElementById("pinnedGrid"),
    btnNewTab: shadow.getElementById("btnNewTab"),
    btnNewGroup: shadow.getElementById("btnNewGroup"),
    btnAutoGroup: shadow.getElementById("btnAutoGroup"),
    tabsList: shadow.getElementById("tabsList"),
    tabCount: shadow.getElementById("tabCount"),
    fullscreenOnlyToggle: shadow.getElementById("fullscreenOnlyToggle"),
    fullscreenOnlySwitch: shadow.getElementById("fullscreenOnlySwitch"),
    toast: shadow.getElementById("toast")
  };

  function showToast(text) {
    els.toast.textContent = text;
    els.toast.classList.add("visible");
    clearTimeout(copyFeedbackTimer);
    copyFeedbackTimer = setTimeout(() => {
      els.toast.classList.remove("visible");
    }, 1700);
  }

  function isInteracting() {
    return isInputFocused || editingGroupId !== null || groupPickerTabId !== null || dragState !== null;
  }

  function clearDropIndicators() {
    shadow
      .querySelectorAll(".drop-before, .drop-after, .drop-left, .drop-right, .drop-into")
      .forEach((el) => el.classList.remove("drop-before", "drop-after", "drop-left", "drop-right", "drop-into"));
  }

  function resetDragState() {
    dragState = null;
    clearDropIndicators();
    shadow.querySelectorAll(".dragging").forEach((el) => el.classList.remove("dragging"));
  }

  function isTrueCompleteFullscreen() {
    const fsEl = document.fullscreenElement;
    // 1. Page-level DOM fullscreen (<html> or <body>)
    if (fsEl) {
      return fsEl === document.documentElement || fsEl === document.body;
    }
    if (!state.isFullscreen) return false;
    // 2. Compare Chrome's unzoomed DIP tab.height against screen.height:
    //    - Complete toolbar-free fullscreen: missingHeight is 0..38px (notch only)
    //    - Normal macOS fullscreen with visible Chrome toolbar: missingHeight is ~85..150px
    const tabH = Number(state.tabHeight || 0);
    const screenH = Number(window.screen?.height || 0);
    if (tabH <= 0 || screenH <= 0) return false;
    const missingHeight = screenH - tabH;
    return missingHeight <= 48;
  }

  function isTriggerAllowed() {
    const fsEl = document.fullscreenElement;
    // Never interrupt video / media element fullscreen (e.g. YouTube/Bilibili player)
    if (fsEl && fsEl !== document.documentElement && fsEl !== document.body) {
      return false;
    }
    if (state.settings.strictFullscreenOnly !== false) {
      return isTrueCompleteFullscreen();
    }
    return true;
  }

  function ensureHostInFullscreenRoot() {
    const fsEl = document.fullscreenElement;
    const desiredParent =
      fsEl === document.body ? document.body : document.documentElement || document.body;
    if (desiredParent && host.parentElement !== desiredParent) {
      desiredParent.appendChild(host);
    }
  }

  function updateTriggerState() {
    ensureHostInFullscreenRoot();
    const allowed = isTriggerAllowed();
    els.triggerZone.classList.toggle("disabled", !allowed);
    if (!allowed && isOpen) {
      closeSidebar(true);
    }
  }

  function formatDisplayUrl(url) {
    try {
      const u = new URL(url);
      return u.hostname.replace(/^www\./, "") + (u.pathname === "/" ? "" : u.pathname);
    } catch {
      return url || "";
    }
  }

  function createFaviconEl(favIconUrl) {
    const wrap = document.createElement("span");
    wrap.className = "tab-favicon";
    if (favIconUrl && !favIconUrl.startsWith("chrome://")) {
      const img = document.createElement("img");
      img.src = favIconUrl;
      img.alt = "";
      img.onerror = () => {
        wrap.innerHTML = ICONS.globe;
      };
      wrap.appendChild(img);
    } else {
      wrap.innerHTML = ICONS.globe;
    }
    return wrap;
  }

  function buildTabRow(tab, inGroup) {
    const container = document.createElement("div");

    const row = document.createElement("div");
    row.className = "tab-item" + (tab.active ? " active" : "");
    row.title = `${tab.title}\n${tab.url}`;
    row.draggable = true;

    row.addEventListener("dragstart", (e) => {
      if (e.target.closest("button, input")) {
        e.preventDefault();
        return;
      }
      dragState = { type: "tab", id: tab.id };
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", `tab:${tab.id}`);
      row.classList.add("dragging");
    });

    row.addEventListener("dragend", () => {
      resetDragState();
    });

    row.addEventListener("dragover", (e) => {
      if (!dragState) return;
      if (dragState.type === "tab" && dragState.id !== tab.id) {
        e.preventDefault();
        e.stopPropagation();
        e.dataTransfer.dropEffect = "move";
        clearDropIndicators();
        const rect = row.getBoundingClientRect();
        const pos = e.clientY - rect.top < rect.height / 2 ? "before" : "after";
        row.classList.add(pos === "before" ? "drop-before" : "drop-after");
      } else if (dragState.type === "group" && !inGroup) {
        e.preventDefault();
        e.stopPropagation();
        e.dataTransfer.dropEffect = "move";
        clearDropIndicators();
        const rect = row.getBoundingClientRect();
        const pos = e.clientY - rect.top < rect.height / 2 ? "before" : "after";
        row.classList.add(pos === "before" ? "drop-before" : "drop-after");
      }
    });

    row.addEventListener("drop", async (e) => {
      if (!dragState) return;
      const currentDrag = { ...dragState };
      if (currentDrag.type === "tab" && currentDrag.id !== tab.id) {
        e.preventDefault();
        e.stopPropagation();
        const rect = row.getBoundingClientRect();
        const position = e.clientY - rect.top < rect.height / 2 ? "before" : "after";
        resetDragState();
        await sendMessage({
          type: "MOVE_TAB",
          mode: "relative-to-tab",
          tabId: currentDrag.id,
          targetTabId: tab.id,
          position
        });
        refreshState();
      } else if (currentDrag.type === "group" && !inGroup) {
        e.preventDefault();
        e.stopPropagation();
        const rect = row.getBoundingClientRect();
        const position = e.clientY - rect.top < rect.height / 2 ? "before" : "after";
        resetDragState();
        await sendMessage({
          type: "MOVE_GROUP",
          mode: "relative-to-tab",
          groupId: currentDrag.id,
          targetTabId: tab.id,
          position
        });
        refreshState();
      }
    });

    row.appendChild(createFaviconEl(tab.favIconUrl));

    const titleEl = document.createElement("span");
    titleEl.className = "tab-title";
    titleEl.textContent = tab.title;
    row.appendChild(titleEl);

    const actions = document.createElement("div");
    actions.className = "tab-actions";

    if (tab.audible || tab.muted) {
      const muteBtn = document.createElement("button");
      muteBtn.className = "tab-mini-btn always-show";
      muteBtn.title = tab.muted ? "取消静音" : "静音";
      muteBtn.innerHTML = tab.muted ? ICONS.muted : ICONS.volume;
      muteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        sendMessage({ type: "TOGGLE_MUTE_TAB", tabId: tab.id });
      });
      actions.appendChild(muteBtn);
    }

    if (inGroup) {
      const ungroupBtn = document.createElement("button");
      ungroupBtn.className = "tab-mini-btn";
      ungroupBtn.title = "移出分组";
      ungroupBtn.innerHTML = ICONS.ungroup;
      ungroupBtn.addEventListener("click", async (e) => {
        e.stopPropagation();
        await sendMessage({ type: "UNGROUP_TAB", tabId: tab.id });
        refreshState();
      });
      actions.appendChild(ungroupBtn);
    } else {
      const groupBtn = document.createElement("button");
      groupBtn.className = "tab-mini-btn";
      groupBtn.title = "加入分组";
      groupBtn.innerHTML = ICONS.folder;
      groupBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        groupPickerTabId = groupPickerTabId === tab.id ? null : tab.id;
        editingGroupId = null;
        render();
      });
      actions.appendChild(groupBtn);
    }

    const closeBtn = document.createElement("button");
    closeBtn.className = "tab-mini-btn";
    closeBtn.title = "关闭标签页";
    closeBtn.innerHTML = ICONS.close;
    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      sendMessage({ type: "CLOSE_TAB", tabId: tab.id });
    });
    actions.appendChild(closeBtn);

    row.appendChild(actions);

    row.addEventListener("click", () => {
      if (!tab.active) {
        sendMessage({ type: "SWITCH_TAB", tabId: tab.id });
      }
    });
    row.addEventListener("auxclick", (e) => {
      if (e.button === 1) {
        e.preventDefault();
        sendMessage({ type: "CLOSE_TAB", tabId: tab.id });
      }
    });

    container.appendChild(row);

    // Inline group picker for ungrouped tab
    if (!inGroup && groupPickerTabId === tab.id) {
      const picker = document.createElement("div");
      picker.className = "group-picker";

      const existingGroups = Object.values(state.groups || {});
      for (const g of existingGroups) {
        const theme = GROUP_COLORS[g.color] || GROUP_COLORS.grey;
        const opt = document.createElement("button");
        opt.className = "picker-option";
        opt.innerHTML = `<span class="picker-group-pill"></span>`;
        const optChip = opt.firstElementChild;
        optChip.style.background = theme.bg;
        optChip.style.color = theme.text;
        optChip.style.border = `1px solid ${theme.border}`;
        optChip.textContent = g.title || "未命名分组";
        opt.addEventListener("click", async (e) => {
          e.stopPropagation();
          groupPickerTabId = null;
          await sendMessage({ type: "ADD_TAB_TO_GROUP", tabId: tab.id, groupId: g.id });
          refreshState();
        });
        picker.appendChild(opt);
      }

      const createOpt = document.createElement("button");
      createOpt.className = "picker-option";
      createOpt.innerHTML = `<span style="display:inline-flex;width:12px;height:12px;">${ICONS.plus}</span><span>新建分组并加入</span>`;
      createOpt.addEventListener("click", async (e) => {
        e.stopPropagation();
        groupPickerTabId = null;
        const res = await sendMessage({ type: "CREATE_GROUP", tabId: tab.id, title: "" });
        if (res?.ok && typeof res.groupId === "number") {
          editingGroupId = res.groupId;
        }
        await refreshState();
      });
      picker.appendChild(createOpt);

      container.appendChild(picker);
    }

    return container;
  }

  function buildGroupBlock(group, groupTabs) {
    const theme = GROUP_COLORS[group.color] || GROUP_COLORS.grey;
    const block = document.createElement("div");
    block.className = "group-block";
    block.style.background = theme.bg;
    block.style.borderColor = theme.border;

    const header = document.createElement("div");
    header.className = "group-header";
    header.draggable = editingGroupId !== group.id;

    header.addEventListener("dragstart", (e) => {
      if (editingGroupId === group.id || e.target.closest("button, input")) {
        e.preventDefault();
        return;
      }
      dragState = { type: "group", id: group.id };
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", `group:${group.id}`);
      block.classList.add("dragging");
    });

    header.addEventListener("dragend", () => {
      resetDragState();
    });

    // Dropping a tab onto group header (before / into / after)
    header.addEventListener("dragover", (e) => {
      if (!dragState) return;
      if (dragState.type === "tab") {
        e.preventDefault();
        e.stopPropagation();
        e.dataTransfer.dropEffect = "move";
        clearDropIndicators();
        const rect = header.getBoundingClientRect();
        const ratio = (e.clientY - rect.top) / rect.height;
        if (ratio < 0.25) {
          block.classList.add("drop-before");
        } else if (group.collapsed && ratio > 0.75) {
          block.classList.add("drop-after");
        } else {
          header.classList.add("drop-into");
        }
      }
    });

    header.addEventListener("drop", async (e) => {
      if (!dragState || dragState.type !== "tab") return;
      e.preventDefault();
      e.stopPropagation();
      const currentDrag = { ...dragState };
      const rect = header.getBoundingClientRect();
      const ratio = (e.clientY - rect.top) / rect.height;
      resetDragState();

      if (ratio < 0.25) {
        await sendMessage({
          type: "MOVE_TAB",
          mode: "relative-to-group",
          tabId: currentDrag.id,
          targetGroupId: group.id,
          position: "before"
        });
      } else if (group.collapsed && ratio > 0.75) {
        await sendMessage({
          type: "MOVE_TAB",
          mode: "relative-to-group",
          tabId: currentDrag.id,
          targetGroupId: group.id,
          position: "after"
        });
      } else {
        await sendMessage({
          type: "MOVE_TAB",
          mode: "into-group",
          tabId: currentDrag.id,
          targetGroupId: group.id
        });
      }
      refreshState();
    });

    // Dropping a dragged group before/after this group block
    block.addEventListener("dragover", (e) => {
      if (!dragState || dragState.type !== "group" || dragState.id === group.id) return;
      e.preventDefault();
      e.stopPropagation();
      e.dataTransfer.dropEffect = "move";
      clearDropIndicators();
      const rect = block.getBoundingClientRect();
      const pos = e.clientY - rect.top < rect.height / 2 ? "before" : "after";
      block.classList.add(pos === "before" ? "drop-before" : "drop-after");
    });

    block.addEventListener("drop", async (e) => {
      if (!dragState || dragState.type !== "group" || dragState.id === group.id) return;
      e.preventDefault();
      e.stopPropagation();
      const currentDrag = { ...dragState };
      const rect = block.getBoundingClientRect();
      const position = e.clientY - rect.top < rect.height / 2 ? "before" : "after";
      resetDragState();
      await sendMessage({
        type: "MOVE_GROUP",
        mode: "relative-to-group",
        groupId: currentDrag.id,
        targetGroupId: group.id,
        position
      });
      refreshState();
    });

    const chevron = document.createElement("span");
    chevron.className = "group-chevron" + (group.collapsed ? "" : " expanded");
    chevron.style.color = theme.text;
    chevron.innerHTML = ICONS.chevron;
    header.appendChild(chevron);

    const titleWrap = document.createElement("div");
    titleWrap.className = "group-title-wrap";

    const titleChip = document.createElement("span");
    titleChip.className = "group-chip";
    titleChip.style.color = theme.text;
    titleChip.textContent = group.title || "未命名分组";
    titleWrap.appendChild(titleChip);
    header.appendChild(titleWrap);

    const countEl = document.createElement("span");
    countEl.className = "group-count";
    countEl.textContent = String(groupTabs.length);
    header.appendChild(countEl);

    const actions = document.createElement("div");
    actions.className = "group-actions";

    const addTabBtn = document.createElement("button");
    addTabBtn.className = "tab-mini-btn";
    addTabBtn.title = "在此分组中新建标签";
    addTabBtn.innerHTML = ICONS.plus;
    addTabBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      sendMessage({ type: "NEW_TAB", groupId: group.id });
    });
    actions.appendChild(addTabBtn);

    const editBtn = document.createElement("button");
    editBtn.className = "tab-mini-btn";
    editBtn.title = "编辑分组名称与颜色";
    editBtn.innerHTML = ICONS.edit;
    editBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      groupPickerTabId = null;
      editingGroupId = editingGroupId === group.id ? null : group.id;
      render();
    });
    actions.appendChild(editBtn);

    const ungroupAllBtn = document.createElement("button");
    ungroupAllBtn.className = "tab-mini-btn";
    ungroupAllBtn.title = "解散分组（保留标签）";
    ungroupAllBtn.innerHTML = ICONS.ungroup;
    ungroupAllBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      if (editingGroupId === group.id) editingGroupId = null;
      await sendMessage({ type: "UNGROUP_ALL_IN_GROUP", groupId: group.id });
      showToast("已解散分组");
      refreshState();
    });
    actions.appendChild(ungroupAllBtn);

    header.appendChild(actions);

    header.addEventListener("click", async () => {
      await sendMessage({ type: "TOGGLE_GROUP_COLLAPSE", groupId: group.id });
      refreshState();
    });

    block.appendChild(header);

    // Inline editor for group title & color
    if (editingGroupId === group.id) {
      const editor = document.createElement("div");
      editor.className = "group-editor";

      const input = document.createElement("input");
      input.type = "text";
      input.className = "group-editor-input";
      input.placeholder = "输入分组名称，按 Enter 保存";
      input.value = group.title || "";

      input.addEventListener("focus", () => {
        isInputFocused = true;
      });
      input.addEventListener("blur", () => {
        isInputFocused = false;
      });
      input.addEventListener("keydown", async (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          const newTitle = input.value.trim();
          editingGroupId = null;
          await sendMessage({ type: "UPDATE_GROUP", groupId: group.id, title: newTitle });
          refreshState();
        } else if (e.key === "Escape") {
          e.preventDefault();
          editingGroupId = null;
          render();
        }
      });

      const palette = document.createElement("div");
      palette.className = "color-palette";
      for (const colorKey of COLOR_KEYS) {
        const swatch = document.createElement("button");
        swatch.className = "color-swatch" + (group.color === colorKey ? " selected" : "");
        swatch.style.background = GROUP_COLORS[colorKey].dot;
        swatch.title = colorKey;
        swatch.addEventListener("mousedown", (e) => e.preventDefault());
        swatch.addEventListener("click", async (e) => {
          e.stopPropagation();
          await sendMessage({
            type: "UPDATE_GROUP",
            groupId: group.id,
            title: input.value.trim(),
            color: colorKey
          });
          refreshState();
        });
        palette.appendChild(swatch);
      }

      editor.appendChild(input);
      editor.appendChild(palette);
      block.appendChild(editor);

      requestAnimationFrame(() => {
        input.focus();
        input.select();
      });
    }

    const children = document.createElement("div");
    children.className = "group-children" + (group.collapsed ? " collapsed" : "");
    children.style.borderLeftColor = theme.border;

    for (const tab of groupTabs) {
      children.appendChild(buildTabRow(tab, true));
    }

    block.appendChild(children);
    return block;
  }

  function normalizeUrlForMatch(url) {
    if (!url) return "";
    let s = url.trim();
    if (s.endsWith("/") && s.length > 9) {
      s = s.slice(0, -1);
    }
    return s;
  }

  function buildSyncedTabRow(tab, boundLocalTab) {
    const isOpenedHere = Boolean(boundLocalTab);
    const isActiveHere = Boolean(boundLocalTab?.active);
    const row = document.createElement("div");
    row.className = "tab-item" + (isActiveHere ? " active" : isOpenedHere ? "" : " synced-remote");
    row.title = isOpenedHere
      ? `已在当前窗口打开 · 点击切换\n${boundLocalTab.title || tab.title}\n${boundLocalTab.url || tab.url}`
      : `点击在当前窗口打开（⌘+点击 新建标签）\n${tab.title}\n${tab.url}`;

    row.appendChild(createFaviconEl(boundLocalTab?.favIconUrl || tab.favIconUrl));

    const titleEl = document.createElement("span");
    titleEl.className = "tab-title";
    titleEl.textContent = boundLocalTab?.title || tab.title;
    row.appendChild(titleEl);

    if (isOpenedHere && !isActiveHere) {
      const openDot = document.createElement("span");
      openDot.className = "synced-open-dot";
      openDot.title = "已在当前窗口后台打开";
      row.appendChild(openDot);
    }

    const actions = document.createElement("div");
    actions.className = "tab-actions";

    if (isOpenedHere) {
      const closeLocalBtn = document.createElement("button");
      closeLocalBtn.className = "tab-mini-btn";
      closeLocalBtn.title = "关闭当前窗口的此标签（不影响原窗口）";
      closeLocalBtn.innerHTML = ICONS.close;
      closeLocalBtn.addEventListener("click", async (e) => {
        e.stopPropagation();
        await sendMessage({ type: "CLOSE_TAB", tabId: boundLocalTab.id });
        refreshState();
      });
      actions.appendChild(closeLocalBtn);
    } else {
      const pullBtn = document.createElement("button");
      pullBtn.className = "tab-mini-btn";
      pullBtn.title = "把此标签移到当前窗口";
      pullBtn.innerHTML = ICONS.pull;
      pullBtn.addEventListener("click", async (e) => {
        e.stopPropagation();
        await sendMessage({ type: "PULL_TAB_TO_CURRENT_WINDOW", tabId: tab.id });
        showToast("已移到当前窗口");
        refreshState();
      });
      actions.appendChild(pullBtn);
    }

    const jumpBtn = document.createElement("button");
    jumpBtn.className = "tab-mini-btn";
    jumpBtn.title = "跳转到原窗口该标签";
    jumpBtn.innerHTML = ICONS.external;
    jumpBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      sendMessage({ type: "FOCUS_REMOTE_TAB", tabId: tab.id, windowId: tab.windowId });
    });
    actions.appendChild(jumpBtn);

    row.appendChild(actions);

    row.addEventListener("click", async (e) => {
      if (!tab.url) return;
      const forceNewTab = Boolean(e.metaKey || e.ctrlKey || e.shiftKey);
      if (isOpenedHere && !forceNewTab) {
        sendMessage({ type: "SWITCH_TAB", tabId: boundLocalTab.id });
        return;
      }
      await sendMessage({
        type: "OPEN_URL_IN_CURRENT_WINDOW",
        url: tab.url,
        remoteTabId: tab.id,
        remoteGroupId: tab.groupId,
        forceNewTab
      });
      refreshState();
    });

    row.addEventListener("auxclick", async (e) => {
      if (e.button === 1 && tab.url) {
        e.preventDefault();
        if (isOpenedHere) {
          await sendMessage({ type: "CLOSE_TAB", tabId: boundLocalTab.id });
        } else {
          await sendMessage({
            type: "OPEN_URL_IN_CURRENT_WINDOW",
            url: tab.url,
            remoteTabId: tab.id,
            remoteGroupId: tab.groupId,
            forceNewTab: true
          });
        }
        refreshState();
      }
    });

    return row;
  }

  function buildSyncedGroupBlock(group, localTabByRemoteTabId) {
    const theme = GROUP_COLORS[group.color] || GROUP_COLORS.grey;
    const groupTabs = group.tabs || [];
    const hasActiveHere = groupTabs.some((t) => localTabByRemoteTabId.get(t.id)?.active);
    const isCollapsed = syncedCollapsedMap.has(group.id)
      ? Boolean(syncedCollapsedMap.get(group.id))
      : hasActiveHere
        ? false
        : Boolean(group.collapsed);

    const block = document.createElement("div");
    block.className = "group-block";
    block.style.background = theme.bg;
    block.style.borderColor = theme.border;

    const header = document.createElement("div");
    header.className = "group-header";

    const chevron = document.createElement("span");
    chevron.className = "group-chevron" + (isCollapsed ? "" : " expanded");
    chevron.style.color = theme.text;
    chevron.innerHTML = ICONS.chevron;
    header.appendChild(chevron);

    const titleWrap = document.createElement("div");
    titleWrap.className = "group-title-wrap";

    const titleChip = document.createElement("span");
    titleChip.className = "group-chip";
    titleChip.style.color = theme.text;
    titleChip.textContent = group.title || "未命名分组";
    titleWrap.appendChild(titleChip);
    header.appendChild(titleWrap);

    const countEl = document.createElement("span");
    countEl.className = "group-count";
    countEl.textContent = String(groupTabs.length);
    header.appendChild(countEl);

    const actions = document.createElement("div");
    actions.className = "group-actions";

    const editBtn = document.createElement("button");
    editBtn.className = "tab-mini-btn";
    editBtn.title = "编辑分组名称与颜色（同步到所有窗口）";
    editBtn.innerHTML = ICONS.edit;
    editBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      groupPickerTabId = null;
      editingGroupId = editingGroupId === group.id ? null : group.id;
      render();
    });
    actions.appendChild(editBtn);

    if (groupTabs.length > 0) {
      const jumpWinBtn = document.createElement("button");
      jumpWinBtn.className = "tab-mini-btn";
      jumpWinBtn.title = "跳转到原窗口该分组";
      jumpWinBtn.innerHTML = ICONS.external;
      jumpWinBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        sendMessage({
          type: "FOCUS_REMOTE_TAB",
          tabId: groupTabs[0].id,
          windowId: group.windowId
        });
      });
      actions.appendChild(jumpWinBtn);
    }

    header.appendChild(actions);

    header.addEventListener("click", () => {
      syncedCollapsedMap.set(group.id, !isCollapsed);
      render();
    });

    block.appendChild(header);

    // Inline editor (live syncs rename & recolor to the real Chrome Tab Group across all windows)
    if (editingGroupId === group.id) {
      const editor = document.createElement("div");
      editor.className = "group-editor";

      const input = document.createElement("input");
      input.type = "text";
      input.className = "group-editor-input";
      input.placeholder = "输入分组名称，按 Enter 保存";
      input.value = group.title || "";

      input.addEventListener("focus", () => {
        isInputFocused = true;
      });
      input.addEventListener("blur", () => {
        isInputFocused = false;
      });
      input.addEventListener("keydown", async (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          const newTitle = input.value.trim();
          editingGroupId = null;
          await sendMessage({ type: "UPDATE_GROUP", groupId: group.id, title: newTitle });
          refreshState();
        } else if (e.key === "Escape") {
          e.preventDefault();
          editingGroupId = null;
          render();
        }
      });

      const palette = document.createElement("div");
      palette.className = "color-palette";
      for (const colorKey of COLOR_KEYS) {
        const swatch = document.createElement("button");
        swatch.className = "color-swatch" + (group.color === colorKey ? " selected" : "");
        swatch.style.background = GROUP_COLORS[colorKey].dot;
        swatch.title = colorKey;
        swatch.addEventListener("mousedown", (e) => e.preventDefault());
        swatch.addEventListener("click", async (e) => {
          e.stopPropagation();
          await sendMessage({
            type: "UPDATE_GROUP",
            groupId: group.id,
            title: input.value.trim(),
            color: colorKey
          });
          refreshState();
        });
        palette.appendChild(swatch);
      }

      editor.appendChild(input);
      editor.appendChild(palette);
      block.appendChild(editor);

      requestAnimationFrame(() => {
        input.focus();
        input.select();
      });
    }

    const children = document.createElement("div");
    children.className = "group-children" + (isCollapsed ? " collapsed" : "");
    children.style.borderLeftColor = theme.border;

    for (const tab of groupTabs) {
      children.appendChild(buildSyncedTabRow(tab, localTabByRemoteTabId.get(tab.id) || null));
    }

    block.appendChild(children);
    return block;
  }

  function resolveThemeMode() {
    const pref = state.settings?.theme || "auto";
    if (pref === "light") return "light";
    if (pref === "dark") return "dark";
    return darkSchemeQuery.matches ? "dark" : "light";
  }

  function applyTheme() {
    const resolved = resolveThemeMode();
    GROUP_COLORS = GROUP_COLORS_SOLID;
    els.sidebar.setAttribute("data-theme", resolved);

    const pref = state.settings?.theme || "auto";
    if (pref === "light") {
      els.btnTheme.innerHTML = ICONS.sun;
      els.btnTheme.title = "当前：Chrome 白天主题（点击切换）";
    } else if (pref === "dark") {
      els.btnTheme.innerHTML = ICONS.moon;
      els.btnTheme.title = "当前：Chrome 夜晚主题（点击切换）";
    } else {
      els.btnTheme.innerHTML = ICONS.themeAuto;
      els.btnTheme.title = `当前：跟随系统（${resolved === "dark" ? "夜晚" : "白天"}，点击切换）`;
    }
  }

  function render() {
    applyTheme();
    const { tabs, groups = {}, isBookmarked, isFullscreen, settings } = state;

    els.btnPin.classList.toggle("active", Boolean(settings.pinned));
    els.btnFullscreen.classList.toggle("active", Boolean(isFullscreen));
    els.btnFullscreen.title = isFullscreen ? "退出完全全屏 (⇧⌘F)" : "切换当前窗口完全全屏 (⇧⌘F)";
    els.btnBookmark.classList.toggle("bookmarked", Boolean(isBookmarked));
    els.btnBookmark.innerHTML = isBookmarked ? ICONS.starFilled : ICONS.star;
    els.fullscreenOnlySwitch.classList.toggle("on", state.settings.strictFullscreenOnly !== false);

    if (!isInputFocused) {
      els.urlInput.value = formatDisplayUrl(window.location.href);
    }

    const pinnedTabs = tabs.filter((t) => t.pinned);
    const normalTabs = tabs.filter((t) => !t.pinned);

    // Render pinned tabs
    els.pinnedGrid.innerHTML = "";
    els.pinnedGrid.classList.toggle("has-items", pinnedTabs.length > 0);
    for (const tab of pinnedTabs) {
      const tile = document.createElement("div");
      tile.className = "pinned-tile" + (tab.active ? " active" : "");
      tile.title = tab.title;
      tile.draggable = true;
      tile.appendChild(createFaviconEl(tab.favIconUrl));

      tile.addEventListener("dragstart", (e) => {
        dragState = { type: "pinned", id: tab.id };
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", `pinned:${tab.id}`);
        tile.classList.add("dragging");
      });
      tile.addEventListener("dragend", () => resetDragState());
      tile.addEventListener("dragover", (e) => {
        if (!dragState || dragState.type !== "pinned" || dragState.id === tab.id) return;
        e.preventDefault();
        e.stopPropagation();
        e.dataTransfer.dropEffect = "move";
        clearDropIndicators();
        const rect = tile.getBoundingClientRect();
        const pos = e.clientX - rect.left < rect.width / 2 ? "before" : "after";
        tile.classList.add(pos === "before" ? "drop-left" : "drop-right");
      });
      tile.addEventListener("drop", async (e) => {
        if (!dragState || dragState.type !== "pinned" || dragState.id === tab.id) return;
        e.preventDefault();
        e.stopPropagation();
        const currentDrag = { ...dragState };
        const rect = tile.getBoundingClientRect();
        const position = e.clientX - rect.left < rect.width / 2 ? "before" : "after";
        resetDragState();
        await sendMessage({
          type: "MOVE_TAB",
          mode: "relative-to-tab",
          tabId: currentDrag.id,
          targetTabId: tab.id,
          position
        });
        refreshState();
      });

      tile.addEventListener("click", () => {
        sendMessage({ type: "SWITCH_TAB", tabId: tab.id });
      });
      tile.addEventListener("auxclick", (e) => {
        if (e.button === 1) {
          e.preventDefault();
          sendMessage({ type: "CLOSE_TAB", tabId: tab.id });
        }
      });
      els.pinnedGrid.appendChild(tile);
    }

    // Match ungrouped local tabs that belong to synced groups so they merge cleanly
    // inside their synced group capsule instead of popping out as extra loose tabs on top
    const syncedGroups = Array.isArray(state.syncedGroups) ? state.syncedGroups : [];
    const syncedOrigins = state.syncedOrigins || {};
    const localTabByRemoteTabId = new Map();
    const absorbedLocalTabIds = new Set();

    if (syncedGroups.length > 0) {
      const looseLocalTabs = normalTabs.filter((t) => t.groupId === undefined || t.groupId === -1);
      const allSyncedTabs = [];
      for (const sg of syncedGroups) {
        for (const st of sg.tabs || []) {
          allSyncedTabs.push(st);
        }
      }

      // Pass 1: Explicit origin link (survives redirects / in-tab navigation!)
      for (const st of allSyncedTabs) {
        const match = looseLocalTabs.find(
          (lt) => !absorbedLocalTabIds.has(lt.id) && syncedOrigins[String(lt.id)]?.remoteTabId === st.id
        );
        if (match) {
          localTabByRemoteTabId.set(st.id, match);
          absorbedLocalTabIds.add(match.id);
        }
      }

      // Pass 2: Normalized URL match fallback
      for (const st of allSyncedTabs) {
        if (localTabByRemoteTabId.has(st.id)) continue;
        const stNorm = normalizeUrlForMatch(st.url);
        if (!stNorm) continue;
        const match = looseLocalTabs.find(
          (lt) => !absorbedLocalTabIds.has(lt.id) && normalizeUrlForMatch(lt.url) === stNorm
        );
        if (match) {
          localTabByRemoteTabId.set(st.id, match);
          absorbedLocalTabIds.add(match.id);
        }
      }
    }

    // Render groups & ungrouped tabs preserving Chrome's natural tab order
    els.tabsList.innerHTML = "";
    let i = 0;
    while (i < normalTabs.length) {
      const current = normalTabs[i];
      if (current.groupId !== undefined && current.groupId !== -1 && groups[current.groupId]) {
        const gid = current.groupId;
        const groupedTabs = [];
        while (i < normalTabs.length && normalTabs[i].groupId === gid) {
          groupedTabs.push(normalTabs[i]);
          i += 1;
        }
        els.tabsList.appendChild(buildGroupBlock(groups[gid], groupedTabs));
      } else {
        if (!absorbedLocalTabIds.has(current.id)) {
          els.tabsList.appendChild(buildTabRow(current, false));
        }
        i += 1;
      }
    }

    // Render cross-window synced tab groups from other open Chrome windows
    if (syncedGroups.length > 0) {
      const sectionLabel = document.createElement("div");
      sectionLabel.className = "synced-section-label";
      sectionLabel.textContent = `同步分组 · ${syncedGroups.length}`;
      els.tabsList.appendChild(sectionLabel);

      for (const sg of syncedGroups) {
        els.tabsList.appendChild(buildSyncedGroupBlock(sg, localTabByRemoteTabId));
      }
    }

    const groupCount = Object.keys(groups).length;
    const syncedCount = syncedGroups.length;
    const parts = [`${tabs.length} 个标签`];
    if (groupCount > 0) parts.push(`${groupCount} 个分组`);
    if (syncedCount > 0) parts.push(`${syncedCount} 个同步分组`);
    els.tabCount.textContent = parts.join(" · ");
    updateTriggerState();
  }

  async function refreshState() {
    const res = await sendMessage({ type: "GET_STATE" });
    if (res?.ok && res.data) {
      state = res.data;
      const hasEditingGroup =
        state.groups?.[editingGroupId] ||
        (Array.isArray(state.syncedGroups) && state.syncedGroups.some((g) => g.id === editingGroupId));
      if (editingGroupId !== null && !hasEditingGroup) {
        editingGroupId = null;
      }
      render();
      if (state.settings.pinned && isTriggerAllowed()) {
        openSidebar(false);
      }
    }
  }

  function openSidebar(shouldRefresh = true) {
    clearTimeout(closeTimer);
    if (!isOpen) {
      isOpen = true;
      els.sidebar.classList.add("open");
    }
    if (shouldRefresh) {
      refreshState();
    }
  }

  function closeSidebar(force = false) {
    clearTimeout(openTimer);
    if (!force && (state.settings.pinned || isInteracting())) return;
    isOpen = false;
    editingGroupId = null;
    groupPickerTabId = null;
    els.sidebar.classList.remove("open");
    hideSuggestions();
  }

  function scheduleOpen(delay = 20) {
    if (!isTriggerAllowed()) return;
    clearTimeout(closeTimer);
    clearTimeout(openTimer);
    openTimer = setTimeout(() => openSidebar(true), delay);
  }

  function scheduleClose(delay = 240) {
    if (state.settings.pinned || isInteracting()) return;
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => closeSidebar(false), delay);
  }

  // Suggestions
  function hideSuggestions() {
    suggestions = [];
    selectedSuggestionIdx = -1;
    els.suggestions.classList.remove("visible");
    els.suggestions.innerHTML = "";
  }

  function renderSuggestions() {
    if (!suggestions.length) {
      els.suggestions.classList.remove("visible");
      els.suggestions.innerHTML = "";
      return;
    }
    els.suggestions.innerHTML = "";
    suggestions.forEach((item, idx) => {
      const div = document.createElement("div");
      div.className = "suggest-item" + (idx === selectedSuggestionIdx ? " selected" : "");

      const titleRow = document.createElement("div");
      titleRow.className = "suggest-title";

      const badge = document.createElement("span");
      badge.className = "suggest-badge";
      badge.textContent = item.source === "tab" ? "标签" : item.source === "bookmark" ? "书签" : "历史";
      titleRow.appendChild(badge);

      const textSpan = document.createElement("span");
      textSpan.textContent = item.title;
      titleRow.appendChild(textSpan);

      const urlRow = document.createElement("div");
      urlRow.className = "suggest-url";
      urlRow.textContent = item.url;

      div.appendChild(titleRow);
      div.appendChild(urlRow);

      div.addEventListener("mousedown", (e) => {
        e.preventDefault();
        if (item.source === "tab" && typeof item.tabId === "number") {
          sendMessage({ type: "SWITCH_TAB", tabId: item.tabId });
        } else {
          sendMessage({ type: "NAVIGATE", input: item.url, newTab: e.metaKey || e.ctrlKey });
        }
        els.urlInput.blur();
        closeSidebar(false);
      });

      els.suggestions.appendChild(div);
    });
    els.suggestions.classList.add("visible");
  }

  async function updateSuggestions(query) {
    const q = (query || "").trim().toLowerCase();
    if (!q) {
      hideSuggestions();
      return;
    }

    const matchedTabs = state.tabs
      .filter((t) => (t.title || "").toLowerCase().includes(q) || (t.url || "").toLowerCase().includes(q))
      .slice(0, 3)
      .map((t) => ({
        title: t.title,
        url: t.url,
        source: "tab",
        tabId: t.id
      }));

    const res = await sendMessage({ type: "SEARCH_SUGGESTIONS", query: q });
    const remoteItems = res?.ok && Array.isArray(res.items) ? res.items : [];

    const seen = new Set(matchedTabs.map((t) => t.url));
    const merged = [...matchedTabs];
    for (const item of remoteItems) {
      if (!seen.has(item.url)) {
        seen.add(item.url);
        merged.push(item);
      }
      if (merged.length >= 8) break;
    }

    suggestions = merged;
    selectedSuggestionIdx = -1;
    renderSuggestions();
  }

  // Instant, zero-delay edge hover triggers (immune to 120Hz mousemove timer resets)
  els.triggerZone.addEventListener("mouseenter", () => {
    if (!isOpen && isTriggerAllowed()) openSidebar(true);
  });
  els.triggerZone.addEventListener("pointerenter", () => {
    if (!isOpen && isTriggerAllowed()) openSidebar(true);
  });

  window.addEventListener(
    "mousemove",
    (e) => {
      if (!isOpen && e.clientX <= 14 && isTriggerAllowed()) {
        openSidebar(true);
      }
    },
    { passive: true }
  );

  document.documentElement.addEventListener("mouseleave", (e) => {
    if (!isOpen && e.clientX <= 10 && e.clientY >= 0 && e.clientY <= window.innerHeight && isTriggerAllowed()) {
      openSidebar(true);
    }
  });

  els.sidebar.addEventListener("mouseenter", () => {
    isPointerOverSidebar = true;
    clearTimeout(closeTimer);
  });
  els.sidebar.addEventListener("mouseleave", (e) => {
    isPointerOverSidebar = false;
    // Keep open if cursor just grazed the left screen edge margin
    if (e.clientX <= 14 && e.clientY >= 8 && e.clientY <= window.innerHeight - 8) return;
    closeSidebar(false);
  });

  // Dropping onto empty space at bottom of tabsList moves item to end (ungrouped)
  els.tabsList.addEventListener("dragover", (e) => {
    if (!dragState || (dragState.type !== "tab" && dragState.type !== "group")) return;
    if (e.target !== els.tabsList) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    clearDropIndicators();
    els.tabsList.classList.add("drop-after");
  });

  els.tabsList.addEventListener("drop", async (e) => {
    if (!dragState || (dragState.type !== "tab" && dragState.type !== "group")) return;
    if (e.target !== els.tabsList) return;
    e.preventDefault();
    const currentDrag = { ...dragState };
    resetDragState();
    if (currentDrag.type === "tab") {
      await sendMessage({ type: "MOVE_TAB", mode: "to-end", tabId: currentDrag.id });
    } else if (currentDrag.type === "group") {
      await sendMessage({ type: "MOVE_GROUP", mode: "to-end", groupId: currentDrag.id });
    }
    refreshState();
  });

  document.addEventListener(
    "mousedown",
    (e) => {
      if (isOpen && !state.settings.pinned && e.target !== host) {
        closeSidebar(true);
      }
    },
    true
  );

  // Topbar actions
  els.btnBack.addEventListener("click", () => sendMessage({ type: "GO_BACK" }));
  els.btnForward.addEventListener("click", () => sendMessage({ type: "GO_FORWARD" }));
  els.btnReload.addEventListener("click", (e) => sendMessage({ type: "RELOAD", bypassCache: e.shiftKey }));

  let copyBtnResetTimer = null;

  function copyViaExecCommand(text) {
    const mountRoot = document.fullscreenElement || document.body || document.documentElement;
    if (!mountRoot) return false;

    const prevActive = document.activeElement;
    const sel = window.getSelection();
    const savedRanges = [];
    if (sel && sel.rangeCount > 0) {
      for (let i = 0; i < sel.rangeCount; i++) {
        savedRanges.push(sel.getRangeAt(i).cloneRange());
      }
    }

    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText =
      "position:fixed;top:0;left:0;width:2px;height:2px;padding:0;border:0;outline:0;opacity:0;pointer-events:none;";
    mountRoot.appendChild(ta);

    const onCopy = (ev) => {
      if (ev.clipboardData) {
        ev.clipboardData.setData("text/plain", text);
        ev.preventDefault();
        ev.stopImmediatePropagation();
      }
    };
    document.addEventListener("copy", onCopy, true);

    let ok = false;
    try {
      ta.focus({ preventScroll: true });
      ta.select();
      ta.setSelectionRange(0, text.length);
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    } finally {
      document.removeEventListener("copy", onCopy, true);
      ta.remove();
      if (sel) {
        sel.removeAllRanges();
        savedRanges.forEach((r) => {
          try {
            sel.addRange(r);
          } catch {
            // Ignore detached range
          }
        });
      }
      if (prevActive && typeof prevActive.focus === "function" && prevActive !== document.body) {
        try {
          prevActive.focus({ preventScroll: true });
        } catch {
          // Ignore
        }
      }
    }
    return ok;
  }

  async function copyTextToClipboard(text) {
    if (!text) return false;
    // 1. Try modern Async Clipboard API when available
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        if (!document.hasFocus()) {
          window.focus();
        }
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall through to execCommand fallback
      }
    }
    // 2. Fallback: synchronous execCommand("copy") with capture-phase clipboardData override
    //    Works on http://, strict Permissions-Policy pages, and unfocused/iframe contexts
    return copyViaExecCommand(text);
  }

  els.btnCopyUrl.addEventListener("mousedown", (e) => {
    if (isInputFocused) {
      e.preventDefault();
    }
  });
  els.btnCopyUrl.addEventListener("click", async (e) => {
    e.stopPropagation();
    const activeTab = state.tabs.find((t) => t.id === state.activeTabId || t.active);
    const urlToCopy = window.location.href || activeTab?.url || "";
    const ok = await copyTextToClipboard(urlToCopy);
    if (ok) {
      els.btnCopyUrl.classList.add("copied");
      showToast("已复制当前网址");
      clearTimeout(copyBtnResetTimer);
      copyBtnResetTimer = setTimeout(() => {
        els.btnCopyUrl.classList.remove("copied");
      }, 1200);
    } else {
      showToast("复制失败");
    }
  });

  els.btnTheme.addEventListener("click", async () => {
    const order = ["auto", "light", "dark"];
    const cur = state.settings.theme || "auto";
    const next = order[(order.indexOf(cur) + 1) % order.length];
    state.settings.theme = next;
    render();
    await sendMessage({ type: "UPDATE_SETTINGS", patch: { theme: next } });
    const names = { auto: "主题：跟随系统", light: "主题：Chrome 白天", dark: "主题：Chrome 夜晚" };
    showToast(names[next]);
  });

  els.btnBookmark.addEventListener("click", async () => {
    const res = await sendMessage({ type: "TOGGLE_BOOKMARK" });
    if (res?.ok) {
      state.isBookmarked = Boolean(res.isBookmarked);
      render();
      showToast(state.isBookmarked ? "已添加到书签" : "已移除书签");
    }
  });

  els.btnFullscreen.addEventListener("click", async () => {
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        // Ignore
      }
    }
    const res = await sendMessage({ type: "TOGGLE_FULLSCREEN" });
    if (res?.ok) {
      state.isFullscreen = Boolean(res.isFullscreen);
      render();
      setTimeout(() => refreshState(), 400);
    }
  });

  els.btnPin.addEventListener("click", async () => {
    const nextPinned = !state.settings.pinned;
    state.settings.pinned = nextPinned;
    render();
    await sendMessage({ type: "UPDATE_SETTINGS", patch: { pinned: nextPinned } });
    showToast(nextPinned ? "已固定侧边栏" : "已恢复自动隐藏");
  });

  els.btnNewTab.addEventListener("click", () => {
    sendMessage({ type: "NEW_TAB" });
  });

  els.btnNewGroup.addEventListener("click", async () => {
    groupPickerTabId = null;
    const res = await sendMessage({ type: "CREATE_GROUP", title: "" });
    if (res?.ok && typeof res.groupId === "number") {
      editingGroupId = res.groupId;
      await refreshState();
    } else {
      showToast("创建分组失败");
    }
  });

  els.btnAutoGroup.addEventListener("click", async () => {
    const res = await sendMessage({ type: "AUTO_GROUP_BY_DOMAIN" });
    if (res?.ok) {
      if (res.groupedCount > 0) {
        showToast(`已自动整理 ${res.groupedCount} 个标签`);
      } else {
        showToast("暂无相同域名的多个未分组标签");
      }
      refreshState();
    }
  });

  els.fullscreenOnlyToggle.addEventListener("click", async (e) => {
    e.preventDefault();
    const nextVal = !(state.settings.strictFullscreenOnly !== false);
    state.settings.strictFullscreenOnly = nextVal;
    render();
    await sendMessage({ type: "UPDATE_SETTINGS", patch: { strictFullscreenOnly: nextVal } });
    showToast(nextVal ? "已设为仅完全全屏生效" : "所有窗口模式均可呼出");
  });

  // URL Input interactions
  els.urlInput.addEventListener("focus", () => {
    isInputFocused = true;
    els.urlBox.classList.add("focused");
    els.urlInput.value = window.location.href;
    els.urlInput.select();
  });

  els.urlInput.addEventListener("blur", () => {
    isInputFocused = false;
    els.urlBox.classList.remove("focused");
    els.urlInput.value = formatDisplayUrl(window.location.href);
    setTimeout(() => {
      if (!isInputFocused) {
        hideSuggestions();
        if (!isPointerOverSidebar && !state.settings.pinned && !isInteracting()) {
          closeSidebar(false);
        }
      }
    }, 100);
  });

  els.urlInput.addEventListener("input", () => {
    clearTimeout(suggestTimer);
    const val = els.urlInput.value;
    suggestTimer = setTimeout(() => updateSuggestions(val), 100);
  });

  els.urlInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" && suggestions.length) {
      e.preventDefault();
      selectedSuggestionIdx = (selectedSuggestionIdx + 1) % suggestions.length;
      renderSuggestions();
      return;
    }
    if (e.key === "ArrowUp" && suggestions.length) {
      e.preventDefault();
      selectedSuggestionIdx = (selectedSuggestionIdx - 1 + suggestions.length) % suggestions.length;
      renderSuggestions();
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      const openInNewTab = e.metaKey || e.ctrlKey || e.shiftKey;
      if (selectedSuggestionIdx >= 0 && suggestions[selectedSuggestionIdx]) {
        const chosen = suggestions[selectedSuggestionIdx];
        if (chosen.source === "tab" && typeof chosen.tabId === "number" && !openInNewTab) {
          sendMessage({ type: "SWITCH_TAB", tabId: chosen.tabId });
        } else {
          sendMessage({ type: "NAVIGATE", input: chosen.url, newTab: openInNewTab });
        }
      } else {
        const val = els.urlInput.value.trim();
        if (val) {
          sendMessage({ type: "NAVIGATE", input: val, newTab: openInNewTab });
        }
      }
      els.urlInput.blur();
      closeSidebar(false);
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      els.urlInput.blur();
      closeSidebar(true);
    }
  });

  window.addEventListener(
    "keydown",
    (e) => {
      // Built-in Shift + Command + F (macOS) window fullscreen toggle
      if (e.metaKey && e.shiftKey && !e.altKey && !e.ctrlKey && e.code === "KeyF") {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
        sendMessage({ type: "TOGGLE_FULLSCREEN" }).then((res) => {
          if (res?.ok) {
            state.isFullscreen = Boolean(res.isFullscreen);
            render();
            setTimeout(() => refreshState(), 400);
          }
        });
        return;
      }

      if (e.key === "Escape" && isOpen && !isInputFocused) {
        if (editingGroupId !== null || groupPickerTabId !== null) {
          editingGroupId = null;
          groupPickerTabId = null;
          render();
        } else {
          closeSidebar(true);
        }
      }
    },
    true
  );

  document.addEventListener("fullscreenchange", () => {
    updateTriggerState();
  });

  // Refresh exact Chrome win.height / tab.height when Chrome hides/shows its top toolbar or resizes
  let resizeSyncTimer = null;
  window.addEventListener(
    "resize",
    () => {
      clearTimeout(resizeSyncTimer);
      resizeSyncTimer = setTimeout(() => {
        refreshState();
      }, 120);
    },
    { passive: true }
  );

  chrome.runtime.onMessage.addListener((message) => {
    if (!message || !message.type) return;
    if (message.type === "STATE_CHANGED") {
      if (isOpen || state.settings.strictFullscreenOnly !== false || state.settings.pinned) {
        refreshState();
      }
    } else if (message.type === "SETTINGS_CHANGED" && message.settings) {
      state.settings = message.settings;
      render();
      if (state.settings.pinned && isTriggerAllowed()) {
        openSidebar(true);
      } else if (!state.settings.pinned && isOpen && !isInteracting()) {
        closeSidebar(false);
      }
    } else if (message.type === "TOGGLE_SIDEBAR") {
      if (isOpen) {
        closeSidebar(true);
      } else {
        openSidebar(true);
      }
    } else if (message.type === "FOCUS_URL_BAR") {
      openSidebar(true);
      setTimeout(() => {
        els.urlInput.focus();
      }, 60);
    }
  });

  darkSchemeQuery.addEventListener("change", () => {
    render();
  });

  refreshState();
})();
