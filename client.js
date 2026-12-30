/* Generated from theme.css, src/workbench.template.js and src/workbench.css by build.mjs — do not edit by hand. */
window.__ModuleLoader__.load({
  id: 'dsh-macos27-theme',
  factory(require) {
    var STYLE_ID = 'dsh-macos27-theme'
    var THEME_CSS = "/* ==========================================================================\n   macOS 27 · Liquid Glass — a visual theme for DeepSeek Harness\n   --------------------------------------------------------------------------\n   Presentation only: no DOM, routing, shortcuts, data or interaction flow is\n   changed. Every rule below either re-paints an existing surface or tunes a\n   design token owned by @deepseek-ai/dsh-client-ui-theme.\n   ========================================================================== */\n\n/* --------------------------------------------------------------------------\n   1. Design tokens\n   -------------------------------------------------------------------------- */\n\nbody {\n  /* Accent. The one saturated colour in the product. */\n  --apple-accent: #0071e3;\n  --apple-accent-hover: #0077ed;\n  --apple-accent-pressed: #0066cc;\n\n  /* Materials */\n  --apple-glass: rgba(255, 255, 255, 0.46);\n  --apple-glass-strong: rgba(251, 252, 255, 0.68);\n  --apple-glass-soft: rgba(255, 255, 255, 0.34);\n  --apple-glass-border: rgba(255, 255, 255, 0.62);\n  --apple-hairline: rgba(60, 60, 67, 0.10);\n  --apple-edge: inset 0 0 0 0.5px rgba(255, 255, 255, 0.60);\n  --apple-shadow-sm: 0 1px 2px rgba(16, 24, 40, 0.04), 0 10px 28px rgba(16, 24, 40, 0.08);\n  --apple-shadow-md: 0 2px 6px rgba(16, 24, 40, 0.05), 0 22px 54px rgba(16, 24, 40, 0.13);\n  --apple-shadow-lg: 0 4px 12px rgba(16, 24, 40, 0.08), 0 34px 90px rgba(16, 24, 40, 0.22);\n\n  /* System blue is the accent for every key interaction. */\n  --dsw-alias-brand-primary: var(--apple-accent);\n  --dsw-alias-button-primary-fill: var(--apple-accent);\n  --dsw-alias-button-primary-hover: var(--apple-accent-hover);\n  --dsw-alias-state-business-primary: var(--apple-accent);\n  --dsw-alias-link: var(--apple-accent);\n  --dsw-alias-button-info-fill: var(--apple-accent);\n  --dsw-alias-button-info-hover: var(--apple-accent-hover);\n  --dsw-alias-brand-primary-new-colorprimary-new-color: var(--apple-accent);\n  --dsw-alias-trajectory-accent: var(--apple-accent);\n  --dsw-specific-bubble: var(--apple-accent);\n  --dsw-specific-bubble-highlight: #0b7ff2;\n  --dsw-alias-state-business-tertiary: rgba(0, 113, 227, 0.10);\n  --dsw-alias-label-deep-diving: #0964cd;\n  --dsw-alias-label-deep-diving-shimmer: #5aa8ff;\n\n  --dsw-alias-button-ghost-active-fill: rgba(0, 113, 227, 0.10);\n  --dsw-alias-button-ghost-active-border: rgba(0, 113, 227, 0.28);\n  --dsw-alias-appearance-selected-fill: rgba(0, 113, 227, 0.08);\n  --dsw-alias-appearance-selected-border: var(--apple-accent);\n  --dsw-specific-sidebar-nav-item-active: rgba(0, 113, 227, 0.10);\n  --dsw-specific-sidebar-nav-item-active-accent: rgba(0, 113, 227, 0.16);\n\n  /* Typography: SF Pro on macOS, with the original stack as fallback. */\n  --dsw-alias-label-primary: #1d1d1f;\n  --dsw-alias-label-primary-dimmed: #1d1d1f;\n  --dsw-alias-label-secondary: #62656d;\n  --dsw-alias-label-tertiary: #868a93;\n  --dsw-alias-label-caption: #a1a5ae;\n  --dsw-alias-label-primary-bluish: #0b4d9f;\n  --dsw-alias-menu-icon: #484c55;\n\n  /* Surfaces become softly translucent so the ambient background shows through. */\n  --dsw-alias-bg-layer-1: rgba(255, 255, 255, 0.78);\n  --dsw-alias-bg-layer-2: rgba(255, 255, 255, 0.70);\n  --dsw-alias-bg-layer-3: rgba(255, 255, 255, 0.86);\n  --dsw-alias-bg-overlay: rgba(255, 255, 255, 0.82);\n  --dsw-alias-bg-module-platform: rgba(118, 118, 128, 0.10);\n  --dsw-alias-card-fill: rgba(255, 255, 255, 0.55);\n  --dsw-alias-card-fill-hover: rgba(255, 255, 255, 0.82);\n  --dsw-alias-card-tile-fill: rgba(255, 255, 255, 0.55);\n  --dsw-specific-input-major: rgba(255, 255, 255, 0.84);\n  --dsw-specific-sidebar-fill: rgba(255, 255, 255, 0.40);\n  --dsw-specific-selector: rgba(118, 118, 128, 0.14);\n  --dsw-specific-tip: rgba(255, 255, 255, 0.55);\n  --dsw-alias-settings-card-fill: rgba(255, 255, 255, 0.56);\n  --dsw-alias-settings-card-stroke: rgba(60, 60, 67, 0.10);\n  --dsw-alias-interactive-bg-hover: rgba(60, 60, 67, 0.06);\n  --dsw-alias-interactive-bg-active: rgba(60, 60, 67, 0.10);\n  --dsw-alias-interactive-bg-hover-solid: rgba(235, 238, 245, 0.9);\n  --dsw-alias-button-elevated-fill: rgba(255, 255, 255, 0.72);\n  --dsw-alias-button-floating-fill: rgba(255, 255, 255, 0.82);\n  --dsw-alias-button-floating-hover: rgba(255, 255, 255, 0.96);\n  --dsw-alias-switch-thumb: #ffffff;\n\n  /* Hairlines: thin, quiet, system-like. */\n  --dsw-alias-border-l1: rgba(60, 60, 67, 0.05);\n  --dsw-alias-border-l2: rgba(60, 60, 67, 0.10);\n  --dsw-alias-border-l3: rgba(60, 60, 67, 0.13);\n  --dsw-alias-border-l4: rgba(60, 60, 67, 0.18);\n\n  /* Menus are frosted glass panes. */\n  --dsw-menu-surface-fill: rgba(250, 251, 254, 0.70);\n  --dsw-specific-menu: rgba(250, 251, 254, 0.70);\n  --dsw-alias-menu-group-header-fill: rgba(250, 251, 254, 0.84);\n  --dsw-menu-backdrop-filter: blur(44px) saturate(190%);\n\n  /* Corner radii: bigger, softer, consistent. */\n  --dsw-radius-xs: 5px;\n  --dsw-radius-sm: 9px;\n  --dsw-radius-md: 13px;\n  --dsw-radius-lg: 18px;\n  --dsw-radius-xl: 22px;\n  --dsw-radius-panel: 30px;\n}\n\nbody[data-ds-dark-theme] {\n  --apple-glass: rgba(32, 35, 45, 0.52);\n  --apple-glass-strong: rgba(27, 30, 40, 0.68);\n  --apple-glass-soft: rgba(32, 35, 45, 0.36);\n  --apple-glass-border: rgba(255, 255, 255, 0.10);\n  --apple-hairline: rgba(255, 255, 255, 0.10);\n  --apple-edge: inset 0 0 0 0.5px rgba(255, 255, 255, 0.10);\n  --apple-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.24), 0 10px 30px rgba(0, 0, 0, 0.30);\n  --apple-shadow-md: 0 2px 8px rgba(0, 0, 0, 0.28), 0 24px 60px rgba(0, 0, 0, 0.38);\n  --apple-shadow-lg: 0 4px 14px rgba(0, 0, 0, 0.32), 0 36px 96px rgba(0, 0, 0, 0.50);\n\n  --dsw-alias-brand-primary: #0a84ff;\n  --dsw-alias-button-primary-fill: var(--apple-accent);\n  --dsw-alias-button-primary-hover: var(--apple-accent-hover);\n  --dsw-alias-state-business-primary: #2997ff;\n  --dsw-alias-link: #2997ff;\n  --dsw-alias-button-info-fill: var(--apple-accent);\n  --dsw-alias-button-info-hover: var(--apple-accent-hover);\n  --dsw-alias-brand-primary-new-colorprimary-new-color: var(--apple-accent);\n  --dsw-alias-trajectory-accent: #2997ff;\n  --dsw-specific-bubble: var(--apple-accent);\n  --dsw-specific-bubble-highlight: #1a83ee;\n  --dsw-alias-state-business-tertiary: rgba(41, 151, 255, 0.14);\n  --dsw-alias-label-deep-diving: #71b8ff;\n  --dsw-alias-label-deep-diving-shimmer: #b9deff;\n\n  --dsw-alias-button-ghost-active-fill: rgba(41, 151, 255, 0.16);\n  --dsw-alias-button-ghost-active-border: rgba(41, 151, 255, 0.32);\n  --dsw-alias-appearance-selected-fill: rgba(41, 151, 255, 0.12);\n  --dsw-alias-appearance-selected-border: #2997ff;\n  --dsw-specific-sidebar-nav-item-active: rgba(41, 151, 255, 0.16);\n  --dsw-specific-sidebar-nav-item-active-accent: rgba(41, 151, 255, 0.20);\n\n  --dsw-alias-label-primary: rgba(255, 255, 255, 0.93);\n  --dsw-alias-label-primary-dimmed: rgba(255, 255, 255, 0.90);\n  --dsw-alias-label-secondary: rgba(235, 235, 245, 0.66);\n  --dsw-alias-label-tertiary: rgba(235, 235, 245, 0.44);\n  --dsw-alias-label-caption: rgba(235, 235, 245, 0.32);\n  --dsw-alias-label-primary-bluish: #c9dcff;\n  --dsw-alias-label-primary-foreground: #ffffff;\n  --dsw-alias-label-on-color: #ffffff;\n  --dsw-alias-menu-icon: rgba(255, 255, 255, 0.82);\n\n  --dsw-alias-bg-layer-1: rgba(44, 46, 56, 0.78);\n  --dsw-alias-bg-layer-2: rgba(36, 38, 48, 0.76);\n  --dsw-alias-bg-layer-3: rgba(54, 57, 68, 0.84);\n  --dsw-alias-bg-overlay: rgba(42, 44, 54, 0.88);\n  --dsw-alias-bg-module-platform: rgba(255, 255, 255, 0.08);\n  --dsw-alias-card-fill: rgba(255, 255, 255, 0.06);\n  --dsw-alias-card-fill-hover: rgba(255, 255, 255, 0.10);\n  --dsw-alias-card-tile-fill: rgba(255, 255, 255, 0.06);\n  --dsw-specific-input-major: rgba(36, 39, 49, 0.80);\n  --dsw-specific-sidebar-fill: rgba(25, 27, 36, 0.50);\n  --dsw-specific-selector: rgba(255, 255, 255, 0.12);\n  --dsw-specific-tip: rgba(255, 255, 255, 0.06);\n  --dsw-alias-settings-card-fill: rgba(255, 255, 255, 0.06);\n  --dsw-alias-settings-card-stroke: rgba(255, 255, 255, 0.12);\n  --dsw-alias-interactive-bg-hover: rgba(255, 255, 255, 0.08);\n  --dsw-alias-interactive-bg-active: rgba(255, 255, 255, 0.12);\n  --dsw-alias-interactive-bg-hover-solid: rgba(70, 73, 86, 0.9);\n  --dsw-alias-button-elevated-fill: rgba(54, 57, 68, 0.72);\n  --dsw-alias-button-floating-fill: rgba(48, 51, 62, 0.82);\n  --dsw-alias-button-floating-hover: rgba(62, 65, 78, 0.96);\n  --dsw-alias-switch-thumb: #ffffff;\n\n  --dsw-alias-border-l1: rgba(255, 255, 255, 0.06);\n  --dsw-alias-border-l2: rgba(255, 255, 255, 0.11);\n  --dsw-alias-border-l3: rgba(255, 255, 255, 0.15);\n  --dsw-alias-border-l4: rgba(255, 255, 255, 0.20);\n\n  --dsw-menu-surface-fill: rgba(38, 41, 52, 0.68);\n  --dsw-specific-menu: rgba(38, 41, 52, 0.68);\n  --dsw-alias-menu-group-header-fill: rgba(38, 41, 52, 0.86);\n}\n\n/* Softer, deeper, more \"lifted\" shadows everywhere an elevation token is used. */\nbody,\nbody * {\n  --dsw-shadow-lv1: 0 1px 2px rgba(16, 24, 40, 0.06);\n  --dsw-shadow-lv1-blur: 0 6px 20px rgba(16, 24, 40, 0.08);\n  --dsw-shadow-lv2: 0 1px 3px rgba(16, 24, 40, 0.05), 0 8px 24px rgba(16, 24, 40, 0.10);\n  --dsw-shadow-lv3: 0 4px 14px rgba(16, 24, 40, 0.08), 0 28px 70px rgba(16, 24, 40, 0.20);\n  --dsw-elevation-panel:\n    var(--dsw-elevation-stroke), 0 2px 6px rgba(16, 24, 40, 0.04),\n    0 12px 34px rgba(16, 24, 40, 0.10);\n  --dsw-elevation-prominent:\n    var(--dsw-elevation-stroke), 0 4px 14px rgba(16, 24, 40, 0.08),\n    0 28px 70px rgba(16, 24, 40, 0.20);\n  --dsw-elevation-soft:\n    var(--dsw-elevation-stroke), 0 2px 8px rgba(16, 24, 40, 0.05),\n    0 18px 46px rgba(16, 24, 40, 0.10);\n}\n\nbody[data-ds-dark-theme],\nbody[data-ds-dark-theme] * {\n  --dsw-shadow-lv1: 0 1px 2px rgba(0, 0, 0, 0.30);\n  --dsw-shadow-lv1-blur: 0 6px 20px rgba(0, 0, 0, 0.30);\n  --dsw-shadow-lv2: 0 1px 3px rgba(0, 0, 0, 0.30), 0 10px 28px rgba(0, 0, 0, 0.34);\n  --dsw-shadow-lv3: 0 4px 16px rgba(0, 0, 0, 0.36), 0 30px 80px rgba(0, 0, 0, 0.52);\n  --dsw-elevation-panel:\n    var(--dsw-elevation-stroke), 0 2px 6px rgba(0, 0, 0, 0.24),\n    0 14px 38px rgba(0, 0, 0, 0.34);\n  --dsw-elevation-prominent:\n    var(--dsw-elevation-stroke), 0 4px 16px rgba(0, 0, 0, 0.30),\n    0 30px 80px rgba(0, 0, 0, 0.50);\n  --dsw-elevation-soft:\n    var(--dsw-elevation-stroke), 0 2px 10px rgba(0, 0, 0, 0.24),\n    0 20px 52px rgba(0, 0, 0, 0.34);\n}\n\n/* --------------------------------------------------------------------------\n   2. Ambient backdrop — a low-saturation aurora behind all glass\n   -------------------------------------------------------------------------- */\n\nhtml {\n  background-color: #eef2f9;\n}\n\nbody {\n  background-color: #eef2f9;\n  background-image:\n    radial-gradient(1100px 760px at 8% -8%, rgba(172, 198, 255, 0.52) 0%, rgba(172, 198, 255, 0) 62%),\n    radial-gradient(960px 680px at 100% 0%, rgba(255, 208, 228, 0.40) 0%, rgba(255, 208, 228, 0) 60%),\n    radial-gradient(1000px 800px at 92% 108%, rgba(184, 229, 223, 0.42) 0%, rgba(184, 229, 223, 0) 62%),\n    radial-gradient(880px 700px at -6% 96%, rgba(205, 196, 255, 0.32) 0%, rgba(205, 196, 255, 0) 64%),\n    linear-gradient(150deg, #f4f7fd 0%, #edf1f9 42%, #f5f1fa 100%);\n  background-attachment: fixed;\n  background-size: cover;\n  -webkit-font-smoothing: antialiased;\n  font-synthesis-weight: none;\n  text-rendering: optimizeLegibility;\n}\n\nbody[data-ds-dark-theme] {\n  background-color: #0d1018;\n  background-image:\n    radial-gradient(1100px 760px at 8% -8%, rgba(60, 98, 180, 0.40) 0%, rgba(60, 98, 180, 0) 62%),\n    radial-gradient(960px 680px at 100% 0%, rgba(120, 74, 150, 0.30) 0%, rgba(120, 74, 150, 0) 60%),\n    radial-gradient(1000px 800px at 92% 108%, rgba(34, 108, 116, 0.30) 0%, rgba(34, 108, 116, 0) 62%),\n    radial-gradient(880px 700px at -6% 96%, rgba(72, 66, 140, 0.30) 0%, rgba(72, 66, 140, 0) 64%),\n    linear-gradient(150deg, #121722 0%, #0d111a 45%, #14121d 100%);\n}\n\n::selection {\n  background: rgba(0, 113, 227, 0.26);\n}\n\n/* --------------------------------------------------------------------------\n   3. Window chrome — floating glass panes\n   -------------------------------------------------------------------------- */\n\n.PIRFFq_frame,\nhtml[data-platform=\"darwin\"] .PIRFFq_frame {\n  background: transparent;\n}\n\n.PIRFFq_bottomRow {\n  background: transparent;\n}\n\n@media (min-width: 900px) {\n  .PIRFFq_frame:not([data-sidebar-drawer]) {\n    padding: 10px;\n    gap: 10px;\n  }\n}\n\n.PIRFFq_sidebarCol,\nhtml[data-platform=\"darwin\"] .PIRFFq_frame:not([data-sidebar-drawer]) .PIRFFq_sidebarCol {\n  background: var(--apple-glass) !important;\n  -webkit-backdrop-filter: blur(34px) saturate(180%);\n  backdrop-filter: blur(34px) saturate(180%);\n  border-right: 0 !important;\n  border-radius: 24px;\n  box-shadow: var(--apple-edge), var(--apple-shadow-sm);\n}\n\n.PIRFFq_centerCol,\nhtml[data-platform=\"darwin\"] .PIRFFq_centerCol {\n  background: var(--apple-glass-strong) !important;\n  -webkit-backdrop-filter: blur(30px) saturate(170%);\n  backdrop-filter: blur(30px) saturate(170%);\n  border-left: 0 !important;\n  border-radius: 24px;\n  box-shadow: var(--apple-edge), 0 16px 48px rgba(16, 24, 40, 0.10);\n}\n\n.PIRFFq_frame:not([data-rightbar-collapsed]) .PIRFFq_rightbarCol {\n  background: var(--apple-glass-strong);\n  -webkit-backdrop-filter: blur(30px) saturate(170%);\n  backdrop-filter: blur(30px) saturate(170%);\n  border-radius: 24px;\n  box-shadow: var(--apple-edge), 0 16px 48px rgba(16, 24, 40, 0.10);\n  overflow: hidden;\n}\n\n/* Settings uses the sidebar column for its own full-height panel on narrow\n   layouts; keep the frosted surface in that case as well. */\n.kB3qhq_root {\n  background: transparent !important;\n}\n\n/* Scrollbars: thin and translucent, like the system overlay scroller. */\n* {\n  scrollbar-color: rgba(60, 60, 67, 0.22) transparent;\n}\n\n/* --------------------------------------------------------------------------\n   4. Sidebar\n   -------------------------------------------------------------------------- */\n\n.kB3qhq_root {\n  color: var(--dsw-alias-label-primary);\n}\n\nhtml[data-platform=\"darwin\"] .kB3qhq_brand,\n.kB3qhq_brand {\n  color: #1d1d1f;\n}\n\nbody[data-ds-dark-theme] .kB3qhq_brand {\n  color: rgba(255, 255, 255, 0.92);\n}\n\n.kB3qhq_logoRow {\n  padding-left: 10px;\n}\n\n.kB3qhq_iconButton {\n  border-radius: 10px;\n}\n\n.kB3qhq_iconButton:hover {\n  background-color: rgba(60, 60, 67, 0.07);\n}\n\n/* \"New chat\" — the one filled Apple-blue pill in the sidebar. */\n.kB3qhq_newSession,\nhtml[data-platform=\"darwin\"]:not([data-fullscreen]) .kB3qhq_root:not([role=\"dialog\"]) .kB3qhq_newSession {\n  background: linear-gradient(180deg, #0d7cec 0%, #0071e3 100%) !important;\n  color: #fff !important;\n  border: 0 !important;\n  border-radius: 15px !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.22),\n    0 1px 2px rgba(0, 70, 150, 0.22),\n    0 7px 18px rgba(0, 113, 227, 0.28) !important;\n  font-weight: 600;\n  transition: filter 0.18s ease, box-shadow 0.18s ease;\n}\n\n.kB3qhq_newSession:hover,\nhtml[data-platform=\"darwin\"]:not([data-fullscreen]) .kB3qhq_root:not([role=\"dialog\"]) .kB3qhq_newSession:hover {\n  background: linear-gradient(180deg, #1584f4 0%, #0877e8 100%) !important;\n  filter: saturate(1.05);\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.25),\n    0 1px 2px rgba(0, 70, 150, 0.22),\n    0 10px 24px rgba(0, 113, 227, 0.34) !important;\n}\n\n.kB3qhq_newSession ._2mm96W_key {\n  background: rgba(255, 255, 255, 0.18) !important;\n  border-color: rgba(255, 255, 255, 0.22) !important;\n  color: rgba(255, 255, 255, 0.9) !important;\n}\n\n/* Sidebar navigation rows */\n.kB3qhq_panelEntry {\n  border-radius: 12px;\n}\n\n.kB3qhq_panelRow {\n  min-height: 34px;\n  border-radius: 11px;\n  font-weight: 450;\n}\n\n.kB3qhq_panelEntryActive,\n.kB3qhq_panelEntry:has(:focus-visible) {\n  background-color: rgba(0, 113, 227, 0.10);\n}\n\n.kB3qhq_panelEntryActive .kB3qhq_panelRow {\n  color: #0062d6;\n  font-weight: 500;\n}\n\nbody[data-ds-dark-theme] .kB3qhq_panelEntryActive {\n  background-color: rgba(41, 151, 255, 0.16);\n}\n\nbody[data-ds-dark-theme] .kB3qhq_panelEntryActive .kB3qhq_panelRow {\n  color: #8fc5ff;\n}\n\n/* Workspaces / sessions */\n.Kjh-qa_sectionLabel {\n  font-size: 12px !important;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.JoiKIa_sessionRow,\n.JoiKIa_projectRow {\n  border-radius: 11px;\n}\n\n.JoiKIa_sessionRow.JoiKIa_selected {\n  background-color: rgba(0, 113, 227, 0.11);\n}\n\nbody[data-ds-dark-theme] .JoiKIa_sessionRow.JoiKIa_selected {\n  background-color: rgba(41, 151, 255, 0.16);\n}\n\n.JoiKIa_sessionRow.JoiKIa_selected .JoiKIa_title {\n  color: #0062d6;\n  font-weight: 500;\n}\n\nbody[data-ds-dark-theme] .JoiKIa_sessionRow.JoiKIa_selected .JoiKIa_title {\n  color: #9ccdff;\n}\n\n.Kjh-qa_sessionOverflowButton {\n  border-radius: 10px;\n}\n\n.kB3qhq_scrollFade {\n  background: linear-gradient(to bottom, transparent, var(--apple-glass));\n}\n\n._77Pn0W_trigger {\n  border-radius: 12px;\n}\n\n/* --------------------------------------------------------------------------\n   5. Conversation header & tabs\n   -------------------------------------------------------------------------- */\n\n.kiGsTW_root {\n  background: transparent;\n}\n\n.kiGsTW_header {\n  border-bottom: 0;\n}\n\n.kiGsTW_crumb {\n  border-radius: 8px;\n  font-size: 13px;\n}\n\n.kiGsTW_crumbCurrent {\n  font-weight: 600;\n  font-size: 14px;\n  letter-spacing: -0.01em;\n}\n\n.kiGsTW_tab {\n  font-weight: 500;\n}\n\n/* Segmented-control treatment for \"对话 / 轨迹\". */\n.kiGsTW_viewTabs {\n  align-items: center;\n  gap: 2px;\n  min-height: 0;\n  padding: 2px;\n  border-radius: 11px;\n  background: rgba(118, 118, 128, 0.13);\n  box-shadow: inset 0 0 0 0.5px rgba(0, 0, 0, 0.04);\n}\n\nbody[data-ds-dark-theme] .kiGsTW_viewTabs {\n  background: rgba(255, 255, 255, 0.08);\n  box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.06);\n}\n\n.kiGsTW_tab {\n  min-height: 24px;\n  margin: 0;\n  padding: 4px 12px;\n  border-radius: 9px;\n  font-size: 12.5px;\n  line-height: 16px;\n  color: var(--dsw-alias-label-secondary);\n  transition: background-color 0.16s ease, color 0.16s ease, box-shadow 0.16s ease;\n}\n\n.kiGsTW_tab::after {\n  display: none;\n}\n\n.kiGsTW_tab:hover:not(.kiGsTW_tabActive) {\n  background: rgba(255, 255, 255, 0.45);\n  color: var(--dsw-alias-label-primary);\n}\n\n.kiGsTW_tabActive {\n  background: rgba(255, 255, 255, 0.94);\n  color: #1d1d1f;\n  box-shadow:\n    0 0.5px 1px rgba(0, 0, 0, 0.08),\n    0 2px 5px rgba(0, 0, 0, 0.08);\n}\n\nbody[data-ds-dark-theme] .kiGsTW_tabActive {\n  background: rgba(255, 255, 255, 0.16);\n  color: #fff;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);\n}\n\n/* --------------------------------------------------------------------------\n   6. Transcript & message bubbles\n   -------------------------------------------------------------------------- */\n\n.tnXGgG_scroll {\n  padding: 20px calc(var(--dsh-composer-side-clearance) + 20px) 28px;\n}\n\n/* User message: Apple-blue pill, white type, unmistakably \"sent by me\". */\n.ktNy9a_bubble {\n  background: linear-gradient(180deg, #0d7cec 0%, #0071e3 58%, #006fe0 100%);\n  color: #fff;\n  border-radius: 20px 20px 6px 20px;\n  padding: 10px 16px;\n  box-shadow:\n    inset 0 0.5px 0 rgba(255, 255, 255, 0.22),\n    0 1px 2px rgba(0, 70, 150, 0.20),\n    0 8px 20px rgba(0, 113, 227, 0.22);\n}\n\n.ktNy9a_bubble::selection,\n.ktNy9a_bubble *::selection {\n  background: rgba(255, 255, 255, 0.30);\n}\n\n.ktNy9a_bubble :is(code, pre, kbd, a) {\n  color: #fff;\n}\n\n.ktNy9a_bubble code {\n  background: rgba(255, 255, 255, 0.18);\n  border-color: rgba(255, 255, 255, 0.14);\n}\n\n.AkCqbG_userRow .ZITbJG_timeStart,\n.AkCqbG_userRow [class*=\"ZITbJG_actions\"] {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n}\n\n/* Assistant prose: comfortable rhythm, clear hierarchy. */\n.tnXGgG_column {\n  --dsw-font-markdown-h1-font-size: calc(22px + var(--dsh-content-font-delta, 0px));\n}\n\n.tnXGgG_column :where(p) {\n  letter-spacing: -0.003em;\n}\n\n.tnXGgG_running {\n  color: var(--dsw-alias-label-secondary);\n}\n\n.tnXGgG_older button {\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.62);\n  box-shadow: inset 0 0 0 0.5px var(--apple-hairline);\n}\n\n/* --------------------------------------------------------------------------\n   7. Composer — the hero card\n   -------------------------------------------------------------------------- */\n\n.JZLxKW_card {\n  border-radius: 28px !important;\n  background: rgba(255, 255, 255, 0.86) !important;\n  -webkit-backdrop-filter: blur(30px) saturate(180%);\n  backdrop-filter: blur(30px) saturate(180%);\n  box-shadow:\n    inset 0 0 0 0.5px rgba(255, 255, 255, 0.75),\n    0 0 0 0.5px rgba(60, 60, 67, 0.10),\n    0 2px 6px rgba(16, 24, 40, 0.04),\n    0 18px 44px rgba(16, 24, 40, 0.10) !important;\n  transition: box-shadow 0.2s ease, background-color 0.2s ease;\n}\n\n.JZLxKW_hero .JZLxKW_card {\n  border-radius: 32px !important;\n}\n\nbody[data-ds-dark-theme] .JZLxKW_card {\n  background: rgba(32, 35, 45, 0.82) !important;\n  box-shadow:\n    inset 0 0 0 0.5px rgba(255, 255, 255, 0.10),\n    0 0 0 0.5px rgba(0, 0, 0, 0.35),\n    0 2px 8px rgba(0, 0, 0, 0.28),\n    0 20px 50px rgba(0, 0, 0, 0.40) !important;\n}\n\n.JZLxKW_card:focus-within {\n  box-shadow:\n    inset 0 0 0 0.5px rgba(255, 255, 255, 0.75),\n    0 0 0 1px rgba(0, 113, 227, 0.55),\n    0 0 0 4px rgba(0, 113, 227, 0.12),\n    0 18px 44px rgba(16, 24, 40, 0.10) !important;\n}\n\nbody[data-ds-dark-theme] .JZLxKW_card:focus-within {\n  box-shadow:\n    inset 0 0 0 0.5px rgba(255, 255, 255, 0.10),\n    0 0 0 1px rgba(41, 151, 255, 0.70),\n    0 0 0 4px rgba(41, 151, 255, 0.16),\n    0 20px 50px rgba(0, 0, 0, 0.40) !important;\n}\n\n.JZLxKW_input {\n  padding: 5px 10px 0 18px;\n}\n\n.JZLxKW_placeholder {\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.JZLxKW_row {\n  padding: 4px 10px 10px;\n}\n\n.JZLxKW_add {\n  background: rgba(118, 118, 128, 0.13);\n  color: var(--dsw-alias-label-primary);\n  transition: background-color 0.15s ease, transform 0.15s ease;\n}\n\n.JZLxKW_add:hover:not(:disabled) {\n  background: rgba(118, 118, 128, 0.22);\n}\n\n.JZLxKW_select {\n  border-radius: 8px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12.5px;\n}\n\n.JZLxKW_primary {\n  background: linear-gradient(180deg, #0d7cec 0%, #0071e3 100%);\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.25),\n    0 1px 2px rgba(0, 60, 140, 0.25),\n    0 5px 14px rgba(0, 113, 227, 0.32);\n  transition: filter 0.15s ease, box-shadow 0.2s ease, transform 0.12s ease;\n}\n\n.JZLxKW_primary:hover:not(:disabled) {\n  background: linear-gradient(180deg, #1584f4 0%, #0877e8 100%);\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.28),\n    0 1px 2px rgba(0, 60, 140, 0.25),\n    0 8px 20px rgba(0, 113, 227, 0.38);\n}\n\n.JZLxKW_primary:active:not(:disabled) {\n  transform: scale(0.96);\n}\n\n/* Sticky composer fade in the conversation view follows the glass surface. */\n.kiGsTW_root[data-phase=\"active\"] .kiGsTW_composerSeat {\n  background: linear-gradient(\n    180deg,\n    rgba(251, 252, 255, 0) 0,\n    rgba(251, 252, 255, 0.90) 40px\n  );\n}\n\nbody[data-ds-dark-theme] .kiGsTW_root[data-phase=\"active\"] .kiGsTW_composerSeat {\n  background: linear-gradient(\n    180deg,\n    rgba(27, 30, 40, 0) 0,\n    rgba(27, 30, 40, 0.92) 40px\n  );\n}\n\n/* Small status pills under the composer (context meter, warnings…) */\n.TQ0rwa_pill,\n.X0HXfW_trigger {\n  border-radius: 999px;\n}\n\n/* --------------------------------------------------------------------------\n   8. Buttons, inputs, switches\n   -------------------------------------------------------------------------- */\n\n.B-2tda_button {\n  transition: background-color 0.15s ease, filter 0.15s ease, box-shadow 0.15s ease;\n}\n\n.B-2tda_primary {\n  background: linear-gradient(180deg, #0d7cec 0%, #0071e3 100%);\n  color: #fff;\n  box-shadow:\n    inset 0 0.5px 0 rgba(255, 255, 255, 0.22),\n    0 1px 2px rgba(0, 60, 140, 0.20),\n    0 4px 12px rgba(0, 113, 227, 0.24);\n}\n\n.B-2tda_primary:hover:not(:disabled) {\n  background: linear-gradient(180deg, #1584f4 0%, #0877e8 100%);\n}\n\n.B-2tda_outline {\n  background: rgba(255, 255, 255, 0.55);\n}\n\nbody[data-ds-dark-theme] .B-2tda_outline {\n  background: rgba(255, 255, 255, 0.06);\n}\n\n.FlGrMq_switch {\n  background: rgba(120, 120, 128, 0.24);\n  transition: background-color 0.2s ease;\n}\n\n.FlGrMq_switch[aria-checked=\"true\"] {\n  background: var(--dsw-alias-brand-primary);\n}\n\n/* Text inputs get the rounded, lightly tinted macOS field treatment. */\ninput:not([type=\"checkbox\"]):not([type=\"radio\"]):not([type=\"range\"]):not([type=\"file\"]),\ntextarea,\nselect {\n  border-radius: 10px;\n}\n\n/* Keyboard focus follows the system-blue accent. */\n:focus-visible {\n  outline-color: var(--dsw-alias-state-business-primary);\n}\n\n/* Toasts */\n[class*=\"toast\" i] {\n  border-radius: 14px;\n}\n\n/* --------------------------------------------------------------------------\n   9. Cards — plugin manager, settings, hero surfaces\n   -------------------------------------------------------------------------- */\n\n.w6M7KW_pageTitle {\n  font-size: 26px;\n  font-weight: 700;\n  letter-spacing: -0.022em;\n  line-height: 34px;\n}\n\n.w6M7KW_cards {\n  gap: 8px;\n}\n\n.w6M7KW_card {\n  border-radius: 20px;\n  background: rgba(255, 255, 255, 0.46);\n  box-shadow:\n    inset 0 0 0 0.5px rgba(255, 255, 255, 0.55),\n    0 0 0 0.5px rgba(60, 60, 67, 0.07),\n    0 1px 2px rgba(16, 24, 40, 0.03),\n    0 6px 18px rgba(16, 24, 40, 0.04);\n  margin-left: -8px;\n  margin-right: -8px;\n  transition: background-color 0.16s ease, box-shadow 0.16s ease;\n}\n\nbody[data-ds-dark-theme] .w6M7KW_card {\n  background: rgba(255, 255, 255, 0.055);\n  box-shadow:\n    inset 0 0 0 0.5px rgba(255, 255, 255, 0.07),\n    0 0 0 0.5px rgba(0, 0, 0, 0.3),\n    0 6px 18px rgba(0, 0, 0, 0.22);\n}\n\n.w6M7KW_cardLink:hover {\n  background: rgba(255, 255, 255, 0.78);\n  box-shadow:\n    inset 0 0 0 0.5px rgba(255, 255, 255, 0.8),\n    0 0 0 0.5px rgba(60, 60, 67, 0.08),\n    0 2px 4px rgba(16, 24, 40, 0.04),\n    0 12px 28px rgba(16, 24, 40, 0.08);\n}\n\nbody[data-ds-dark-theme] .w6M7KW_cardLink:hover {\n  background: rgba(255, 255, 255, 0.10);\n}\n\n.w6M7KW_cardHead {\n  padding: 12px;\n  gap: 14px;\n}\n\n.w6M7KW_cardIcon {\n  border-radius: 15px;\n  background: rgba(255, 255, 255, 0.65);\n  border-color: rgba(255, 255, 255, 0.8);\n  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.06), 0 4px 12px rgba(16, 24, 40, 0.06);\n}\n\nbody[data-ds-dark-theme] .w6M7KW_cardIcon {\n  background: rgba(255, 255, 255, 0.08);\n  border-color: rgba(255, 255, 255, 0.08);\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.24);\n}\n\n.w6M7KW_cardTitle {\n  font-size: 14.5px;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n}\n\n.w6M7KW_cardDesc {\n  font-size: 12.5px;\n  line-height: 19px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.w6M7KW_groupTitle {\n  font-size: 13px;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n  color: var(--dsw-alias-label-secondary);\n}\n\n/* Settings dialog */\n._77Pn0W_panel {\n  border-radius: 28px !important;\n  background: rgba(250, 251, 254, 0.84) !important;\n  -webkit-backdrop-filter: blur(52px) saturate(190%);\n  backdrop-filter: blur(52px) saturate(190%);\n  box-shadow:\n    inset 0 0 0 1px rgba(255, 255, 255, 0.62),\n    0 0 0 0.5px rgba(0, 0, 0, 0.12),\n    0 20px 60px rgba(16, 24, 40, 0.20),\n    0 60px 140px rgba(16, 24, 40, 0.26) !important;\n}\n\nbody[data-ds-dark-theme] ._77Pn0W_panel {\n  background: rgba(28, 31, 41, 0.88) !important;\n  box-shadow:\n    inset 0 0 0 1px rgba(255, 255, 255, 0.08),\n    0 0 0 0.5px rgba(0, 0, 0, 0.5),\n    0 30px 100px rgba(0, 0, 0, 0.55) !important;\n}\n\n._77Pn0W_mask {\n  background: rgba(24, 28, 40, 0.22) !important;\n  -webkit-backdrop-filter: blur(10px) saturate(120%);\n  backdrop-filter: blur(10px) saturate(120%);\n}\n\nbody[data-ds-dark-theme] ._77Pn0W_mask {\n  background: rgba(0, 0, 0, 0.46) !important;\n}\n\n._77Pn0W_navTitle {\n  font-size: 17px;\n  font-weight: 700;\n  letter-spacing: -0.015em;\n}\n\n._77Pn0W_navCell {\n  border-radius: 11px;\n  font-size: 13.5px;\n  height: 38px;\n}\n\n._77Pn0W_navCell._77Pn0W_active {\n  background: rgba(0, 113, 227, 0.10);\n  color: #0062d6;\n  font-weight: 500;\n}\n\nbody[data-ds-dark-theme] ._77Pn0W_navCell._77Pn0W_active {\n  background: rgba(41, 151, 255, 0.16);\n  color: #9ccdff;\n}\n\n._77Pn0W_close {\n  border-radius: 999px;\n  width: 28px;\n  height: 28px;\n  background: rgba(118, 118, 128, 0.12);\n}\n\n._77Pn0W_close:hover {\n  background: rgba(118, 118, 128, 0.22);\n}\n\n._7lc4_a_card,\n._7lc4_a_balanceCard {\n  border-radius: 20px;\n  border: 0;\n  background: rgba(255, 255, 255, 0.60);\n  box-shadow:\n    inset 0 0 0 0.5px rgba(255, 255, 255, 0.7),\n    0 0 0 0.5px rgba(60, 60, 67, 0.08),\n    0 1px 2px rgba(16, 24, 40, 0.04),\n    0 8px 22px rgba(16, 24, 40, 0.05);\n}\n\nbody[data-ds-dark-theme] ._7lc4_a_card,\nbody[data-ds-dark-theme] ._7lc4_a_balanceCard {\n  background: rgba(255, 255, 255, 0.06);\n  box-shadow:\n    inset 0 0 0 0.5px rgba(255, 255, 255, 0.07),\n    0 0 0 0.5px rgba(0, 0, 0, 0.3),\n    0 8px 22px rgba(0, 0, 0, 0.2);\n}\n\n/* Generic dialogs (confirm / install / rename…) share the glass sheet look. */\n[role=\"dialog\"]:not(._77Pn0W_panel) {\n  border-radius: 24px;\n  background: rgba(250, 251, 254, 0.86);\n  -webkit-backdrop-filter: blur(44px) saturate(180%);\n  backdrop-filter: blur(44px) saturate(180%);\n  box-shadow:\n    inset 0 0 0 1px rgba(255, 255, 255, 0.6),\n    0 0 0 0.5px rgba(0, 0, 0, 0.12),\n    0 24px 70px rgba(16, 24, 40, 0.22);\n}\n\nbody[data-ds-dark-theme] [role=\"dialog\"]:not(._77Pn0W_panel) {\n  background: rgba(30, 33, 43, 0.88);\n  box-shadow:\n    inset 0 0 0 1px rgba(255, 255, 255, 0.08),\n    0 24px 70px rgba(0, 0, 0, 0.5);\n}\n\n/* Hero / empty state */\n._8tPydW_headline {\n  font-size: 28px;\n  font-weight: 700;\n  letter-spacing: -0.022em;\n  line-height: 34px;\n}\n\n._8tPydW_previewBadge {\n  background: rgba(0, 113, 227, 0.10);\n  border-color: transparent;\n  color: #0062d6;\n  font-family: inherit;\n  font-weight: 600;\n}\n\n/* --------------------------------------------------------------------------\n   10. Menus, popovers, hover cards\n   -------------------------------------------------------------------------- */\n\n.Osz1Ea_backing {\n  background: transparent !important;\n}\n\n.Osz1Ea_backing {\n  display: none !important;\n}\n\n.o7OUJa_list,\n.o7OUJa_submenu,\n.Osz1Ea_surface {\n  border-radius: 16px;\n}\n\n.o7OUJa_list,\n.o7OUJa_submenu {\n  padding: 5px;\n  box-shadow:\n    inset 0 0 0 0.5px rgba(255, 255, 255, 0.5),\n    0 0 0 0.5px rgba(0, 0, 0, 0.08),\n    var(--dsw-elevation-prominent);\n}\n\n.o7OUJa_item {\n  border-radius: 10px;\n  font-size: 13px;\n  padding: 6px 10px;\n}\n\n.o7OUJa_item:hover:not(:disabled):not([aria-disabled=\"true\"]),\n.o7OUJa_item:focus-visible:not(:disabled) {\n  background: rgba(0, 113, 227, 0.10);\n}\n\n.o7OUJa_danger:hover:not(:disabled):not([aria-disabled=\"true\"]) {\n  background: var(--dsw-alias-interactive-bg-hover-danger);\n}\n\n/* Tooltips follow the same dark glass, with a roomier radius. */\n[role=\"tooltip\"] {\n  border-radius: 10px;\n}\n\n/* --------------------------------------------------------------------------\n   11. Secondary pages, tool surfaces, hover cards, code\n   -------------------------------------------------------------------------- */\n\n/* The scheduler / context pages paint a solid base colour of their own;\n   let the glass pane behind them show through instead. */\n.CDG4uW_page,\n.CDG4uW_detail {\n  background: transparent !important;\n}\n\n.CDG4uW_pageHeading h1 {\n  font-size: 26px;\n  font-weight: 700;\n  letter-spacing: -0.022em;\n  line-height: 34px;\n}\n\n.CDG4uW_filterTabs {\n  gap: 2px;\n  padding: 2px;\n  border-radius: 11px;\n  background: rgba(118, 118, 128, 0.13);\n  box-shadow: inset 0 0 0 0.5px rgba(0, 0, 0, 0.04);\n}\n\nbody[data-ds-dark-theme] .CDG4uW_filterTabs {\n  background: rgba(255, 255, 255, 0.08);\n}\n\n.CDG4uW_filterTab {\n  height: 24px;\n  padding: 0 12px;\n  border-radius: 9px;\n  font-size: 12.5px;\n}\n\n.CDG4uW_filterTabActive {\n  background: rgba(255, 255, 255, 0.94);\n  color: #1d1d1f;\n  box-shadow:\n    0 0.5px 1px rgba(0, 0, 0, 0.08),\n    0 2px 5px rgba(0, 0, 0, 0.08);\n}\n\nbody[data-ds-dark-theme] .CDG4uW_filterTabActive {\n  background: rgba(255, 255, 255, 0.16);\n  color: #fff;\n}\n\n/* Hover previews used to be a permanently dark card; match the current\n   appearance instead. */\nbody {\n  --dsw-alias-hovercard-bg: rgba(250, 251, 254, 0.82);\n  --dsw-alias-hovercard-label-primary: #1d1d1f;\n  --dsw-alias-hovercard-label-secondary: #62656d;\n  --dsw-alias-hovercard-label-tertiary: #868a93;\n}\n\nbody[data-ds-dark-theme] {\n  --dsw-alias-hovercard-bg: rgba(38, 41, 52, 0.86);\n  --dsw-alias-hovercard-label-primary: rgba(255, 255, 255, 0.93);\n  --dsw-alias-hovercard-label-secondary: rgba(235, 235, 245, 0.66);\n  --dsw-alias-hovercard-label-tertiary: rgba(235, 235, 245, 0.44);\n}\n\n.ymhpQG_card {\n  -webkit-backdrop-filter: blur(28px) saturate(180%);\n  backdrop-filter: blur(28px) saturate(180%);\n  box-shadow:\n    inset 0 0 0 0.5px rgba(255, 255, 255, 0.6),\n    0 0 0 0.5px rgba(0, 0, 0, 0.08),\n    var(--dsw-shadow-lv3);\n}\n\nbody[data-ds-dark-theme] .ymhpQG_card {\n  box-shadow:\n    inset 0 0 0 0.5px rgba(255, 255, 255, 0.08),\n    var(--dsw-shadow-lv3);\n}\n\n/* Code: soft rounded slabs that sit quietly on the glass. */\nbody {\n  --dsw-alias-markdown-code-block: rgba(241, 244, 250, 0.72);\n  --dsw-alias-markdown-code-block-banner: rgba(236, 240, 247, 0.78);\n  --dsw-alias-markdown-inline-code: rgba(118, 118, 128, 0.11);\n  --dsw-alias-markdown-tag: rgba(118, 118, 128, 0.12);\n  --dsw-alias-markdown-placeholder: rgba(118, 118, 128, 0.08);\n}\n\nbody[data-ds-dark-theme] {\n  --dsw-alias-markdown-code-block: rgba(255, 255, 255, 0.055);\n  --dsw-alias-markdown-code-block-banner: rgba(255, 255, 255, 0.075);\n  --dsw-alias-markdown-inline-code: rgba(255, 255, 255, 0.09);\n  --dsw-alias-markdown-tag: rgba(255, 255, 255, 0.09);\n  --dsw-alias-markdown-placeholder: rgba(255, 255, 255, 0.06);\n}\n\n/* --------------------------------------------------------------------------\n   12. Light motion & misc polish\n   -------------------------------------------------------------------------- */\n\n@media (prefers-reduced-motion: no-preference) {\n  .w6M7KW_card,\n  ._77Pn0W_navCell,\n  .o7OUJa_item {\n    transition-duration: 0.16s;\n  }\n}\n\n/* Keep rounded corners on full-bleed drawers and small windows tidy. */\n.PIRFFq_frame[data-sidebar-drawer] .PIRFFq_sidebarCol {\n  border-radius: 0 24px 24px 0;\n}\n\n@media (max-width: 899px) {\n  .PIRFFq_sidebarCol {\n    border-radius: 0;\n  }\n\n  .PIRFFq_centerCol {\n    border-radius: 0;\n  }\n}\n\n/* --------------------------------------------------------------------------\n   13. DSH 0.4.0 — built-in Plugins page (\"我的\" workspace, page tabs, detail)\n   -------------------------------------------------------------------------- */\n\n/* The new plugin page's sticky header paints the solid base colour; keep the\n   frosted glass and let the ambient backdrop show through. */\n.w6M7KW_page {\n  background: transparent;\n}\n\n.w6M7KW_pageBody > .w6M7KW_pageBar.w6M7KW_pageBarWorkspace {\n  background: rgba(251, 252, 255, 0.58) !important;\n  -webkit-backdrop-filter: blur(30px) saturate(180%);\n  backdrop-filter: blur(30px) saturate(180%);\n  border-bottom: 0.5px solid var(--apple-hairline) !important;\n}\n\nbody[data-ds-dark-theme] .w6M7KW_pageBody > .w6M7KW_pageBar.w6M7KW_pageBarWorkspace {\n  background: rgba(27, 30, 40, 0.70) !important;\n}\n\n/* Page-level tabs (\"我的 / 插件市场\"): Apple segmented control. */\n.w6M7KW_pageTabList,\n.w6M7KW_pageBarWorkspace .w6M7KW_pageTabList {\n  align-items: center;\n  gap: 2px;\n  width: max-content;\n  height: auto;\n  min-height: 0;\n  margin-inline: 0;\n  padding: 2px;\n  border-radius: 11px;\n  background: rgba(118, 118, 128, 0.13);\n  box-shadow: inset 0 0 0 0.5px rgba(0, 0, 0, 0.04);\n}\n\nbody[data-ds-dark-theme] .w6M7KW_pageTabList,\nbody[data-ds-dark-theme] .w6M7KW_pageBarWorkspace .w6M7KW_pageTabList {\n  background: rgba(255, 255, 255, 0.08);\n  box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.06);\n}\n\n.w6M7KW_pageTabList button[role=\"tab\"],\n.w6M7KW_pageBarWorkspace .w6M7KW_pageTabList button[role=\"tab\"] {\n  width: auto;\n  min-width: 0;\n  height: 28px;\n  margin: 0;\n  padding: 4px 14px;\n  border: 0;\n  border-bottom: 0;\n  border-radius: 9px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 13px;\n  font-weight: 500;\n  line-height: 18px;\n  transition: background-color 0.16s ease, color 0.16s ease, box-shadow 0.16s ease;\n}\n\n.w6M7KW_pageTabList button[role=\"tab\"]:hover,\n.w6M7KW_pageBarWorkspace .w6M7KW_pageTabList button[role=\"tab\"]:hover {\n  background: rgba(255, 255, 255, 0.45);\n  color: var(--dsw-alias-label-primary);\n}\n\n.w6M7KW_pageTabList button[role=\"tab\"][aria-selected=\"true\"],\n.w6M7KW_pageBarWorkspace .w6M7KW_pageTabList button[role=\"tab\"][aria-selected=\"true\"] {\n  border-bottom-color: transparent;\n  background: rgba(255, 255, 255, 0.94);\n  color: #1d1d1f;\n  font-weight: 500;\n  box-shadow:\n    0 0.5px 1px rgba(0, 0, 0, 0.08),\n    0 2px 5px rgba(0, 0, 0, 0.08);\n}\n\nbody[data-ds-dark-theme] .w6M7KW_pageTabList button[role=\"tab\"]:hover,\nbody[data-ds-dark-theme] .w6M7KW_pageBarWorkspace .w6M7KW_pageTabList button[role=\"tab\"]:hover {\n  background: rgba(255, 255, 255, 0.10);\n  color: #fff;\n}\n\nbody[data-ds-dark-theme] .w6M7KW_pageTabList button[role=\"tab\"][aria-selected=\"true\"],\nbody[data-ds-dark-theme] .w6M7KW_pageBarWorkspace .w6M7KW_pageTabList button[role=\"tab\"][aria-selected=\"true\"] {\n  background: rgba(255, 255, 255, 0.16);\n  color: #fff;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);\n}\n\n.w6M7KW_pageBarWorkspace .w6M7KW_pageTabList button[role=\"tab\"][aria-selected=\"true\"]::after,\n.w6M7KW_pageTabList button[role=\"tab\"][aria-selected=\"true\"]::after {\n  display: none;\n  content: none;\n}\n\n/* \"我的\" workspace navigation: same quiet blue selection as the sidebar. */\n.unf3SW_navigationShell {\n  border-inline-end: 0.5px solid var(--apple-hairline);\n}\n\n.unf3SW_heading {\n  font-size: 12px;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.unf3SW_searchField {\n  border: 0;\n  border-radius: 11px;\n  background: rgba(255, 255, 255, 0.55);\n  box-shadow: inset 0 0 0 0.5px var(--apple-hairline);\n}\n\nbody[data-ds-dark-theme] .unf3SW_searchField {\n  background: rgba(32, 35, 45, 0.50);\n}\n\n.unf3SW_entry {\n  border-radius: 11px;\n  min-height: 34px;\n  font-weight: 450;\n}\n\n.unf3SW_entry[aria-current=\"page\"] {\n  background-color: rgba(0, 113, 227, 0.10);\n  color: #0062d6;\n  font-weight: 500;\n}\n\nbody[data-ds-dark-theme] .unf3SW_entry[aria-current=\"page\"] {\n  background-color: rgba(41, 151, 255, 0.16);\n  color: #8fc5ff;\n}\n\n@media (hover: hover) {\n  .unf3SW_entryRow:hover .unf3SW_entry {\n    background-color: rgba(0, 113, 227, 0.07);\n  }\n\n  body[data-ds-dark-theme] .unf3SW_entryRow:hover .unf3SW_entry {\n    background-color: rgba(41, 151, 255, 0.12);\n  }\n}\n\n/* Compact (narrow) workspace bar in the \"我的\" plugin list. */\n.unf3SW_mobileBar,\n.unf3SW_navigation[data-mobile] .unf3SW_searchHeader {\n  background: rgba(251, 252, 255, 0.72);\n  -webkit-backdrop-filter: blur(24px) saturate(180%);\n  backdrop-filter: blur(24px) saturate(180%);\n}\n\nbody[data-ds-dark-theme] .unf3SW_mobileBar,\nbody[data-ds-dark-theme] .unf3SW_navigation[data-mobile] .unf3SW_searchHeader {\n  background: rgba(27, 30, 40, 0.78);\n}\n\n/* Detail tabs (设置 / 概述 / 版本信息) & plugin detail header. */\n._1XORq_sectionNavigation {\n  border-bottom: 0;\n  margin-top: 44px;\n}\n\n._1XORq_tabs {\n  align-items: center;\n  gap: 2px;\n  width: max-content;\n  height: auto;\n  padding: 2px;\n  border-radius: 11px;\n  background: rgba(118, 118, 128, 0.13);\n  box-shadow: inset 0 0 0 0.5px rgba(0, 0, 0, 0.04);\n}\n\nbody[data-ds-dark-theme] ._1XORq_tabs {\n  background: rgba(255, 255, 255, 0.08);\n  box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.06);\n}\n\n._1XORq_tabs button {\n  height: 28px;\n  margin: 0;\n  padding: 4px 12px;\n  border: 0;\n  border-bottom: 0;\n  border-radius: 9px;\n  font-size: 12.5px;\n  font-weight: 500;\n  line-height: 16px;\n  color: var(--dsw-alias-label-secondary);\n  transition: background-color 0.16s ease, color 0.16s ease, box-shadow 0.16s ease;\n}\n\n._1XORq_tabs button:hover {\n  background: rgba(255, 255, 255, 0.45);\n  color: var(--dsw-alias-label-primary);\n}\n\n._1XORq_tabs button[aria-selected=\"true\"] {\n  border-bottom-color: transparent;\n  background: rgba(255, 255, 255, 0.94);\n  color: #1d1d1f;\n  font-weight: 500;\n  box-shadow:\n    0 0.5px 1px rgba(0, 0, 0, 0.08),\n    0 2px 5px rgba(0, 0, 0, 0.08);\n}\n\nbody[data-ds-dark-theme] ._1XORq_tabs button:hover {\n  background: rgba(255, 255, 255, 0.10);\n  color: #fff;\n}\n\nbody[data-ds-dark-theme] ._1XORq_tabs button[aria-selected=\"true\"] {\n  background: rgba(255, 255, 255, 0.16);\n  color: #fff;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);\n}\n\n._1XORq_icon {\n  border-radius: 16px;\n  background: rgba(255, 255, 255, 0.65);\n  box-shadow:\n    0 1px 2px rgba(16, 24, 40, 0.06),\n    0 4px 12px rgba(16, 24, 40, 0.06);\n}\n\nbody[data-ds-dark-theme] ._1XORq_icon {\n  background: rgba(255, 255, 255, 0.08);\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.24);\n}\n\n._1XORq_icon:after {\n  border-color: var(--apple-hairline);\n}\n\n._1XORq_headingRow h3 {\n  font-weight: 600;\n  letter-spacing: -0.02em;\n}\n\n/* Glass cards inside the 0.4.0 plugin page (install guide, version panel,\n   preview stage). */\n.w6M7KW_guide,\n.w6M7KW_versionPanel,\n._1XORq_previewStage {\n  background: rgba(255, 255, 255, 0.55);\n  box-shadow:\n    inset 0 0 0 0.5px rgba(255, 255, 255, 0.62),\n    0 0 0 0.5px rgba(60, 60, 67, 0.08),\n    0 1px 2px rgba(16, 24, 40, 0.04);\n}\n\nbody[data-ds-dark-theme] .w6M7KW_guide,\nbody[data-ds-dark-theme] .w6M7KW_versionPanel,\nbody[data-ds-dark-theme] ._1XORq_previewStage {\n  background: rgba(255, 255, 255, 0.06);\n  box-shadow:\n    inset 0 0 0 0.5px rgba(255, 255, 255, 0.07),\n    0 0 0 0.5px rgba(0, 0, 0, 0.3);\n}\n\n/* --------------------------------------------------------------------------\n   14. Answered AskUserQuestion batches\n   The answered question batch (dsh-client-ui-user-questions) reuses the blue\n   user message bubble, but its labels keep the muted on-surface text tokens\n   (--dsw-alias-label-secondary / -tertiary). On the system-blue bubble those\n   dark grays became unreadable. Put the whole batch back on white type with\n   a clear hierarchy: question/header are softer white, the chosen answer is\n   full white. The row wrapper is keyed by a stable data attribute so the\n   rule keeps working if the CSS-module hash changes in a later DSH release.\n   -------------------------------------------------------------------------- */\n[data-question-reply] .ktNy9a_bubble .RZvdfa_question,\n[data-question-reply] .ktNy9a_bubble .RZvdfa_text {\n  color: rgba(255, 255, 255, 0.86);\n}\n\n[data-question-reply] .ktNy9a_bubble .RZvdfa_header {\n  color: rgba(255, 255, 255, 0.70);\n}\n\n[data-question-reply] .ktNy9a_bubble .RZvdfa_answer {\n  color: #fff;\n  font-weight: 500;\n}\n"

    function applyTheme(ctx) {
      ctx.effect(function () {
        if (typeof document === 'undefined') return
        var style = document.createElement('style')
        style.id = STYLE_ID
        style.setAttribute('data-dsh-theme', 'macos27')
        style.textContent = THEME_CSS
        // Page chunks for lazily-loaded views (Plugins, Scheduler, Settings…) are
        // appended after boot. Keeping our stylesheet as the last node of <html>
        // makes sure it wins the cascade for those chunks too.
        document.documentElement.appendChild(style)
        var pinLast = function () {
          if (document.documentElement.lastElementChild !== style) {
            document.documentElement.appendChild(style)
          }
        }
        var observer = null
        if (typeof MutationObserver === 'function') {
          observer = new MutationObserver(pinLast)
          observer.observe(document.documentElement, { childList: true })
        }
        return function () {
          if (observer) observer.disconnect()
          if (style.parentNode) style.parentNode.removeChild(style)
        }
      })
    }

// Bundled into dsh-macos27-theme: the My Plugins workbench (adapted from dsh-plugin-stack).
function MyPluginsWorkbench(require) {
    const React = require('react');
    const h = React.createElement;
    const { useEffect, useMemo, useRef, useState, useCallback } = React;

    const CSS = "/* 我的插件 · DSH client page. All colours come from the harness theme tokens. */\n.ps-root {\n  --ps-bg: var(--dsw-alias-bg-base);\n  --ps-surface: var(--dsw-alias-bg-layer-1);\n  --ps-surface2: var(--dsw-alias-bg-layer-2);\n  --ps-overlay: var(--dsw-alias-bg-overlay);\n  --ps-fg: var(--dsw-alias-label-primary);\n  --ps-muted: var(--dsw-alias-label-secondary);\n  --ps-border: var(--dsw-alias-border-l1);\n  --ps-border2: var(--dsw-alias-border-l2);\n  --ps-accent: var(--dsw-alias-brand-primary);\n  --ps-error: var(--dsw-alias-state-error-primary);\n  --ps-success: var(--dsw-alias-state-success-primary);\n  --ps-warn: var(--dsw-alias-state-warn-primary);\n  /* State primaries are vivid fills, not text colours. Mix with label-primary so 9–11px state copy keeps AA contrast in both themes. */\n  --ps-success-ink: color-mix(in srgb, var(--ps-success) 57%, var(--ps-fg));\n  --ps-warn-ink: color-mix(in srgb, var(--ps-warn) 56%, var(--ps-fg));\n  --ps-error-ink: color-mix(in srgb, var(--ps-error) 55%, var(--ps-fg));\n  --ps-idle: var(--dsw-alias-state-idle-primary);\n  --ps-sans: -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Hiragino Sans GB\", \"Noto Sans CJK SC\", \"Microsoft YaHei\", sans-serif;\n  --ps-serif: \"Songti SC\", \"STSong\", \"Noto Serif CJK SC\", \"Source Han Serif SC\", Georgia, serif;\n  --ps-mono: \"SFMono-Regular\", \"JetBrains Mono\", ui-monospace, Menlo, Consolas, monospace;\n  height: 100%;\n  min-height: 0;\n  overflow-y: auto;\n  overflow-x: hidden;\n  background: var(--ps-bg);\n  color: var(--ps-fg);\n  font-family: var(--ps-sans);\n  font-size: 14px;\n  line-height: 1.55;\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n  text-align: left;\n  scroll-behavior: smooth;\n}\n.ps-root.ps-modal-open { overflow: hidden; }\n.ps-root *, .ps-root *::before, .ps-root *::after { box-sizing: border-box; }\n.ps-root :where(button, input, select, textarea) { font: inherit; color: inherit; }\n.ps-root button { cursor: pointer; }\n.ps-root button:disabled { cursor: not-allowed; opacity: .55; }\n.ps-root button:focus-visible, .ps-root input:focus-visible, .ps-root select:focus-visible { outline: 2px solid var(--ps-accent); outline-offset: 2px; }\n.ps-root h1, .ps-root h2, .ps-root h3, .ps-root p, .ps-root ol, .ps-root ul, .ps-root dl, .ps-root dd { margin: 0; }\n.ps-root button { -webkit-tap-highlight-color: transparent; }\n.ps-root .ps-icon { display: inline-flex; flex: none; align-items: center; justify-content: center; }\n.ps-root .ps-icon svg { display: block; width: 100%; height: 100%; }\n.ps-sr-only { position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }\n.ps-shell { width: 100%; max-width: 1120px; min-height: 100%; margin: 0 auto; padding: calc(var(--dsh-frame-top-clearance, 0px) + 20px) clamp(18px, 3.2vw, 36px) 30px; display: flex; flex-direction: column; }\n.ps-topbar { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding-bottom: 22px; }\n.ps-brand { display: inline-flex; align-items: center; gap: 9px; flex: none; }\n.ps-brand-mark { width: 34px; height: 34px; border-radius: 11px; display: flex; align-items: center; justify-content: center; color: var(--ps-accent); background: color-mix(in srgb, var(--ps-accent) 12%, var(--ps-surface)); border: 1px solid color-mix(in srgb, var(--ps-accent) 22%, var(--ps-border)); }\n.ps-brand-name { font-size: 15px; font-weight: 650; letter-spacing: .02em; line-height: 1.2; }\n.ps-brand-sub { margin-top: 2px; font-family: var(--ps-mono); font-size: 8.5px; letter-spacing: .16em; color: var(--ps-muted); line-height: 1.2; }\n.ps-demo-pill { flex: none; margin-left: 2px; padding: 2px 8px; border: 1px solid var(--ps-border); border-radius: 999px; color: var(--ps-muted); font-size: 10px; line-height: 1.5; white-space: nowrap; }\n.ps-searchbox { display: flex; align-items: center; gap: 7px; height: 36px; padding: 0 9px; border: 1px solid var(--ps-border); border-radius: 10px; background: var(--ps-surface); color: var(--ps-muted); transition: border-color .15s ease, box-shadow .15s ease; }\n.ps-searchbox:focus-within { border-color: color-mix(in srgb, var(--ps-accent) 48%, var(--ps-border2)); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ps-accent) 12%, transparent); }\n.ps-main-search { width: min(300px, 32vw); margin-left: auto; }\n.ps-searchbox input { flex: 1; min-width: 0; height: 100%; padding: 0; border: 0; outline: 0; background: transparent; color: var(--ps-fg); font-size: 12px; line-height: 1.5; }\n.ps-searchbox input::placeholder { color: var(--ps-muted); opacity: .8; }\n.ps-kbd { flex: none; border: 1px solid var(--ps-border); border-radius: 4px; padding: 1px 4px; font-family: var(--ps-mono); font-size: 8px; line-height: 1.45; color: var(--ps-muted); white-space: nowrap; }\n.ps-search-clear { width: 20px; height: 20px; flex: none; display: inline-flex; align-items: center; justify-content: center; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--ps-muted); }\n.ps-search-clear:hover { color: var(--ps-fg); background: var(--ps-surface2); }\n.ps-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 34px; padding: 0 13px; border: 1px solid transparent; border-radius: 10px; font-size: 12px; font-weight: 600; line-height: 1; white-space: nowrap; transition: background-color .15s ease, border-color .15s ease, color .15s ease, opacity .15s ease; }\n.ps-btn-sm { height: 30px; padding: 0 10px; border-radius: 8px; font-size: 11px; }\n.ps-btn-wide { width: 100%; height: 38px; }\n.ps-btn-primary { background: var(--ps-accent); color: #fff; }\n.ps-btn-primary:hover:not(:disabled) { background: color-mix(in srgb, var(--ps-accent) 88%, var(--ps-fg)); }\n.ps-btn-ghost { background: var(--ps-surface); border-color: var(--ps-border); color: var(--ps-fg); }\n.ps-btn-ghost:hover:not(:disabled) { background: var(--ps-surface2); }\n.ps-btn-danger { background: var(--ps-error); color: #fff; }\n.ps-btn-danger:hover:not(:disabled) { background: color-mix(in srgb, var(--ps-error) 88%, var(--ps-fg)); }\n.ps-btn-danger-soft { background: color-mix(in srgb, var(--ps-error) 9%, var(--ps-surface)); border-color: color-mix(in srgb, var(--ps-error) 26%, var(--ps-border)); color: var(--ps-error-ink); }\n.ps-btn-danger-soft:hover:not(:disabled) { background: color-mix(in srgb, var(--ps-error) 16%, var(--ps-surface)); }\n.ps-btn-inverse { background: transparent; border-color: color-mix(in srgb, var(--ps-bg) 30%, transparent); color: var(--ps-bg); }\n.ps-btn-inverse:hover { background: color-mix(in srgb, var(--ps-bg) 10%, transparent); }\n.ps-top-reset { width: 36px; padding: 0; flex: none; }\n.ps-linkbtn { display: inline-flex; align-items: center; gap: 4px; padding: 0; border: 0; background: transparent; font-size: 11px; line-height: 1.4; color: var(--ps-muted); }\n.ps-linkbtn:hover { color: var(--ps-fg); text-decoration: underline; text-underline-offset: 2px; }\n.ps-spinner { display: inline-block; width: 12px; height: 12px; flex: none; border-radius: 50%; border: 1.7px solid color-mix(in srgb, currentColor 28%, transparent); border-top-color: currentColor; animation: ps-spin .7s linear infinite; }\n.ps-spinner-light { color: #fff; }\n@keyframes ps-spin { to { transform: rotate(360deg); } }\n\n/* Hero + summary */\n.ps-view { padding-bottom: 2px; }\n.ps-hero { display: flex; align-items: flex-end; justify-content: space-between; gap: 26px; margin-bottom: 20px; }\n.ps-hero-copy { min-width: 0; }\n.ps-eyebrow { font-family: var(--ps-mono); font-size: 9.5px; line-height: 1.5; letter-spacing: .14em; text-transform: uppercase; color: var(--ps-muted); }\n.ps-h1 { margin: 5px 0 9px; font-family: var(--ps-serif); font-size: clamp(38px, 4.4vw, 52px); font-weight: 700; line-height: 1.12; letter-spacing: -.045em; }\n.ps-dot { color: var(--ps-accent); }\n.ps-lede { max-width: 600px; font-size: 12px; line-height: 1.75; color: var(--ps-muted); }\n.ps-suggest, .ps-clear-card { position: relative; overflow: hidden; flex: none; width: 284px; padding: 16px 18px 15px; border: 1px solid transparent; border-radius: 14px; background: var(--ps-fg); color: var(--ps-bg); }\n.ps-suggest::after, .ps-clear-card::after { content: \"\"; position: absolute; top: -44px; right: -38px; width: 146px; height: 146px; border: 25px solid color-mix(in srgb, var(--ps-bg) 8%, transparent); border-radius: 50%; pointer-events: none; }\n.ps-suggest-eyebrow { position: relative; z-index: 1; font-family: var(--ps-mono); font-size: 9px; line-height: 1.5; letter-spacing: .1em; color: color-mix(in srgb, var(--ps-bg) 66%, var(--ps-fg)); }\n.ps-suggest-title { position: relative; z-index: 1; margin: 4px 0 4px; font-family: var(--ps-serif); font-size: 21px; font-weight: 700; line-height: 1.25; letter-spacing: -.02em; }\n.ps-suggest-copy { position: relative; z-index: 1; font-size: 10.5px; line-height: 1.6; color: color-mix(in srgb, var(--ps-bg) 78%, var(--ps-fg)); }\n.ps-suggest-cta { position: relative; z-index: 1; display: inline-flex; align-items: center; gap: 5px; margin-top: 11px; padding: 6px 11px; border: 0; border-radius: 999px; background: var(--ps-bg); color: var(--ps-fg); font-size: 10.5px; font-weight: 650; line-height: 1.2; }\n.ps-suggest-cta:hover { opacity: .86; }\n.ps-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid var(--ps-border2); border-bottom: 1px solid var(--ps-border); }\n.ps-stat { min-width: 0; padding: 14px 16px 13px; border-left: 1px solid var(--ps-border); }\n.ps-stat:first-child { padding-left: 0; border-left: 0; }\n.ps-stat-label { display: flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 600; line-height: 1.3; color: var(--ps-muted); }\n.ps-stat-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--ps-fg); opacity: .6; flex: none; }\n.ps-stat:nth-child(2) .ps-stat-dot { background: var(--ps-success); opacity: 1; }\n.ps-stat:nth-child(3) .ps-stat-dot { background: var(--ps-warn); opacity: 1; }\n.ps-stat:nth-child(4) .ps-stat-dot, .ps-stat.is-danger .ps-stat-dot { background: var(--ps-error); opacity: 1; }\n.ps-stat-num { margin-top: 3px; font-size: 31px; font-weight: 520; line-height: 1.18; letter-spacing: -.04em; }\n.ps-stat-num small { margin-left: 4px; font-size: 10px; font-weight: 400; letter-spacing: 0; color: var(--ps-muted); }\n.ps-stat-sub { display: block; margin-top: 2px; font-size: 10px; color: var(--ps-muted); line-height: 1.4; }\n.ps-stat:nth-child(3) .ps-stat-num { color: var(--ps-warn-ink); }\n.ps-stat:nth-child(4) .ps-stat-num { color: var(--ps-error-ink); }\n.ps-stat.is-danger .ps-stat-sub { color: var(--ps-error-ink); }\n.ps-checkline { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; padding: 11px 1px 8px; }\n.ps-checkinfo { display: inline-flex; align-items: center; gap: 5px; font-size: 10.5px; color: var(--ps-muted); line-height: 1.5; }\n.ps-check-actions { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }\n.ps-switch { width: 30px; height: 18px; flex: none; padding: 2px; border: 1px solid var(--ps-border2); border-radius: 999px; background: var(--ps-surface2); display: inline-flex; align-items: center; }\n.ps-switch-thumb { display: block; width: 12px; height: 12px; border-radius: 50%; background: var(--ps-muted); transition: transform .15s ease, background .15s ease; }\n.ps-switch.is-on { background: var(--ps-accent); border-color: transparent; }\n.ps-switch.is-on .ps-switch-thumb { transform: translateX(12px); background: #fff; }\n.ps-switch-label { font-size: 10.5px; color: var(--ps-muted); margin-right: 3px; }\n.ps-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; padding: 8px 0 9px; margin-bottom: 11px; border-top: 1px solid var(--ps-border); border-bottom: 1px solid var(--ps-border); }\n.ps-tabs { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; min-width: 0; }\n.ps-tab { display: inline-flex; align-items: center; gap: 5px; padding: 6px 9px; border: 0; border-radius: 8px; background: transparent; color: var(--ps-muted); font-size: 11px; line-height: 1.25; white-space: nowrap; }\n.ps-tab:hover { color: var(--ps-fg); background: var(--ps-surface2); }\n.ps-tab.is-active { background: var(--ps-surface2); color: var(--ps-fg); font-weight: 650; }\n.ps-tab-count { font-family: var(--ps-mono); font-size: 9px; font-weight: 400; opacity: .76; }\n.ps-toolbar-right { display: flex; align-items: center; gap: 8px; flex: none; }\n.ps-sort select { height: 30px; padding: 0 7px; border: 1px solid var(--ps-border); border-radius: 8px; background: var(--ps-surface); color: var(--ps-muted); font-size: 10.5px; line-height: 1.2; cursor: pointer; }\n.ps-sort select:hover { color: var(--ps-fg); }\n\n/* Cards */\n.ps-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 13px; }\n.ps-card { display: flex; flex-direction: column; gap: 8px; min-width: 0; padding: 15px 17px 13px; border: 1px solid var(--ps-border); border-radius: 15px; background: var(--ps-surface); cursor: pointer; }\n.ps-card.is-invalid { border-color: color-mix(in srgb, var(--ps-error) 35%, var(--ps-border)); background: color-mix(in srgb, var(--ps-error) 4%, var(--ps-surface)); box-shadow: inset 3px 0 0 var(--ps-error); }\n.ps-card.is-update { border-color: color-mix(in srgb, var(--ps-warn) 28%, var(--ps-border)); }\n.ps-card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }\n.ps-card-top-right { display: flex; justify-content: flex-end; min-height: 23px; }\n.ps-tile { flex: none; display: inline-flex; align-items: center; justify-content: center; border-radius: 12px; color: #1b1f19; }\n.ps-tile-large { border-radius: 16px; }\n.ps-badge { display: inline-flex; align-items: center; gap: 4px; padding: 3px 8px; border: 1px solid transparent; border-radius: 999px; font-size: 9.5px; font-weight: 600; line-height: 1.25; white-space: nowrap; }\n.ps-badge-latest { color: var(--ps-success-ink); background: color-mix(in srgb, var(--ps-success) 10%, var(--ps-surface)); border-color: color-mix(in srgb, var(--ps-success) 24%, var(--ps-border)); }\n.ps-badge-update { color: var(--ps-warn-ink); background: color-mix(in srgb, var(--ps-warn) 11%, var(--ps-surface)); border-color: color-mix(in srgb, var(--ps-warn) 26%, var(--ps-border)); }\n.ps-badge-invalid { color: var(--ps-error-ink); background: color-mix(in srgb, var(--ps-error) 9%, var(--ps-surface)); border-color: color-mix(in srgb, var(--ps-error) 27%, var(--ps-border)); }\n.ps-badge-checking { color: var(--ps-accent); background: color-mix(in srgb, var(--ps-accent) 8%, var(--ps-surface)); border-color: color-mix(in srgb, var(--ps-accent) 24%, var(--ps-border)); }\n.ps-card-title-btn { width: fit-content; max-width: 100%; padding: 0; border: 0; background: transparent; color: var(--ps-fg); font-family: var(--ps-sans); font-size: 16px; font-weight: 650; line-height: 1.35; letter-spacing: -.015em; text-align: left; overflow-wrap: anywhere; }\n.ps-card-title-btn:hover { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; }\n.ps-card-intro { font-size: 11.5px; line-height: 1.6; color: var(--ps-muted); }\n.ps-card-error { display: flex; align-items: flex-start; gap: 5px; font-size: 10.5px; line-height: 1.5; color: var(--ps-error-ink); }\n.ps-card-error .ps-icon { margin-top: 1px; }\n.ps-card-chips { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; }\n.ps-chip { display: inline-flex; align-items: center; gap: 4px; max-width: 100%; padding: 3px 6px; border: 1px solid var(--ps-border); border-radius: 6px; background: var(--ps-surface); color: var(--ps-muted); font-size: 9.5px; line-height: 1.3; white-space: nowrap; }\n.ps-chip-skill { color: var(--ps-warn-ink); background: color-mix(in srgb, var(--ps-warn) 8%, var(--ps-surface)); border-color: color-mix(in srgb, var(--ps-warn) 26%, var(--ps-border)); }\n.ps-chip-dup { color: var(--ps-warn-ink); background: color-mix(in srgb, var(--ps-warn) 7%, var(--ps-surface)); border-color: color-mix(in srgb, var(--ps-warn) 24%, var(--ps-border)); cursor: pointer; }\n.ps-root button.ps-chip-dup:hover { background: color-mix(in srgb, var(--ps-warn) 14%, var(--ps-surface)); }\n.ps-root span.ps-chip-dup { cursor: default; }\n.ps-chip-shared { color: var(--ps-fg); background: var(--ps-surface2); }\n.ps-chip-shared .ps-icon { color: var(--ps-success-ink); }\n.ps-chip-metric { font-family: var(--ps-mono); font-size: 8.5px; }\n.ps-card-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-top: auto; padding-top: 9px; border-top: 1px solid var(--ps-border); }\n.ps-card-version { display: inline-flex; align-items: baseline; gap: 7px; font-family: var(--ps-mono); font-size: 9.5px; color: var(--ps-muted); }\n.ps-card-size { font-size: 9px; }\n.ps-card-actions { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }\n.ps-card-detail { font-size: 10px; }\n.ps-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; min-height: 260px; padding: 44px 20px; border: 1px dashed var(--ps-border2); border-radius: 16px; background: color-mix(in srgb, var(--ps-surface) 62%, transparent); }\n.ps-empty-mark { width: 48px; height: 48px; display: flex; align-items: center; justify-content: center; border-radius: 14px; background: var(--ps-surface2); color: var(--ps-muted); }\n.ps-empty-title { margin-top: 11px; font-family: var(--ps-serif); font-size: 20px; font-weight: 700; line-height: 1.35; letter-spacing: -.02em; }\n.ps-empty-copy { max-width: 400px; margin-top: 4px; font-size: 11px; line-height: 1.7; color: var(--ps-muted); }\n.ps-empty-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 13px; }\n\n/* Detail */\n.ps-back { display: inline-flex; align-items: center; gap: 5px; padding: 0; margin-bottom: 13px; border: 0; background: transparent; color: var(--ps-muted); font-size: 10.5px; }\n.ps-back:hover { color: var(--ps-fg); }\n.ps-detail-head { display: flex; align-items: flex-start; flex-wrap: wrap; gap: 14px; margin-bottom: 17px; }\n.ps-detail-heading { flex: 1; min-width: 0; }\n.ps-detail-tags { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 7px; }\n.ps-detail-title { margin: 0 0 7px; font-family: var(--ps-serif); font-size: clamp(28px, 3.2vw, 39px); font-weight: 700; line-height: 1.22; letter-spacing: -.035em; overflow-wrap: anywhere; }\n.ps-intro-line { display: flex; flex-wrap: wrap; align-items: center; gap: 5px 8px; }\n.ps-intro-tag { padding: 3px 6px; border: 1px solid color-mix(in srgb, var(--ps-warn) 30%, var(--ps-border)); border-radius: 6px; background: color-mix(in srgb, var(--ps-warn) 8%, var(--ps-surface)); color: var(--ps-warn-ink); font-size: 9.5px; font-weight: 600; white-space: nowrap; }\n.ps-intro-text { font-size: 13px; font-weight: 600; line-height: 1.6; color: var(--ps-fg); }\n.ps-intro-count { font-family: var(--ps-mono); font-size: 9.5px; color: var(--ps-muted); }\n.ps-localized-note { display: flex; align-items: center; gap: 5px; margin-top: 6px; font-size: 10px; line-height: 1.5; color: var(--ps-muted); }\n.ps-detail-badge { flex: none; padding-top: 3px; }\n.ps-alert { display: flex; align-items: flex-start; gap: 11px; flex-wrap: wrap; margin-bottom: 15px; padding: 13px 15px; border: 1px solid color-mix(in srgb, var(--ps-error) 34%, var(--ps-border)); border-left: 3px solid var(--ps-error); border-radius: 12px; background: color-mix(in srgb, var(--ps-error) 7%, var(--ps-surface)); color: var(--ps-error-ink); }\n.ps-alert-icon { flex: none; display: flex; padding-top: 1px; }\n.ps-alert-copy { flex: 1; min-width: 220px; display: flex; flex-direction: column; gap: 3px; }\n.ps-alert-copy strong { font-size: 13px; }\n.ps-alert-copy p { font-size: 11px; line-height: 1.65; color: color-mix(in srgb, var(--ps-error) 78%, var(--ps-fg)); }\n.ps-alert-copy code { font-family: var(--ps-mono); font-size: 8.5px; letter-spacing: .04em; opacity: .8; }\n.ps-alert .ps-btn { flex: none; align-self: center; }\n.ps-detail-layout { display: grid; grid-template-columns: minmax(0, 1fr) minmax(245px, 300px); gap: 15px; align-items: start; }\n.ps-detail-main, .ps-detail-side { display: flex; flex-direction: column; gap: 13px; min-width: 0; }\n.ps-panel { min-width: 0; padding: 19px 21px; border: 1px solid var(--ps-border); border-radius: 15px; background: var(--ps-surface); }\n.ps-panel-eyebrow { display: flex; align-items: center; gap: 6px; margin-bottom: 8px; font-family: var(--ps-mono); font-size: 9px; line-height: 1.5; letter-spacing: .1em; color: var(--ps-muted); }\n.ps-mini-dot { flex: none; width: 5px; height: 5px; border-radius: 1px; background: var(--ps-accent); }\n.ps-panel-title { margin: 0 0 7px; font-family: var(--ps-serif); font-size: 20px; font-weight: 700; line-height: 1.3; letter-spacing: -.025em; overflow-wrap: anywhere; }\n.ps-description { font-size: 11.5px; line-height: 1.8; color: var(--ps-muted); }\n.ps-short-desc { font-size: 13px; font-weight: 600; line-height: 1.7; color: var(--ps-fg); }\n.ps-origin-desc { margin-top: 8px; padding-top: 12px; border-top: 1px solid var(--ps-border); font-size: 11.5px; line-height: 1.8; color: var(--ps-muted); }\n.ps-origin-label { display: block; margin-bottom: 3px; font-family: var(--ps-mono); font-size: 9px; letter-spacing: .07em; color: var(--ps-muted); }\n.ps-features { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; margin: 14px 0 0; padding: 0; list-style: none; }\n.ps-features li { display: flex; align-items: center; gap: 6px; min-width: 0; padding: 8px 10px; border: 1px solid var(--ps-border); border-radius: 9px; background: color-mix(in srgb, var(--ps-surface2) 52%, var(--ps-surface)); font-size: 11px; line-height: 1.45; }\n.ps-features li .ps-icon { color: var(--ps-success-ink); }\n.ps-perms { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--ps-border); }\n.ps-perms-label { display: inline-flex; align-items: center; gap: 4px; margin-right: 2px; font-size: 10px; color: var(--ps-muted); }\n.ps-perm { padding: 2px 6px; border: 1px solid var(--ps-border); border-radius: 6px; color: var(--ps-muted); font-size: 9.5px; line-height: 1.45; }\n.ps-dup-summary { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; }\n.ps-dup-summary .ps-panel-title { margin-bottom: 3px; }\n.ps-score { flex: none; font-family: var(--ps-serif); font-size: 42px; font-weight: 700; line-height: 1; letter-spacing: -.06em; color: var(--ps-warn-ink); }\n.ps-score small { margin-left: 2px; font-family: var(--ps-sans); font-size: 14px; font-weight: 500; letter-spacing: 0; }\n.ps-chip-list { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 11px; }\n.ps-dup-advice { display: flex; flex-direction: column; gap: 3px; margin-top: 12px; padding: 10px 11px; border: 1px solid var(--ps-border); border-radius: 9px; background: var(--ps-surface2); }\n.ps-dup-advice.is-keep { background: color-mix(in srgb, var(--ps-success) 6%, var(--ps-surface)); border-color: color-mix(in srgb, var(--ps-success) 25%, var(--ps-border)); }\n.ps-dup-advice.is-drop { background: color-mix(in srgb, var(--ps-error) 5%, var(--ps-surface)); border-color: color-mix(in srgb, var(--ps-error) 22%, var(--ps-border)); }\n.ps-advice-tag { font-size: 9.5px; font-weight: 700; color: var(--ps-success-ink); line-height: 1.4; }\n.ps-dup-advice.is-drop .ps-advice-tag { color: var(--ps-error-ink); }\n.ps-dup-advice p { font-size: 11px; line-height: 1.65; color: var(--ps-muted); }\n.ps-dup-panel > .ps-linkbtn { margin-top: 11px; }\n.ps-version-head { display: flex; align-items: flex-start; gap: 9px; margin-bottom: 11px; }\n.ps-version-head .ps-panel-title { font-size: 18px; margin-bottom: 2px; }\n.ps-version-copy { font-size: 10.5px; line-height: 1.6; }\n.ps-version-orb { flex: none; width: 31px; height: 31px; display: flex; align-items: center; justify-content: center; border-radius: 50%; color: var(--ps-success-ink); background: color-mix(in srgb, var(--ps-success) 10%, var(--ps-surface)); }\n.ps-version-orb.is-update { color: var(--ps-warn-ink); background: color-mix(in srgb, var(--ps-warn) 12%, var(--ps-surface)); }\n.ps-version-orb.is-invalid { color: var(--ps-error-ink); background: color-mix(in srgb, var(--ps-error) 10%, var(--ps-surface)); }\n.ps-rows { margin: 0; padding: 0; }\n.ps-row { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; padding: 7px 0; border-top: 1px solid var(--ps-border); }\n.ps-row dt { flex: none; font-size: 10px; color: var(--ps-muted); line-height: 1.5; }\n.ps-row dd { margin: 0; text-align: right; font-family: var(--ps-mono); font-size: 10px; line-height: 1.5; color: var(--ps-fg); overflow-wrap: anywhere; }\n.ps-info-panel dd { font-family: var(--ps-sans); }\n.ps-version-note { display: flex; align-items: flex-start; gap: 4px; margin-top: 9px; font-size: 9.5px; line-height: 1.55; color: var(--ps-muted); }\n.ps-version-note.is-danger { color: var(--ps-error-ink); }\n.ps-version-panel .ps-btn-wide { margin-top: 11px; }\n.ps-manage .ps-description { margin-bottom: 10px; }\n\n/* Duplicate review */\n.ps-review-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin-bottom: 16px; }\n.ps-principle { flex: none; width: 224px; padding-left: 13px; border-left: 1px solid var(--ps-border2); }\n.ps-principle strong { color: var(--ps-warn-ink); font-size: 9.5px; font-weight: 600; letter-spacing: .03em; }\n.ps-principle p { margin-top: 4px; font-family: var(--ps-serif); font-size: 12px; line-height: 1.7; color: var(--ps-muted); }\n.ps-review-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }\n.ps-review-tab { display: inline-flex; align-items: center; gap: 8px; padding: 8px 12px; border: 1px solid var(--ps-border); border-radius: 9px; background: var(--ps-surface); color: var(--ps-muted); font-size: 10.5px; line-height: 1.3; white-space: nowrap; }\n.ps-review-tab:hover { color: var(--ps-fg); }\n.ps-review-tab.is-active { background: var(--ps-fg); border-color: transparent; color: var(--ps-bg); font-weight: 600; }\n.ps-review-tab-no { font-family: var(--ps-mono); font-size: 8.5px; opacity: .65; }\n.ps-review-tab-sep { width: 1px; height: 10px; background: currentColor; opacity: .25; }\n.ps-case { padding: 17px 19px 19px; border: 1px solid var(--ps-border); border-radius: 16px; background: var(--ps-surface); }\n.ps-case-meta { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 6px 10px; margin-bottom: 12px; font-family: var(--ps-mono); font-size: 8.5px; line-height: 1.5; letter-spacing: .04em; color: var(--ps-muted); }\n.ps-versus { display: grid; grid-template-columns: minmax(0, 1fr) 28px minmax(0, 1fr); align-items: center; gap: 9px; }\n.ps-contender { min-width: 0; padding: 14px 15px 12px; border: 1px solid var(--ps-border); border-radius: 13px; }\n.ps-contender.is-keep { border-color: color-mix(in srgb, var(--ps-success) 30%, var(--ps-border)); background: color-mix(in srgb, var(--ps-success) 4%, var(--ps-surface)); }\n.ps-contender.is-drop { border-color: color-mix(in srgb, var(--ps-error) 22%, var(--ps-border)); background: color-mix(in srgb, var(--ps-error) 2.5%, var(--ps-surface)); }\n.ps-contender-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; }\n.ps-contender-letter { width: 21px; height: 21px; display: inline-flex; align-items: center; justify-content: center; border-radius: 6px; background: var(--ps-fg); color: var(--ps-bg); font-family: var(--ps-mono); font-size: 9px; font-weight: 700; line-height: 1.2; }\n.ps-contender-tag { padding: 3px 7px; border: 1px solid color-mix(in srgb, var(--ps-success) 24%, var(--ps-border)); border-radius: 999px; background: color-mix(in srgb, var(--ps-success) 9%, var(--ps-surface)); color: var(--ps-success-ink); font-size: 9px; font-weight: 600; line-height: 1.3; }\n.ps-contender.is-drop .ps-contender-tag { border-color: color-mix(in srgb, var(--ps-error) 24%, var(--ps-border)); background: color-mix(in srgb, var(--ps-error) 8%, var(--ps-surface)); color: var(--ps-error-ink); }\n.ps-contender-id { display: flex; align-items: center; gap: 9px; }\n.ps-contender-name { font-size: 14px; font-weight: 650; line-height: 1.4; letter-spacing: -.015em; overflow-wrap: anywhere; }\n.ps-contender-intro { margin-top: 2px; font-size: 10.5px; line-height: 1.55; color: var(--ps-muted); }\n.ps-contender .ps-card-chips { margin-top: 10px; }\n.ps-contender-link { margin-top: 9px; font-size: 10px; }\n.ps-vs { justify-self: center; width: 28px; height: 28px; flex: none; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: var(--ps-fg); color: var(--ps-bg); font-family: var(--ps-mono); font-size: 8px; font-weight: 700; letter-spacing: .02em; }\n.ps-board { display: grid; grid-template-columns: 1.25fr 1fr 1fr; margin-top: 13px; border: 1px solid var(--ps-border); border-radius: 12px; overflow: hidden; }\n.ps-board-col { min-width: 0; padding: 10px 12px 11px; border-left: 1px solid var(--ps-border); }\n.ps-board-col:first-child { border-left: 0; background: color-mix(in srgb, var(--ps-warn) 4.5%, var(--ps-surface)); }\n.ps-board-title { display: flex; align-items: baseline; justify-content: space-between; gap: 6px; margin-bottom: 4px; font-size: 10.5px; font-weight: 650; line-height: 1.4; }\n.ps-board-title span { flex: none; font-family: var(--ps-mono); font-size: 8.5px; font-weight: 400; color: var(--ps-muted); }\n.ps-board-list { margin: 0; padding: 0; list-style: none; }\n.ps-board-list li { display: flex; align-items: center; gap: 5px; padding: 4px 0; font-size: 10.5px; line-height: 1.45; color: var(--ps-muted); }\n.ps-board-list li .ps-icon { opacity: .7; }\n.ps-board-shared .ps-board-list li .ps-icon { color: var(--ps-success-ink); opacity: 1; }\n.ps-board-none { font-style: italic; opacity: .65; }\n.ps-verdict { position: relative; overflow: hidden; margin-top: 15px; padding: 18px 21px 14px; border-radius: 16px; background: var(--ps-fg); color: var(--ps-bg); }\n.ps-verdict::after { content: \"\"; position: absolute; top: -110px; right: -60px; width: 290px; height: 290px; border: 48px solid color-mix(in srgb, var(--ps-bg) 6%, transparent); border-radius: 50%; pointer-events: none; }\n.ps-verdict-eyebrow { position: relative; z-index: 1; font-family: var(--ps-mono); font-size: 8.5px; line-height: 1.5; letter-spacing: .14em; color: color-mix(in srgb, var(--ps-bg) 64%, var(--ps-fg)); }\n.ps-verdict-head { position: relative; z-index: 1; display: flex; flex-wrap: wrap; align-items: center; gap: 7px 8px; margin: 7px 0 12px; font-family: var(--ps-serif); font-size: clamp(22px, 2.5vw, 30px); font-weight: 700; line-height: 1.3; letter-spacing: -.025em; }\n.ps-verdict-tag { display: inline-flex; align-items: center; padding: 2px 5px; border: 1px solid color-mix(in srgb, var(--ps-bg) 50%, transparent); border-radius: 5px; font-family: var(--ps-sans); font-size: 8.5px; font-weight: 600; line-height: 1.2; letter-spacing: .04em; }\n.ps-verdict-tag.is-keep { border-color: transparent; background: var(--ps-bg); color: var(--ps-fg); }\n.ps-verdict-name { overflow-wrap: anywhere; }\n.ps-verdict-drop { opacity: .82; font-weight: 500; text-decoration-thickness: 1px; }\n.ps-verdict-arrow { display: inline-flex; opacity: .5; }\n.ps-verdict-body { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr); gap: 19px; padding-top: 12px; border-top: 1px solid color-mix(in srgb, var(--ps-bg) 18%, transparent); }\n.ps-verdict h3 { margin: 0 0 6px; font-family: var(--ps-sans); font-size: 10px; font-weight: 600; line-height: 1.5; letter-spacing: .01em; }\n.ps-reasons ol { display: flex; flex-direction: column; gap: 6px; margin: 0; padding: 0; list-style: none; }\n.ps-reasons li { display: flex; align-items: flex-start; gap: 7px; font-size: 10.5px; line-height: 1.65; color: color-mix(in srgb, var(--ps-bg) 83%, var(--ps-fg)); }\n.ps-reason-no { flex: none; padding-top: 2px; font-family: var(--ps-mono); font-size: 8px; line-height: 1.4; color: color-mix(in srgb, var(--ps-bg) 57%, var(--ps-fg)); }\n.ps-why-grid { display: flex; flex-direction: column; gap: 7px; }\n.ps-why { padding: 8px 10px; border: 1px solid color-mix(in srgb, var(--ps-bg) 15%, transparent); border-radius: 9px; background: color-mix(in srgb, var(--ps-bg) 5%, transparent); }\n.ps-why h3 { display: flex; align-items: center; gap: 5px; margin-bottom: 2px; }\n.ps-why p { font-size: 10px; line-height: 1.65; color: color-mix(in srgb, var(--ps-bg) 78%, var(--ps-fg)); }\n.ps-caveat { position: relative; z-index: 1; display: flex; align-items: flex-start; gap: 6px; margin-top: 12px; padding-top: 10px; border-top: 1px solid color-mix(in srgb, var(--ps-bg) 18%, transparent); font-size: 10px; line-height: 1.65; color: color-mix(in srgb, var(--ps-bg) 78%, var(--ps-fg)); }\n.ps-caveat .ps-icon { flex: none; margin-top: 2px; opacity: .8; }\n.ps-caveat strong { color: var(--ps-bg); }\n.ps-verdict-actions { position: relative; z-index: 1; display: flex; flex-wrap: wrap; gap: 7px; margin-top: 11px; }\n.ps-verdict .ps-btn-primary { background: var(--ps-bg); color: var(--ps-fg); }\n.ps-verdict .ps-btn-primary:hover:not(:disabled) { background: color-mix(in srgb, var(--ps-bg) 88%, var(--ps-fg)); }\n.ps-verdict-note { position: relative; z-index: 1; margin-top: 8px; font-size: 9px; line-height: 1.5; color: color-mix(in srgb, var(--ps-bg) 55%, var(--ps-fg)); }\n\n/* Invalid cleanup */\n.ps-clear-card { width: 272px; }\n.ps-invalid-list { display: flex; flex-direction: column; gap: 10px; margin-bottom: 14px; }\n.ps-invalid-row { display: flex; align-items: flex-start; flex-wrap: wrap; gap: 12px; padding: 14px 16px; border: 1px solid color-mix(in srgb, var(--ps-error) 30%, var(--ps-border)); border-radius: 13px; background: color-mix(in srgb, var(--ps-error) 4%, var(--ps-surface)); box-shadow: inset 3px 0 0 var(--ps-error); }\n.ps-invalid-copy { flex: 1; min-width: 220px; }\n.ps-invalid-name-line { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; }\n.ps-invalid-name-line h3 { font-size: 14px; font-weight: 650; line-height: 1.4; letter-spacing: -.01em; overflow-wrap: anywhere; }\n.ps-invalid-intro { margin-top: 2px; font-size: 10.5px; line-height: 1.55; color: var(--ps-muted); }\n.ps-invalid-error { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; margin-top: 6px; font-size: 10.5px; line-height: 1.5; color: var(--ps-error-ink); }\n.ps-invalid-error code { padding: 2px 5px; border-radius: 4px; background: color-mix(in srgb, var(--ps-error) 8%, transparent); font-family: var(--ps-mono); font-size: 8px; line-height: 1.35; }\n.ps-invalid-actions { display: flex; flex: none; flex-wrap: wrap; align-items: center; gap: 6px; }\n.ps-invalid-note { display: flex; align-items: flex-start; gap: 6px; padding: 10px 12px; border: 1px solid var(--ps-border); border-radius: 10px; background: var(--ps-surface); font-size: 10px; line-height: 1.65; color: var(--ps-muted); }\n.ps-invalid-note .ps-icon { flex: none; margin-top: 1px; }\n.ps-footer { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px 12px; margin-top: 18px; padding-top: 13px; border-top: 1px solid var(--ps-border); font-size: 9.5px; line-height: 1.6; color: var(--ps-muted); }\n.ps-footer-right { font-family: var(--ps-mono); font-size: 8.5px; letter-spacing: .04em; }\n\n/* Dialogs */\n.ps-dialog { width: min(780px, calc(100vw - 28px)); max-height: min(88vh, 900px); padding: 0; border: 1px solid var(--ps-border); border-radius: 18px; background: var(--ps-surface); color: var(--ps-fg); font-family: var(--ps-sans); font-size: 14px; line-height: 1.55; box-shadow: 0 24px 90px rgba(0, 0, 0, .34); overflow: hidden; }\n.ps-dialog::backdrop { background: rgba(12, 14, 18, .44); backdrop-filter: blur(2px); }\n.ps-dialog-inner { display: flex; flex-direction: column; max-height: inherit; min-height: 0; }\n.ps-dialog-scroll { flex: 1; min-height: 0; overflow-y: auto; padding: 22px 24px 18px; }\n.ps-install-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; margin-bottom: 12px; }\n.ps-dialog-title { margin: 2px 0 6px; font-family: var(--ps-serif); font-size: 23px; font-weight: 700; line-height: 1.3; letter-spacing: -.02em; overflow-wrap: anywhere; }\n.ps-dialog-title-lg { font-size: 31px; margin-bottom: 5px; }\n.ps-dialog-text { font-size: 11px; line-height: 1.7; color: var(--ps-muted); }\n.ps-demo-note { display: flex; align-items: flex-start; gap: 5px; margin-top: 8px; padding-top: 8px; border-top: 1px dashed var(--ps-border); font-size: 10px; line-height: 1.55; color: var(--ps-muted); }\n.ps-demo-note .ps-icon { margin-top: 2px; color: var(--ps-muted); }\n.ps-dialog-close { flex: none; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; padding: 0; border: 1px solid var(--ps-border); border-radius: 50%; background: var(--ps-surface); color: var(--ps-muted); }\n.ps-dialog-close:hover { background: var(--ps-surface2); color: var(--ps-fg); }\n.ps-localize-hint { display: flex; align-items: flex-start; gap: 7px; padding: 9px 11px; border: 1px solid color-mix(in srgb, var(--ps-success) 24%, var(--ps-border)); border-radius: 10px; background: color-mix(in srgb, var(--ps-success) 6%, var(--ps-surface)); font-size: 10px; line-height: 1.65; color: var(--ps-muted); }\n.ps-localize-hint .ps-icon { flex: none; margin-top: 2px; color: var(--ps-success-ink); }\n.ps-receipt { display: flex; align-items: flex-start; gap: 9px; margin-top: 10px; padding: 9px 11px; border-radius: 10px; background: var(--ps-fg); color: var(--ps-bg); }\n.ps-receipt-check { flex: none; width: 25px; height: 25px; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: var(--ps-bg); color: var(--ps-fg); }\n.ps-receipt-copy { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }\n.ps-receipt-copy strong { font-size: 11.5px; line-height: 1.5; }\n.ps-receipt-copy span { font-size: 9.5px; line-height: 1.6; color: color-mix(in srgb, var(--ps-bg) 76%, var(--ps-fg)); }\n.ps-receipt-link { flex: none; align-self: center; color: var(--ps-bg); font-size: 10px; }\n.ps-receipt-link:hover { color: var(--ps-bg); }\n.ps-install-tools { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin: 13px 0 11px; }\n.ps-install-search { flex: 1; width: auto; max-width: 420px; min-width: 220px; height: 34px; }\n.ps-install-count { flex: none; font-size: 10px; color: var(--ps-muted); }\n.ps-install-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 11px; }\n.ps-catalog-card { display: flex; flex-direction: column; gap: 10px; min-width: 0; padding: 13px 13px 11px; border: 1px solid var(--ps-border); border-radius: 12px; background: var(--ps-surface); }\n.ps-catalog-card.is-busy { border-color: color-mix(in srgb, var(--ps-accent) 55%, var(--ps-border)); }\n.ps-catalog-head { display: flex; align-items: center; gap: 9px; }\n.ps-catalog-copy { min-width: 0; }\n.ps-catalog-name { font-size: 13px; font-weight: 650; line-height: 1.35; overflow-wrap: anywhere; }\n.ps-catalog-meta { margin-top: 1px; font-family: var(--ps-mono); font-size: 8.5px; line-height: 1.5; color: var(--ps-muted); }\n.ps-catalog-localize { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 5px; font-size: 9.5px; line-height: 1.65; color: var(--ps-muted); }\n.ps-catalog-native { color: var(--ps-muted); }\n.ps-localize-tag { padding: 2px 5px; border: 1px solid color-mix(in srgb, var(--ps-warn) 28%, var(--ps-border)); border-radius: 4px; background: color-mix(in srgb, var(--ps-warn) 8%, var(--ps-surface)); color: var(--ps-warn-ink); font-size: 8.5px; line-height: 1.3; white-space: nowrap; }\n.ps-catalog-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: auto; }\n.ps-catalog-category { font-size: 9.5px; color: var(--ps-muted); }\n.ps-install-empty { padding: 38px 12px; text-align: center; font-size: 11px; color: var(--ps-muted); }\n.ps-dialog-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px 12px; flex-wrap: wrap; padding: 10px 24px; border-top: 1px solid var(--ps-border); background: var(--ps-surface2); font-size: 9px; line-height: 1.5; color: var(--ps-muted); }\n.ps-dialog-foot-right { display: inline-flex; align-items: center; gap: 4px; }\n.ps-confirm { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 13px; padding: 22px 23px 18px; }\n.ps-confirm-icon { flex: none; width: 41px; height: 41px; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: color-mix(in srgb, var(--ps-accent) 11%, var(--ps-surface)); color: var(--ps-accent); }\n.ps-confirm-icon.is-danger { background: color-mix(in srgb, var(--ps-error) 11%, var(--ps-surface)); color: var(--ps-error-ink); }\n.ps-confirm-copy { flex: 1; min-width: 230px; }\n.ps-confirm-copy .ps-eyebrow { margin-bottom: 5px; }\n.ps-confirm .ps-dialog-title { font-size: 22px; margin-bottom: 5px; }\n.ps-confirm .ps-dialog-text { font-size: 11.5px; }\n.ps-dialog-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 7px; width: 100%; }\n.ps-toast { position: fixed; left: 50%; bottom: 22px; z-index: 80; display: flex; align-items: center; gap: 8px; max-width: min(88vw, 560px); padding: 10px 13px; border-radius: 12px; background: var(--ps-fg); color: var(--ps-bg); transform: translateX(-50%); box-shadow: 0 12px 40px rgba(0, 0, 0, .28); }\n.ps-toast-text { font-size: 10.5px; line-height: 1.5; }\n.ps-toast-undo { flex: none; margin-left: 4px; padding: 3px 8px; border: 1px solid color-mix(in srgb, var(--ps-bg) 36%, transparent); border-radius: 6px; background: transparent; color: var(--ps-bg); font-size: 10px; font-weight: 600; }\n.ps-toast-undo:hover { background: color-mix(in srgb, var(--ps-bg) 12%, transparent); }\n\n@media (prefers-reduced-motion: no-preference) {\n  .ps-view { animation: ps-rise .22s ease-out; }\n  .ps-card { transition: border-color .15s ease, box-shadow .15s ease, transform .15s ease; }\n  .ps-card:hover { box-shadow: 0 6px 22px rgba(0, 0, 0, .1); transform: translateY(-1px); }\n  .ps-card.is-invalid:hover { box-shadow: inset 3px 0 0 var(--ps-error), 0 6px 22px rgba(0, 0, 0, .1); }\n}\n@keyframes ps-rise { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }\n\n@media (max-width: 900px) {\n  .ps-detail-layout { grid-template-columns: minmax(0, 1fr); }\n  .ps-detail-side { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; }\n  .ps-manage { grid-column: 1 / -1; }\n}\n@media (max-width: 860px) {\n  .ps-hero { flex-direction: column; align-items: flex-start; gap: 13px; }\n  .ps-suggest { width: 100%; max-width: 560px; }\n  .ps-grid { grid-template-columns: minmax(0, 1fr); }\n  .ps-review-head { flex-direction: column; align-items: flex-start; gap: 12px; }\n  .ps-principle { width: 100%; padding: 10px 0 0; border: 0; border-top: 1px solid var(--ps-border); }\n  .ps-board { grid-template-columns: 1fr; }\n  .ps-board-col { border-left: 0; border-top: 1px solid var(--ps-border); }\n  .ps-board-col:first-child { border-top: 0; }\n  .ps-verdict-body { grid-template-columns: 1fr; gap: 13px; }\n  .ps-install-grid { grid-template-columns: 1fr; }\n}\n@media (max-width: 720px) {\n  .ps-shell { padding-left: 18px; padding-right: 18px; }\n  .ps-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n  .ps-stat:nth-child(3) { padding-left: 0; border-left: 0; }\n  .ps-stat:nth-child(n + 3) { border-top: 1px solid var(--ps-border); }\n  .ps-main-search { order: 5; width: 100%; margin-left: 0; }\n  .ps-demo-pill { padding: 1px 6px; font-size: 9.5px; }\n  .ps-top-cta { margin-left: auto; }\n  .ps-detail-side { display: flex; }\n  .ps-features { grid-template-columns: 1fr; }\n  .ps-versus { display: flex; flex-direction: column; align-items: stretch; }\n  .ps-vs { margin: -2px auto; }\n  .ps-clear-card { width: 100%; max-width: 560px; }\n  .ps-tab { padding: 6px 7px; }\n  .ps-dialog-title-lg { font-size: 26px; }\n  .ps-receipt { flex-wrap: wrap; }\n  .ps-receipt-link { align-self: flex-start; margin-left: 34px; }\n}\n@media (max-width: 480px) {\n  .ps-shell { padding-left: 13px; padding-right: 13px; padding-bottom: 22px; }\n  .ps-topbar { gap: 7px; padding-bottom: 17px; }\n  .ps-top-cta { padding: 0 10px; }\n  .ps-h1 { font-size: 36px; }\n  .ps-suggest, .ps-clear-card { padding: 14px 15px 13px; }\n  .ps-card { padding: 13px 14px 12px; }\n  .ps-panel { padding: 16px 17px; }\n  .ps-case { padding: 14px 13px 15px; }\n  .ps-review-tab { padding: 7px 9px; gap: 5px; font-size: 10px; }\n  .ps-verdict { padding: 15px 14px 12px; }\n  .ps-dialog-scroll { padding: 17px 15px 15px; }\n  .ps-dialog-foot { padding: 9px 15px; }\n  .ps-confirm { padding: 17px 16px 14px; }\n  .ps-invalid-row { padding: 12px 13px; }\n  .ps-invalid-actions { width: 100%; justify-content: flex-end; }\n  .ps-intro-text { font-size: 12px; }\n  .ps-kbd { display: none; }\n}\n\n/* Real plugin-manager mode */\n.ps-tile-img { background: var(--ps-surface2); border: 1px solid var(--ps-border); overflow: hidden; }\n.ps-tile-img img { display: block; width: 70%; height: 70%; object-fit: contain; }\n.ps-badge-muted { color: var(--ps-muted); background: var(--ps-surface2); border-color: var(--ps-border); }\n.ps-status-ok { color: var(--ps-success-ink); background: color-mix(in srgb, var(--ps-success) 9%, var(--ps-surface)); border-color: color-mix(in srgb, var(--ps-success) 26%, var(--ps-border)); }\n.ps-status-bad { color: var(--ps-error-ink); background: color-mix(in srgb, var(--ps-error) 9%, var(--ps-surface)); border-color: color-mix(in srgb, var(--ps-error) 27%, var(--ps-border)); }\n.ps-status-muted { color: var(--ps-muted); }\n.ps-spec-panel { margin: 12px 0 4px; padding: 12px 13px; border: 1px solid var(--ps-border); border-radius: 12px; background: var(--ps-surface2); }\n.ps-spec-row { display: flex; gap: 7px; flex-wrap: wrap; align-items: center; }\n.ps-spec-input { flex: 1; min-width: 220px; height: 34px; padding: 0 10px; border: 1px solid var(--ps-border); border-radius: 8px; background: var(--ps-surface); font-size: 11.5px; outline: 0; }\n.ps-spec-input:focus { border-color: color-mix(in srgb, var(--ps-accent) 48%, var(--ps-border2)); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ps-accent) 12%, transparent); }\n.ps-spec-result { margin-top: 9px; padding: 10px 11px; border: 1px solid var(--ps-border); border-radius: 9px; background: var(--ps-surface); font-size: 10.5px; line-height: 1.65; color: var(--ps-muted); }\n.ps-spec-result strong { display: block; color: var(--ps-fg); font-size: 11.5px; line-height: 1.5; overflow-wrap: anywhere; }\n.ps-spec-result.is-bad { border-color: color-mix(in srgb, var(--ps-error) 30%, var(--ps-border)); background: color-mix(in srgb, var(--ps-error) 4%, var(--ps-surface)); color: var(--ps-error-ink); }\n.ps-spec-result.is-bad strong { color: var(--ps-error-ink); }\n.ps-spec-result.is-good { border-color: color-mix(in srgb, var(--ps-success) 30%, var(--ps-border)); background: color-mix(in srgb, var(--ps-success) 4%, var(--ps-surface)); }\n.ps-spec-result code { font-family: var(--ps-mono); font-size: 9px; overflow-wrap: anywhere; }\n.ps-rowlist { display: flex; flex-direction: column; gap: 7px; margin-top: 11px; }\n.ps-rowitem { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; padding: 8px 10px; border: 1px solid var(--ps-border); border-radius: 9px; background: color-mix(in srgb, var(--ps-surface2) 52%, var(--ps-surface)); }\n.ps-rowitem-copy { min-width: 0; display: flex; flex-direction: column; gap: 2px; }\n.ps-rowitem-name { font-size: 11px; font-weight: 600; line-height: 1.45; overflow-wrap: anywhere; }\n.ps-rowitem-mod { font-family: var(--ps-mono); font-size: 8.5px; line-height: 1.5; color: var(--ps-muted); overflow-wrap: anywhere; }\n.ps-rowitem-status { flex: none; font-size: 9.5px; }\n.ps-detail-actions { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 10px; }\n.ps-root .ps-chips-list { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; }\n";
    const ZH_COPY = {"@deepseek-ai/dsh-base":{"chineseName":"核心底座","introZh":"提供 DSH 核心运行能力"},"@deepseek-ai/dsh-web-app":{"chineseName":"Web 应用运行支持","introZh":"提供网页界面与浏览器能力"},"@deepseek-ai/dsh-desktop-host":{"chineseName":"桌面宿主","introZh":"提供桌面应用的宿主进程"},"billion-context":{"chineseName":"亿级上下文","introZh":"压缩上下文，节省令牌用量"},"dsh-router-standard":{"chineseName":"标准路由","introZh":"按需逐步开放工具调用"},"@nanmicoder/dsh-agent-teams":{"chineseName":"智能体团队","introZh":"多智能体组队协作与任务管理"},"dsh-xiaoding-preset":{"chineseName":"小丁助理","introZh":"中文个人助理与扩展工具预设"},"@deepseek-ai/dsh-experimental-voice-input-bundle":{"chineseName":"语音输入","introZh":"用语音代替键盘输入"},"dshmarket":{"chineseName":"插件市场","introZh":"浏览、搜索并安装社区插件"},"dsh-macos27-theme":{"chineseName":"macOS 27 玻璃主题","introZh":"液态玻璃风格的界面主题"},"dsh-plugin-stack":{"chineseName":"我的插件","introZh":"查看并管理已安装插件"},"@memef1f1y/dsh-plugin-tts":{"chineseName":"消息朗读","introZh":"自动朗读消息与选中文本"},"@zilliz/memsearch-dsh":{"chineseName":"记忆搜索","introZh":"跨会话保存并召回长期记忆"},"dsh-better-sidebar":{"chineseName":"增强侧边栏","introZh":"增强侧边栏与底部工作台"},"dsh-builtin-browser":{"chineseName":"内置浏览器","introZh":"在侧边栏浏览网页并引用"},"cc-safety-net":{"chineseName":"安全防护","introZh":"拦截危险命令与敏感文件访问"},"dsh-context":{"chineseName":"上下文洞察","introZh":"查看上下文构成与用量趋势"},"@deepseek-ai/dsh-acp-app":{"chineseName":"ACP 运行配置","introZh":"通过 JSON-RPC 自动执行任务"},"@deepseek-ai/dsh-experimental-inspector-profile":{"chineseName":"开发者工具","introZh":"检查原始会话与聊天节点"},"@deepseek-ai/dsh-headless":{"chineseName":"无界面运行配置","introZh":"无界面运行一次任务"},"@deepseek-ai/dsh-sdk-app":{"chineseName":"SDK 运行配置","introZh":"通过标准输入输出调用 DSH"},"@deepseek-ai/dsh-sdk-minimal":{"chineseName":"精简 SDK","introZh":"精简的 SDK 运行环境"},"@deepseek-ai/dsh-sdk-preset":{"chineseName":"SDK 预设","introZh":"SDK 版智能助手预设集"},"@deepseek-ai/dsh-read-aloud-bundle":{"chineseName":"语音朗读","introZh":"朗读助手回复内容"},"@deepseek-ai/dsh-experimental-auto-review":{"chineseName":"自动授权审查","introZh":"自动审查工具调用权限"},"@deepseek-ai/dsh-experimental-cot-translation-bundle":{"chineseName":"思考过程机器翻译","introZh":"翻译展开的推理过程"},"@deepseek-ai/dsh-experimental-badge-skill-bundle":{"chineseName":"DSH 徽章技能","introZh":"给产出添加 dsh 标识"},"@deepseek-ai/dsh-experimental-ralph-bundle":{"chineseName":"Ralph 循环","introZh":"用新代理重复执行任务"},"@deepseek-ai/dsh-experimental-session-titles-bundle":{"chineseName":"随对话更新的标题","introZh":"随新消息刷新会话标题"},"@deepseek-ai/dsh-experimental-terminal-bundle":{"chineseName":"持久终端","introZh":"在侧栏运行可观看的终端"},"@deepseek-ai/dsh-experimental-liveshare":{"chineseName":"LiveShare 会话分享","introZh":"通过中继共享当前会话"},"@deepseek-ai/dsh-experimental-session-search":{"chineseName":"会话搜索","introZh":"搜索并阅读历史会话"},"@deepseek-ai/dsh-experimental-tool-worktree":{"chineseName":"Git 工作树","introZh":"创建并进入新的 Git 工作树"},"@deepseek-ai/dsh-cua-mcp":{"chineseName":"自动电脑操作 MCP 服务器","introZh":"把电脑操控能力开放给外部代理"},"@deepseek-ai/dsh-timeline":{"chineseName":"时间线","introZh":"用任务树和时间线跟踪进度"},"@deepseek-ai/dsh-experimental-plugin-market-bundle":{"chineseName":"自定义插件索引","introZh":"从自定义插件索引发现并安装"},"@deepseek-ai/dsh-experimental-forge-bundle":{"chineseName":"变更请求与工作树","introZh":"查看代码变更并创建工作树"},"@deepseek-ai/dsh-client-ui-connectors":{"chineseName":"连接器","introZh":"管理官方连接器与 MCP 服务"},"@deepseek-ai/dsh-office-frame-forwarding-bundle":{"chineseName":"Office 只读预览","introZh":"在桌面端只读预览 Office 文件"},"@deepseek-ai/dsh-session-auto-resume":{"chineseName":"会话续跑","introZh":"重启后自动续开会话"},"@deepseek-ai/dsh-client-ui-exec-host":{"chineseName":"主机","introZh":"选择会话的执行主机与目录"},"@deepseek-ai/dsh-subagent-claude-code":{"chineseName":"Claude 子代理","introZh":"调用 Claude Code 作为子代理"},"@deepseek-ai/dsh-subagent-codex":{"chineseName":"Codex 子代理","introZh":"调用 Codex 作为子代理"}};
    const NS = 'dsh-plugin-stack';
    const SELF = 'dsh-macos27-theme';
    const PREF_KEY = 'dsh-plugin-stack.prefs.v2';

    const FILTERS = [
      ['all', '全部'],
      ['updates', '可更新'],
      ['latest', '已是最新'],
      ['disabled', '已停用'],
      ['invalid', '异常'],
    ];
    const TILE_TONES = ['#e9e6df', '#e6efe8', '#f1e8de', '#e9eaf6', '#f3e5ea', '#e4eff2'];
    const INSPECT_PROBLEM = {
      'invalid-spec': '地址格式无效',
      'already-installed': '这个包已经安装',
      'not-found': 'registry 里找不到这个包',
      'not-a-package': '不是一个 npm 包',
      'not-a-bundle': '没有声明 DSH 组合包',
      'network': '访问 registry 的网络失败',
      'unknown': '未知错误',
    };

    const ICONS = {
      layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
      search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
      plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
      refresh: '<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/>',
      arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
      arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
      arrowUp: '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
      trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/>',
      check: '<path d="M20 6 9 17l-5-5"/>',
      x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
      info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
      shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
      clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
      download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
      alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
      power: '<path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><path d="M12 2v10"/>',
      package: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    };

    const pad2 = (n) => String(n).padStart(2, '0');
    const sleep = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

    function PsIcon(props) {
      const style = props.style ? Object.assign({ width: props.size || 18, height: props.size || 18 }, props.style) : { width: props.size || 18, height: props.size || 18 };
      return h('span', {
        className: 'ps-icon' + (props.className ? ' ' + props.className : ''),
        'aria-hidden': 'true',
        style,
        dangerouslySetInnerHTML: { __html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[props.name] || ICONS.info) + '</svg>' },
      });
    }

    function pickText(value) {
      if (typeof value === 'string') return value;
      if (value && typeof value === 'object') {
        const keys = Object.keys(value);
        const zh = keys.find((key) => /^zh/i.test(key) && typeof value[key] === 'string' && value[key]);
        if (zh) return value[zh];
        if (typeof value.en === 'string' && value.en) return value.en;
        for (const key of keys) if (typeof value[key] === 'string' && value[key]) return value[key];
      }
      return '';
    }

    function zhCopyOf(bundle) {
      if (!bundle || typeof bundle.name !== 'string') return null;
      const copy = ZH_COPY[bundle.name];
      return copy && copy.chineseName && copy.introZh ? copy : null;
    }

    function hasCjk(value) {
      return /[\u3400-\u9fff]/.test(String(value || ''));
    }

    function baseTitleOf(bundle) {
      return pickText(bundle.meta && bundle.meta.title) || bundle.name;
    }

    function titleOf(bundle) {
      const base = baseTitleOf(bundle);
      const copy = zhCopyOf(bundle);
      if (!copy || hasCjk(base)) return base;
      return base + ' ' + copy.chineseName;
    }

    function descOf(bundle) {
      return pickText(bundle.meta && bundle.meta.description) || bundle.description || '';
    }

    function introOf(bundle) {
      const copy = zhCopyOf(bundle);
      return copy ? copy.introZh : descOf(bundle);
    }

    function tileTone(name) {
      let hash = 0;
      for (let i = 0; i < String(name).length; i += 1) hash = (hash * 31 + String(name).charCodeAt(i)) >>> 0;
      return TILE_TONES[hash % TILE_TONES.length];
    }

    function fmtDate(value) {
      if (!value) return '—';
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return '—';
      return date.getFullYear() + '.' + pad2(date.getMonth() + 1) + '.' + pad2(date.getDate());
    }

    function fmtChecked(timestamp) {
      if (!timestamp) return '尚未检查';
      const date = new Date(timestamp);
      if (Number.isNaN(date.getTime())) return '尚未检查';
      const now = new Date();
      const time = pad2(date.getHours()) + ':' + pad2(date.getMinutes());
      if (date.toDateString() === now.toDateString()) return '今天 ' + time;
      return pad2(date.getMonth() + 1) + '月' + date.getDate() + '日 ' + time;
    }

    function formatError(error) {
      if (!error) return '未知错误';
      if (typeof error === 'string') return error;
      if (typeof error.message === 'string' && error.message) return error.message;
      try { return JSON.stringify(error); } catch (inner) { return String(error); }
    }

    function issueText(issue) {
      if (!issue) return '';
      return String(issue.code || 'ERROR') + (issue.diagnostic ? '：' + issue.diagnostic : '');
    }

    function changeSummary(result) {
      if (!result) return '完成';
      if (result.error) return '失败（' + issueText(result.error) + '）';
      if (result.changed === false) return '没有变更';
      switch (result.application) {
        case 'applied': return '已生效';
        case 'restart-required': return '已保存，重启 DSH 后生效' + (result.restartReason ? '（' + result.restartReason + '）' : '');
        case 'overridden': return '已保存，但被更高优先级的配置覆盖';
        case 'failed': return '已保存但未生效，请查看左侧「插件」页中的诊断';
        case 'cancelled': return '已取消';
        default: return result.application ? String(result.application) : '完成';
      }
    }

    async function unwrapRemote(call) {
      const answer = await call;
      if (answer && typeof answer === 'object' && answer.ok === false) {
        const info = answer.error || {};
        const message = typeof info.message === 'string' && info.message ? info.message : formatError(info);
        const failure = new Error(message);
        if (info.code) failure.code = info.code;
        throw failure;
      }
      if (answer && typeof answer === 'object' && answer.ok === true) return answer.value;
      return answer;
    }

    function phaseLabel(phase) {
      switch (phase) {
        case 'active': return '运行中';
        case 'failed': return '启动失败';
        case 'loading': return '加载中';
        case 'pending': return '等待启动';
        case 'unloading': return '卸载中';
        case null:
        case undefined: return '未挂载';
        default: return String(phase);
      }
    }

    function availabilityLabel(bundle) {
      if (bundle.availability === 'installation') return '随 DSH 安装';
      if (bundle.availability === 'profile') return 'Profile 依赖';
      return '未安装';
    }

    function issuesOf(bundle, pluginByEntry) {
      const failed = [];
      for (const row of bundle.rows || []) {
        if (!row.entryId) continue;
        const entry = pluginByEntry.get(row.entryId);
        if (entry && entry.fiberPhase === 'failed') failed.push(entry);
      }
      return { error: bundle.error || null, failed };
    }

    function Tile(props) {
      const bundle = props.bundle;
      const size = props.size === 'large' ? 58 : 46;
      const icon = bundle.meta && bundle.meta.icon;
      if (icon) {
        return h('span', { className: 'ps-tile ps-tile-img' + (props.size === 'large' ? ' ps-tile-large' : ''), style: { width: size, height: size } },
          h('img', { src: icon, alt: '', width: size - 16, height: size - 16 }));
      }
      return h('span', { className: 'ps-tile' + (props.size === 'large' ? ' ps-tile-large' : ''), style: { background: tileTone(bundle.name), width: size, height: size } },
        h(PsIcon, { name: 'package', size: props.size === 'large' ? 28 : 23 }));
    }

    function EmptyState(props) {
      return h('div', { className: 'ps-empty' },
        h('span', { className: 'ps-empty-mark' }, h(PsIcon, { name: props.icon || 'layers', size: 24 })),
        h('h2', { className: 'ps-empty-title' }, props.title),
        h('p', { className: 'ps-empty-copy' }, props.copy),
        props.action || null);
    }

    function Dialog(props) {
      const ref = useRef(null);
      useEffect(() => {
        const element = ref.current;
        if (element && !element.open) {
          try { element.showModal(); } catch (error) { /* a detached dialog cannot open */ }
        }
        return () => { if (element && element.open) element.close(); };
      }, []);
      return h('dialog', {
        ref,
        className: 'ps-dialog',
        'aria-modal': 'true',
        'aria-labelledby': props.labelledBy,
        onCancel: (event) => { event.preventDefault(); props.onClose(); },
        onClick: (event) => { if (event.target === event.currentTarget) props.onClose(); },
      }, h('div', { className: 'ps-dialog-inner' }, props.children));
    }

    function ConfirmDialog(props) {
      const modal = props.modal;
      return h(Dialog, { labelledBy: 'ps-confirm-title', onClose: props.onClose },
        h('div', { className: 'ps-dialog-body ps-confirm' },
          h('div', { className: 'ps-confirm-icon' + (modal.tone === 'danger' ? ' is-danger' : '') }, h(PsIcon, { name: modal.tone === 'danger' ? 'trash' : 'info', size: 20 })),
          h('div', { className: 'ps-confirm-copy' },
            h('p', { className: 'ps-eyebrow' }, modal.eyebrow || '确认操作'),
            h('h2', { id: 'ps-confirm-title', className: 'ps-dialog-title' }, modal.title),
            h('p', { className: 'ps-dialog-text' }, modal.copy),
            modal.note ? h('p', { className: 'ps-demo-note' }, h(PsIcon, { name: 'shield', size: 13 }), modal.note) : null),
          h('div', { className: 'ps-dialog-actions' },
            h('button', { type: 'button', className: 'ps-btn ps-btn-ghost', onClick: props.onClose }, '取消'),
            h('button', { type: 'button', className: 'ps-btn ' + (modal.tone === 'danger' ? 'ps-btn-danger' : 'ps-btn-primary'), onClick: props.onConfirm }, modal.confirmLabel || '确认'))));
    }

    function InstallDialog(props) {
      const pm = props.pm;
      const available = props.available || [];
      const [query, setQuery] = useState('');
      const [spec, setSpec] = useState('');
      const [lastSpec, setLastSpec] = useState(null);
      const [inspection, setInspection] = useState(null);
      const [inspecting, setInspecting] = useState(false);
      const [inspectError, setInspectError] = useState(null);
      const [installing, setInstalling] = useState(null);
      const [receipt, setReceipt] = useState(null);
      const [error, setError] = useState(null);
      const searchInput = useRef(null);

      useEffect(() => {
        const timer = window.setTimeout(() => { if (searchInput.current) searchInput.current.focus(); }, 60);
        return () => window.clearTimeout(timer);
      }, []);

      const needle = query.trim().toLowerCase();
      const shown = available.filter((bundle) => !needle || [titleOf(bundle), bundle.name, descOf(bundle), introOf(bundle)].join(' ').toLowerCase().includes(needle));

      async function runInspect() {
        const value = spec.trim();
        if (!value || inspecting || installing) return;
        setInspecting(true); setInspection(null); setInspectError(null); setError(null); setReceipt(null);
        try {
          const result = await unwrapRemote(pm.inspect(value, {}));
          setInspection(result);
        } catch (err) {
          setInspectError(formatError(err));
        } finally {
          setInspecting(false);
        }
      }

      async function runInstall(targetSpec, label, options) {
        if (installing || !targetSpec) return;
        const requestId = (window.crypto && typeof window.crypto.randomUUID === 'function')
          ? window.crypto.randomUUID()
          : ('ps-' + Date.now() + '-' + Math.random().toString(36).slice(2));
        setInstalling({ label, spec: targetSpec, requestId });
        setError(null); setReceipt(null);
        setLastSpec(targetSpec);
        try {
          const result = await unwrapRemote(pm.installBundle(targetSpec, Object.assign({ requestId }, options || {})));
          setReceipt(result);
          if (result && result.application === 'applied' && !result.error) setInspection(null);
          props.onChanged();
        } catch (err) {
          setError(formatError(err));
        } finally {
          setInstalling(null);
        }
      }

      async function cancelInstall() {
        if (!installing) return;
        try { await unwrapRemote(pm.cancelInstall(installing.requestId)); }
        catch (err) { setError(formatError(err)); }
      }

      async function approveBuilds() {
        if (!receipt || !receipt.pendingBuilds || !receipt.pendingBuilds.length || installing || !lastSpec) return;
        await runInstall(lastSpec, '批准构建脚本并重试', { approvedBuilds: receipt.pendingBuilds });
      }

      const receiptHealthy = receipt && !receipt.error && (receipt.application === 'applied' || receipt.application === 'restart-required');

      function renderReceipt() {
        if (!receipt || !receiptHealthy) return null;
        const name = receipt.bundle || lastSpec || '插件';
        return h('div', { className: 'ps-receipt', role: 'status' },
          h('span', { className: 'ps-receipt-check' }, h(PsIcon, { name: 'check', size: 17 })),
          h('div', { className: 'ps-receipt-copy' },
            h('strong', null, '已安装 ' + name + (receipt.version ? ' v' + receipt.version : '')),
            h('span', null, receipt.application === 'applied' ? '已写入 profile 并生效。' : '已写入 profile，重启 DSH 后生效。')));
      }

      function renderFailure() {
        if ((!receipt && !error) || receiptHealthy) return null;
        let detail = error || '';
        if (receipt) {
          if (receipt.error) detail = issueText(receipt.error);
          else if (receipt.application === 'cancelled') detail = '已取消，profile 已恢复。';
          else if (receipt.application === 'failed') detail = '已写入 profile，但应用失败；请查看左侧「插件」页的诊断。';
          else if (receipt.application === 'restart-required') detail = '重启 DSH 后生效。';
          else detail = '没有成功应用。';
        }
        const pending = receipt && Array.isArray(receipt.pendingBuilds) ? receipt.pendingBuilds : [];
        return h('div', { className: 'ps-spec-result is-bad', role: 'status' },
          h('strong', null, '安装未完成'),
          h('div', null, detail),
          pending.length ? h('div', null,
            h('div', null, 'pnpm 拦截了构建脚本：', h('code', null, pending.join(', '))),
            h('div', { style: { marginTop: '7px' } },
              h('button', { type: 'button', className: 'ps-btn ps-btn-danger-soft ps-btn-sm', disabled: Boolean(installing), onClick: approveBuilds }, installing ? '处理中…' : '允许这些构建脚本并重试'))) : null);
      }

      function renderInspection() {
        if (inspectError) return h('div', { className: 'ps-spec-result is-bad' }, '检查失败：' + inspectError);
        if (!inspection) return null;
        if (inspection.status !== 'accepted') {
          return h('div', { className: 'ps-spec-result is-bad' },
            h('strong', null, '不能安装：' + (INSPECT_PROBLEM[inspection.problem] || inspection.problem || '未知问题')),
            h('div', null, inspection.reason || ''));
        }
        const canInstall = inspection.bundle !== false;
        return h('div', { className: 'ps-spec-result ' + (canInstall ? 'is-good' : 'is-bad') },
          h('strong', null, (inspection.name || spec.trim()) + (inspection.version ? ' v' + inspection.version : '')),
          inspection.description ? h('div', null, inspection.description) : null,
          h('div', null, '类型：' + (inspection.kind || 'unknown') + ' · ' +
            (inspection.bundle === true ? '声明了 DSH 组合包' : inspection.bundle === false ? '没有声明 DSH 组合包' : '安装后才知道是否为组合包') +
            (inspection.registry ? ' · registry：' + inspection.registry : '')),
          canInstall ? h('div', { style: { marginTop: '8px' } },
            h('button', { type: 'button', className: 'ps-btn ps-btn-primary ps-btn-sm', disabled: Boolean(installing), onClick: () => runInstall(spec.trim(), inspection.name || spec.trim()) },
              h(PsIcon, { name: 'download', size: 14 }), installing ? '安装中…' : '安装这个包'))
            : h('div', { style: { marginTop: '6px' } }, '这个包没有 dsh.bundle 声明，不能作为 DSH 插件安装。'));
      }

      return h(Dialog, { labelledBy: 'ps-install-title', onClose: props.onClose },
        h('div', { className: 'ps-dialog-scroll' },
          h('div', { className: 'ps-install-head' },
            h('div', null,
              h('p', { className: 'ps-eyebrow' }, 'ADD PLUGINS / ' + pad2(available.length) + ' AVAILABLE'),
              h('h2', { id: 'ps-install-title', className: 'ps-dialog-title ps-dialog-title-lg' }, '给插件库添件新工具。'),
              h('p', { className: 'ps-dialog-text' }, '从官方按需目录一键安装，或输入 npm 包名 / Git 地址 / 本地目录，交给 DSH 插件管理器安装。安装会真实写入当前 profile。')),
            h('button', { type: 'button', className: 'ps-dialog-close', 'aria-label': '关闭获取插件窗口', onClick: props.onClose }, h(PsIcon, { name: 'x', size: 18 }))),
          installing ? h('div', { className: 'ps-localize-hint' },
            h(PsIcon, { name: 'download', size: 17 }),
            h('span', null, '正在安装 ' + installing.label + '，请稍候…'),
            h('button', { type: 'button', className: 'ps-btn ps-btn-ghost ps-btn-sm', onClick: cancelInstall }, '取消安装')) : null,
          renderReceipt(),
          renderFailure(),
          h('div', { className: 'ps-spec-panel' },
            h('p', { className: 'ps-eyebrow' }, 'INSTALL FROM SPEC'),
            h('p', { className: 'ps-dialog-text', style: { margin: '3px 0 8px' } }, '支持 npm 包名（可带 @版本）、GitHub / Git 地址、本地绝对路径与 tarball。先检查再安装，或直接安装已检查通过的包。'),
            h('div', { className: 'ps-spec-row' },
              h('input', {
                className: 'ps-spec-input', type: 'text', value: spec, placeholder: '例如 my-dsh-plugin 或 github:owner/repo',
                'aria-label': '包名或安装地址', onChange: (event) => { setSpec(event.target.value); setInspection(null); setInspectError(null); },
                onKeyDown: (event) => { if (event.key === 'Enter') { event.preventDefault(); runInspect(); } },
              }),
              h('button', { type: 'button', className: 'ps-btn ps-btn-ghost', disabled: !spec.trim() || inspecting || Boolean(installing), onClick: runInspect }, inspecting ? '检查中…' : '检查'),
              h('button', { type: 'button', className: 'ps-btn ps-btn-primary', disabled: !spec.trim() || inspecting || Boolean(installing), onClick: () => runInstall(spec.trim(), spec.trim()) }, h(PsIcon, { name: 'download', size: 15 }), installing ? '安装中…' : '直接安装')),
            renderInspection()),
          h('div', { className: 'ps-install-tools' },
            h('label', { className: 'ps-searchbox ps-install-search' },
              h(PsIcon, { name: 'search', size: 16 }),
              h('input', { ref: searchInput, type: 'text', value: query, onChange: (event) => setQuery(event.target.value), placeholder: '搜索官方按需插件', 'aria-label': '搜索官方按需插件' }),
              query ? h('button', { type: 'button', className: 'ps-search-clear', 'aria-label': '清除搜索', onClick: () => setQuery('') }, h(PsIcon, { name: 'x', size: 13 })) : null),
            h('span', { className: 'ps-install-count' }, shown.length + ' 个可安装')),
          shown.length ? h('div', { className: 'ps-install-grid' }, shown.map((bundle) => {
            const targetSpec = bundle.installTarget ? bundle.installTarget.spec : null;
            const busy = Boolean(installing) && installing.spec === targetSpec;
            return h('article', { key: bundle.name, className: 'ps-catalog-card' + (busy ? ' is-busy' : '') },
              h('div', { className: 'ps-catalog-head' },
                h(Tile, { bundle }),
                h('div', { className: 'ps-catalog-copy' },
                  h('div', { className: 'ps-catalog-name' }, titleOf(bundle)),
                  h('div', { className: 'ps-catalog-meta' }, (bundle.version ? 'v' + bundle.version + ' · ' : '') + bundle.name))),
              h('div', { className: 'ps-catalog-localize ps-catalog-native' }, introOf(bundle) || '官方按需插件'),
              h('div', { className: 'ps-catalog-foot' },
                h('span', { className: 'ps-catalog-category' }, bundle.official ? '官方按需' : '可安装'),
                h('button', {
                  type: 'button', className: 'ps-btn ps-btn-primary ps-btn-sm', disabled: Boolean(installing) || !targetSpec,
                  onClick: () => runInstall(targetSpec, titleOf(bundle)),
                }, busy ? h('span', { className: 'ps-spinner ps-spinner-light' }) : h(PsIcon, { name: 'download', size: 15 }), busy ? '安装中…' : '安装')));
          })) : h('div', { className: 'ps-install-empty' }, query ? '没有找到匹配的官方按需插件。' : '当前没有可一键安装的官方按需插件。'),
          error ? h('div', { className: 'ps-spec-result is-bad' }, h('strong', null, '调用失败'), h('div', null, error)) : null),
        h('div', { className: 'ps-dialog-foot' },
          h('span', null, '真实安装 · 由 DSH 插件管理器执行 pnpm 并应用 profile 变更'),
          h('span', { className: 'ps-dialog-foot-right' }, h(PsIcon, { name: 'shield', size: 13 }), '可能弹出构建脚本批准')));
    }

    function PluginStackPage(props) {
      const pm = props.pm;
      const [bundles, setBundles] = useState([]);
      const [plugins, setPlugins] = useState([]);
      const [loading, setLoading] = useState(true);
      const [refreshing, setRefreshing] = useState(false);
      const [loadError, setLoadError] = useState(null);
      const [loadedAt, setLoadedAt] = useState(null);
      const [versions, setVersions] = useState({});
      const [checking, setChecking] = useState(false);
      const [lastCheckedAt, setLastCheckedAt] = useState(null);
      const [autoCheck, setAutoCheck] = useState(() => {
        try { const raw = window.localStorage.getItem(PREF_KEY); if (raw) { const parsed = JSON.parse(raw); return parsed.autoCheck !== false; } } catch (error) { /* ignore */ }
        return true;
      });
      const [view, setView] = useState({ name: 'list' });
      const [filter, setFilter] = useState('all');
      const [query, setQuery] = useState('');
      const [sort, setSort] = useState('priority');
      const [modal, setModal] = useState(null);
      const [toast, setToast] = useState(null);
      const [busy, setBusy] = useState(null);
      const rootRef = useRef(null);
      const searchRef = useRef(null);
      const toastTimer = useRef(null);
      const autoTimer = useRef(null);
      const checkingRef = useRef(false);
      const bundlesRef = useRef(bundles);
      bundlesRef.current = bundles;

      useEffect(() => {
        try { window.localStorage.setItem(PREF_KEY, JSON.stringify({ autoCheck })); } catch (error) { /* ignore */ }
      }, [autoCheck]);

      useEffect(() => () => { window.clearTimeout(toastTimer.current); window.clearTimeout(autoTimer.current); }, []);

      const showToast = useCallback((text) => {
        window.clearTimeout(toastTimer.current);
        setToast({ id: Date.now(), text });
        toastTimer.current = window.setTimeout(() => setToast(null), 9000);
      }, []);

      const refresh = useCallback(async () => {
        setRefreshing(true);
        try {
          const [nextBundles, nextPlugins] = await Promise.all([unwrapRemote(pm.listBundles({})), unwrapRemote(pm.listPlugins())]);
          setBundles(Array.isArray(nextBundles) ? nextBundles : []);
          setPlugins(Array.isArray(nextPlugins) ? nextPlugins : []);
          setLoadError(null);
          setLoadedAt(Date.now());
        } catch (error) {
          setLoadError(formatError(error));
        } finally {
          setLoading(false);
          setRefreshing(false);
        }
      }, [pm]);

      useEffect(() => { refresh(); }, [refresh]);

      const library = useMemo(() => bundles.filter((bundle) => bundle.availability !== 'missing'), [bundles]);
      const available = useMemo(() => bundles.filter((bundle) => bundle.availability === 'missing' && bundle.installTarget && !bundle.installed), [bundles]);
      const pluginByEntry = useMemo(() => {
        const map = new Map();
        for (const plugin of plugins) map.set(plugin.entryId, plugin);
        return map;
      }, [plugins]);

      const analysis = useMemo(() => {
        const issuesByBundle = new Map();
        const invalidNames = new Set();
        const referencedEntries = new Set();
        for (const bundle of library) {
          for (const row of bundle.rows || []) if (row.entryId) referencedEntries.add(row.entryId);
          const issues = issuesOf(bundle, pluginByEntry);
          issuesByBundle.set(bundle.name, issues);
          if (issues.error || issues.failed.length) invalidNames.add(bundle.name);
        }
        const orphanFailed = plugins.filter((plugin) => plugin.fiberPhase === 'failed' && !referencedEntries.has(plugin.entryId));
        return { issuesByBundle, invalidNames, orphanFailed };
      }, [library, pluginByEntry, plugins]);
      const issuesByBundle = analysis.issuesByBundle;
      const invalidNames = analysis.invalidNames;
      const orphanFailed = analysis.orphanFailed;

      function statusInfo(bundle) {
        if (invalidNames.has(bundle.name)) return 'invalid';
        if (!bundle.enabled) return 'disabled';
        if (bundle.update === 'registry') {
          const info = versions[bundle.name];
          if (!info) return 'unknown';
          if (info.status === 'update') return 'update';
          if (info.status === 'latest') return 'latest';
          if (info.status === 'error') return 'error';
          return 'checking';
        }
        if (bundle.update === 'git') return 'git';
        return 'local';
      }

      const counts = useMemo(() => {
        const result = { installed: library.length, enabled: 0, updates: 0, latest: 0, disabled: 0, invalid: invalidNames.size };
        for (const bundle of library) {
          if (bundle.enabled) result.enabled += 1;
          const status = statusInfo(bundle);
          if (status === 'update') result.updates += 1;
          else if (status === 'latest') result.latest += 1;
          else if (status === 'disabled') result.disabled += 1;
        }
        return result;
      }, [library, invalidNames, versions]);

      async function checkVersions() {
        if (checkingRef.current) return;
        const targets = bundlesRef.current.filter((bundle) => bundle.update === 'registry' && bundle.availability !== 'missing' && !bundle.error);
        if (!targets.length) { setLastCheckedAt(Date.now()); return; }
        checkingRef.current = true;
        setChecking(true);
        setVersions((prev) => {
          const next = Object.assign({}, prev);
          for (const bundle of targets) next[bundle.name] = { status: 'checking' };
          return next;
        });
        let cursor = 0;
        async function worker() {
          while (cursor < targets.length) {
            const bundle = targets[cursor];
            cursor += 1;
            try {
              const answer = await unwrapRemote(pm.listVersions(bundle.name, {}));
              setVersions((prev) => {
                const next = Object.assign({}, prev);
                if (answer && answer.status === 'listed') {
                  const pick = (answer.versions || []).find((version) => version.bundle && !version.incompatible);
                  if (pick) next[bundle.name] = { status: 'update', latest: pick.version, registry: answer.registry || null, checkedAt: Date.now() };
                  else next[bundle.name] = { status: 'latest', checkedAt: Date.now() };
                } else {
                  next[bundle.name] = { status: 'error', reason: (answer && (answer.reason || answer.problem)) || '未知原因', checkedAt: Date.now() };
                }
                return next;
              });
            } catch (error) {
              setVersions((prev) => Object.assign({}, prev, { [bundle.name]: { status: 'error', reason: formatError(error), checkedAt: Date.now() } }));
            }
          }
        }
        const workers = [];
        for (let i = 0; i < Math.min(3, targets.length); i += 1) workers.push(worker());
        await Promise.all(workers);
        checkingRef.current = false;
        setChecking(false);
        setLastCheckedAt(Date.now());
      }

      useEffect(() => {
        if (!autoCheck || lastCheckedAt || checkingRef.current) return;
        if (!library.length) return;
        autoTimer.current = window.setTimeout(() => { checkVersions(); }, 700);
        return () => window.clearTimeout(autoTimer.current);
      }, [autoCheck, library.length, lastCheckedAt]);

      function toggleAutoCheck() {
        const next = !autoCheck;
        setAutoCheck(next);
        if (next && !lastCheckedAt) checkVersions();
      }

      function scrollTop() {
        const element = rootRef.current;
        if (element) element.scrollTop = 0;
      }

      function openDetail(name, from) {
        setView({ name: 'detail', id: name, from: from || 'list' });
        scrollTop();
      }

      function goBack() {
        if (view.from === 'invalid') setView({ name: 'invalid' });
        else setView({ name: 'list' });
        scrollTop();
      }

      function badgeFor(bundle, status) {
        if (status === 'invalid') return { tone: 'invalid', icon: 'alert', text: '加载异常' };
        if (status === 'disabled') return { tone: 'muted', icon: 'power', text: '已停用' };
        if (status === 'update') return { tone: 'update', icon: 'arrowUp', text: '可更新至 v' + versions[bundle.name].latest };
        if (status === 'latest') return { tone: 'latest', icon: 'check', text: '已是最新' };
        if (status === 'checking') return { tone: 'checking', icon: 'refresh', text: '检查中…' };
        if (status === 'error') return { tone: 'invalid', icon: 'alert', text: '版本检查失败' };
        if (status === 'git') return { tone: 'muted', icon: 'package', text: 'Git 固定提交' };
        if (status === 'local') return { tone: 'muted', icon: 'package', text: bundle.availability === 'installation' ? '随 DSH 安装' : '本地链接' };
        return { tone: 'muted', icon: 'clock', text: '未检查版本' };
      }

      function statusCopy(bundle, status) {
        const info = versions[bundle.name];
        if (status === 'latest') return '已是最新：上次 registry 检查没有更新的兼容版本。';
        if (status === 'update') return '发现新版本 v' + info.latest + '，来自 ' + (info.registry || 'pnpm 默认 registry') + '。';
        if (status === 'checking') return '正在查询 registry 新版本。';
        if (status === 'error') return '版本检查失败：' + (info.reason || '未知原因');
        if (status === 'git') return 'Git 固定提交安装，不提供自动版本列表；请在左侧「插件」页中更新。';
        if (status === 'local') return bundle.availability === 'installation' ? '随 DSH 安装或内置，由 DSH 自身版本管理，没有独立更新通道。' : '本地链接 / 文件安装，没有远端版本可比。';
        if (status === 'invalid') return '组合包处于异常状态，详见上方诊断。';
        if (status === 'disabled') return '组合包已停用，它贡献的插件行不会运行。';
        return '尚未检查。点击「立即检查」查询 registry 上的新版本。';
      }

      async function toggleBundle(bundle) {
        if (busy || bundle.name === SELF || bundle.readOnlyReason) return;
        const verb = bundle.enabled ? '停用' : '启用';
        setBusy({ kind: 'toggle', name: bundle.name });
        try {
          const result = await unwrapRemote(pm.setBundleEnabled(bundle.name, !bundle.enabled));
          await refresh();
          showToast(verb + '「' + titleOf(bundle) + '」：' + changeSummary(result));
        } catch (error) {
          showToast(verb + '失败：' + formatError(error));
        } finally {
          setBusy(null);
        }
      }

      async function removeBundle(bundle) {
        if (busy || bundle.name === SELF || !bundle.removable) return;
        setBusy({ kind: 'remove', name: bundle.name });
        try {
          const result = await unwrapRemote(pm.removeBundle(bundle.name));
          await refresh();
          if (view.name === 'detail' && view.id === bundle.name) setView({ name: 'list' });
          showToast('卸载「' + titleOf(bundle) + '」：' + changeSummary(result));
        } catch (error) {
          showToast('卸载失败：' + formatError(error));
        } finally {
          setBusy(null);
        }
      }

      async function updateBundle(bundle) {
        const info = versions[bundle.name];
        if (!info || info.status !== 'update' || busy) return;
        setBusy({ kind: 'update', name: bundle.name });
        try {
          const result = await unwrapRemote(pm.updateBundle(bundle.name, info.latest, { registry: info.registry || undefined }));
          await refresh();
          const inner = result && result.result;
          let text = '更新「' + titleOf(bundle) + '」到 v' + info.latest + '：';
          if (result && result.step === 'check') text += '目标版本检查未通过（' + (inner && inner.error ? issueText(inner.error) : changeSummary(inner)) + '）';
          else if (inner && inner.error) text += '失败（' + issueText(inner.error) + '）';
          else text += changeSummary(inner);
          if (result && result.restore) text += '；已回滚到 v' + result.from + '（' + changeSummary(result.restore) + '）';
          setVersions((prev) => Object.assign({}, prev, {
            [bundle.name]: (inner && inner.application === 'applied' && !inner.error) ? { status: 'latest', checkedAt: Date.now() } : (prev[bundle.name] || { status: 'unknown' }),
          }));
          showToast(text);
        } catch (error) {
          showToast('更新失败：' + formatError(error));
        } finally {
          setBusy(null);
        }
      }

      async function removeMany(targets) {
        if (busy || !targets.length) return;
        setBusy({ kind: 'remove', name: '*' });
        let ok = 0;
        const failures = [];
        for (const bundle of targets) {
          try {
            const result = await unwrapRemote(pm.removeBundle(bundle.name));
            if (result && result.error) failures.push(titleOf(bundle) + '：' + issueText(result.error));
            else ok += 1;
          } catch (error) {
            failures.push(titleOf(bundle) + '：' + formatError(error));
          }
        }
        await refresh();
        setBusy(null);
        showToast(failures.length ? ('已卸载 ' + ok + ' 个，' + failures.length + ' 个失败：' + failures.join('；')) : ('已卸载 ' + ok + ' 个异常组合包。'));
      }

      function askRemove(bundle) {
        setModal({
          type: 'confirm', tone: 'danger', eyebrow: '卸载组合包',
          title: '卸载「' + titleOf(bundle) + '」？',
          copy: '将从当前 profile 停止并卸载这个组合包（会执行 pnpm remove）。它贡献的插件行会立即停止工作；你写的配置覆盖会保留。',
          note: '这是真实操作：组合包的依赖和文件会被移除，之后可在「获取插件」中重新安装。',
          confirmLabel: '卸载',
          onConfirm: () => { removeBundle(bundle); },
        });
      }

      function requestRemoveAllInvalid() {
        const targets = library.filter((bundle) => invalidNames.has(bundle.name) && bundle.removable && bundle.name !== SELF);
        if (!targets.length) return;
        setModal({
          type: 'confirm', tone: 'danger', eyebrow: '批量清理',
          title: '卸载全部 ' + targets.length + ' 个异常组合包？',
          copy: '将依次卸载：' + targets.map((bundle) => titleOf(bundle)).join('、') + '。它们已经无法正常加载，卸载会移除对应的 profile 依赖。',
          note: '这是真实操作；不可卸载或异常来自个别插件行的组合包会留在列表里。',
          confirmLabel: '全部卸载',
          onConfirm: () => { removeMany(targets); },
        });
      }

      function refreshVersions() {
        if (checking) return;
        setLastCheckedAt(null);
        checkVersions();
      }

      function handleRootKeyDown(event) {
        const target = event.target;
        const typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable);
        if ((event.metaKey || event.ctrlKey) && String(event.key).toLowerCase() === 'k') {
          event.preventDefault();
          if (searchRef.current) { searchRef.current.focus(); searchRef.current.select(); }
        } else if (event.key === '/' && !typing && !modal) {
          event.preventDefault();
          if (searchRef.current) searchRef.current.focus();
        }
      }

      function visibleBundles() {
        let list = library.slice();
        if (filter === 'updates') list = list.filter((bundle) => statusInfo(bundle) === 'update');
        else if (filter === 'latest') list = list.filter((bundle) => statusInfo(bundle) === 'latest');
        else if (filter === 'disabled') list = list.filter((bundle) => statusInfo(bundle) === 'disabled');
        else if (filter === 'invalid') list = list.filter((bundle) => statusInfo(bundle) === 'invalid');
        const needle = query.trim().toLowerCase();
        if (needle) {
          list = list.filter((bundle) => {
            const haystack = [titleOf(bundle), bundle.name, descOf(bundle), introOf(bundle), bundle.source || '', availabilityLabel(bundle)]
              .concat((bundle.rows || []).map((row) => row.rowId + ' ' + row.moduleName + ' ' + pickText(row.meta && row.meta.title)))
              .join(' ').toLowerCase();
            return haystack.includes(needle);
          });
        }
        const priority = (bundle) => {
          const status = statusInfo(bundle);
          if (status === 'invalid') return 0;
          if (status === 'update') return 1;
          if (status === 'disabled') return 3;
          return 2;
        };
        const order = (bundle) => library.findIndex((item) => item.name === bundle.name);
        list.sort((left, right) => {
          if (sort === 'priority') return priority(left) - priority(right) || order(left) - order(right);
          if (sort === 'name') return titleOf(left).localeCompare(titleOf(right), 'zh-Hans-CN') || left.name.localeCompare(right.name);
          return left.name.localeCompare(right.name);
        });
        return list;
      }

      function renderTopbar() {
        return h('header', { className: 'ps-topbar' },
          h('div', { className: 'ps-brand' },
            h('span', { className: 'ps-brand-mark' }, h(PsIcon, { name: 'layers', size: 21 })),
            h('div', null,
              h('div', { className: 'ps-brand-name' }, '我的插件'),
              h('div', { className: 'ps-brand-sub' }, 'MY PLUGINS'))),
          h('span', { className: 'ps-demo-pill', title: '数据来自正在运行的 DSH 插件管理器，操作会写入当前 profile。' }, '真实数据 · Profile'),
          h('label', { className: 'ps-searchbox ps-main-search' },
            h(PsIcon, { name: 'search', size: 16 }),
            h('input', {
              ref: searchRef, type: 'text', value: query,
              placeholder: view.name === 'list' ? '搜索组合包、插件行或包名' : '搜索组合包，按回车查看',
              'aria-label': '搜索组合包、插件行或包名',
              onChange: (event) => setQuery(event.target.value),
              onKeyDown: (event) => {
                if (event.key === 'Enter') {
                  if (view.name !== 'list') { setFilter('all'); setView({ name: 'list' }); scrollTop(); }
                  event.currentTarget.blur();
                } else if (event.key === 'Escape' && query) {
                  event.preventDefault(); event.stopPropagation(); setQuery('');
                }
              },
            }),
            query ? h('button', { type: 'button', className: 'ps-search-clear', 'aria-label': '清除搜索', onClick: () => { setQuery(''); if (searchRef.current) searchRef.current.focus(); } }, h(PsIcon, { name: 'x', size: 13 })) : null,
            h('span', { className: 'ps-kbd' }, '⌘K')),
          h('button', { type: 'button', className: 'ps-btn ps-btn-primary ps-top-cta', onClick: () => setModal({ type: 'install' }) }, h(PsIcon, { name: 'plus', size: 16 }), '获取插件'),
          h('button', { type: 'button', className: 'ps-btn ps-btn-ghost ps-top-reset', title: '重新读取 profile', 'aria-label': '重新读取 profile', disabled: refreshing, onClick: () => refresh() }, h(PsIcon, { name: 'refresh', size: 15 })));
      }

      function renderHero() {
        let suggestion;
        if (counts.invalid > 0) {
          suggestion = { tone: 'danger', eyebrow: '整理建议 / 01', title: '先看 ' + counts.invalid + ' 个异常组合包', copy: '加载失败或被拒绝，先查明原因再决定是否启用或卸载。', cta: '查看异常', go: () => { setView({ name: 'invalid' }); scrollTop(); } };
        } else if (counts.updates > 0) {
          suggestion = { tone: 'warn', eyebrow: '整理建议 / 01', title: '还有 ' + counts.updates + ' 个组合包可更新', copy: '更新会先停用旧版本再安装新版本，期间相关插件会短暂停止。', cta: '去更新', go: () => { setFilter('updates'); setView({ name: 'list' }); scrollTop(); } };
        } else if (counts.installed > 0) {
          suggestion = { tone: 'ok', eyebrow: '整理建议 / 00', title: '插件库没有待处理的更新', copy: '版本检查覆盖可更新的 registry 组合包；本地链接与内置包不参与远端比对。', cta: '获取插件', go: () => setModal({ type: 'install' }) };
        } else {
          suggestion = { tone: 'brand', eyebrow: '整理建议 / 00', title: '先读取当前 profile', copy: '点击重新读取，从 DSH 插件管理器拉取组合包与插件行。', cta: '重新读取', go: () => refresh() };
        }
        return h('section', { className: 'ps-hero' },
          h('div', { className: 'ps-hero-copy' },
            h('p', { className: 'ps-eyebrow' }, 'PLUGIN LIBRARY / ' + pad2(counts.installed) + ' BUNDLES'),
            h('h1', { className: 'ps-h1' }, '插件库', h('span', { className: 'ps-dot' }, '.')),
            h('p', { className: 'ps-lede' }, '已从当前 DSH profile 读取 ' + counts.installed + ' 个组合包：' + counts.enabled + ' 个已启用、' + counts.updates + ' 个可更新、' + counts.invalid + ' 个异常。列表与下面的每个操作都来自真实的插件管理器。')),
          h('aside', { className: 'ps-suggest ps-suggest-' + (suggestion.tone === 'ok' ? 'brand' : suggestion.tone) },
            h('p', { className: 'ps-suggest-eyebrow' }, suggestion.eyebrow),
            h('h2', { className: 'ps-suggest-title' }, suggestion.title),
            h('p', { className: 'ps-suggest-copy' }, suggestion.copy),
            h('button', { type: 'button', className: 'ps-suggest-cta', onClick: suggestion.go }, suggestion.cta, h(PsIcon, { name: 'arrowRight', size: 14 }))));
      }

      function renderStats() {
        const cells = [
          ['组合包', counts.installed, '当前 profile 可读'],
          ['已启用', counts.enabled, '正在贡献插件行'],
          ['可更新', counts.updates, 'registry 上的新版本'],
          ['异常', counts.invalid, '加载或启动失败'],
        ];
        return h('section', { className: 'ps-stats', 'aria-label': '插件状态概览' }, cells.map((cell, index) => h('div', { key: cell[0], className: 'ps-stat' + (index === 3 && counts.invalid > 0 ? ' is-danger' : '') },
          h('span', { className: 'ps-stat-label' }, h('span', { className: 'ps-stat-dot' }), cell[0]),
          h('div', { className: 'ps-stat-num' }, String(cell[1]), h('small', null, '个')),
          h('span', { className: 'ps-stat-sub' }, cell[2]))));
      }

      function renderToolbar() {
        const labels = { all: counts.installed, updates: counts.updates, latest: counts.latest, disabled: counts.disabled, invalid: counts.invalid };
        return h('div', { className: 'ps-toolbar' },
          h('div', { className: 'ps-tabs', role: 'group', 'aria-label': '按状态筛选' }, FILTERS.map((entry) => h('button', {
            key: entry[0], type: 'button', className: 'ps-tab' + (filter === entry[0] ? ' is-active' : ''), 'aria-pressed': filter === entry[0],
            onClick: () => { setFilter(entry[0]); setView({ name: 'list' }); scrollTop(); },
          }, entry[1], h('span', { className: 'ps-tab-count' }, String(labels[entry[0]]))))),
          h('div', { className: 'ps-toolbar-right' },
            h('label', { className: 'ps-sort' }, h('span', { className: 'ps-sr-only' }, '排序方式'),
              h('select', { 'aria-label': '排序方式', value: sort, onChange: (event) => setSort(event.target.value) },
                h('option', { value: 'priority' }, '优先处理'), h('option', { value: 'name' }, '名称 A–Z'), h('option', { value: 'package' }, '包名 A–Z')))));
      }

      function renderCheckline() {
        const checkInfo = checking ? '正在查询 registry 新版本…'
          : lastCheckedAt ? (autoCheck ? '自动检查' : '上次检查') + ' · ' + fmtChecked(lastCheckedAt)
            : autoCheck ? '自动检查 · 稍候开始' : '自动检查已关闭';
        return h('div', { className: 'ps-checkline' },
          h('span', { className: 'ps-checkinfo' }, h(PsIcon, { name: 'clock', size: 14 }), checkInfo + ' · 读取于 ' + fmtChecked(loadedAt)),
          h('div', { className: 'ps-check-actions' },
            h('button', {
              type: 'button', role: 'switch', 'aria-checked': autoCheck, 'aria-label': '自动版本检查', title: '自动版本检查',
              className: 'ps-switch' + (autoCheck ? ' is-on' : ''), onClick: toggleAutoCheck,
            }, h('span', { className: 'ps-switch-thumb' })),
            h('span', { className: 'ps-switch-label' }, '自动版本检查'),
            h('button', { type: 'button', className: 'ps-btn ps-btn-ghost ps-btn-sm', disabled: checking || refreshing, onClick: refreshVersions },
              h(PsIcon, { name: 'refresh', size: 14 }), checking ? '检查中…' : '立即检查')));
      }

      function renderCard(bundle) {
        const status = statusInfo(bundle);
        const issues = issuesByBundle.get(bundle.name);
        const badge = badgeFor(bundle, status);
        const busyHere = busy && busy.name === bundle.name;
        const rows = bundle.rows || [];
        let errorLine = null;
        if (status === 'invalid' && issues) {
          errorLine = issues.error ? '加载失败 · ' + issueText(issues.error)
            : '插件行启动失败 · ' + ((issues.failed[0] && issues.failed[0].diagnostic) || '无诊断信息');
        }
        return h('article', {
          key: bundle.name,
          className: 'ps-card' + (status === 'invalid' ? ' is-invalid' : status === 'update' ? ' is-update' : ''),
          onClick: (event) => { if (event.target.closest('button, a, select, input, label')) return; openDetail(bundle.name, 'list'); },
        },
          h('div', { className: 'ps-card-top' },
            h(Tile, { bundle }),
            h('div', { className: 'ps-card-top-right' }, h('span', { className: 'ps-badge ps-badge-' + badge.tone }, h(PsIcon, { name: badge.icon, size: 13 }), badge.text))),
          h('button', { type: 'button', className: 'ps-card-title-btn', onClick: (event) => { event.stopPropagation(); openDetail(bundle.name, 'list'); } }, titleOf(bundle)),
          h('p', { className: 'ps-card-intro' }, introOf(bundle) || '这个组合包没有提供简介。'),
          errorLine ? h('p', { className: 'ps-card-error' }, h(PsIcon, { name: 'alert', size: 14 }), errorLine) : null,
          h('div', { className: 'ps-card-chips' },
            h('span', { className: 'ps-chip' }, bundle.version ? 'v' + bundle.version : '版本未知'),
            rows.length ? h('span', { className: 'ps-chip' }, rows.length + ' 个插件行') : null,
            h('span', { className: 'ps-chip' }, bundle.official ? '官方' : '第三方'),
            bundle.availability === 'installation' ? h('span', { className: 'ps-chip' }, '随 DSH 安装') : null,
            bundle.update === 'registry' ? h('span', { className: 'ps-chip' }, 'registry') : null,
            bundle.name === SELF ? h('span', { className: 'ps-chip' }, '本面板') : null),
          h('div', { className: 'ps-card-foot' },
            h('span', { className: 'ps-card-version' }, bundle.name),
            h('div', { className: 'ps-card-actions' },
              status === 'update' && bundle.name !== SELF ? h('button', { type: 'button', className: 'ps-btn ps-btn-primary ps-btn-sm', disabled: Boolean(busy), onClick: (event) => { event.stopPropagation(); updateBundle(bundle); } },
                busyHere && busy.kind === 'update' ? h('span', { className: 'ps-spinner ps-spinner-light' }) : h(PsIcon, { name: 'arrowUp', size: 14 }), busyHere && busy.kind === 'update' ? '更新中…' : '更新') : null,
              status !== 'invalid' && bundle.name !== SELF && !bundle.readOnlyReason ? h('button', {
                type: 'button', className: 'ps-btn ps-btn-ghost ps-btn-sm', disabled: Boolean(busy),
                onClick: (event) => { event.stopPropagation(); toggleBundle(bundle); },
              }, bundle.enabled ? '停用' : '启用') : null,
              status === 'invalid' && bundle.removable && bundle.name !== SELF ? h('button', {
                type: 'button', className: 'ps-btn ps-btn-danger-soft ps-btn-sm', disabled: Boolean(busy),
                onClick: (event) => { event.stopPropagation(); askRemove(bundle); },
              }, h(PsIcon, { name: 'trash', size: 14 }), '卸载') : null,
              h('button', { type: 'button', className: 'ps-linkbtn ps-card-detail', onClick: (event) => { event.stopPropagation(); openDetail(bundle.name, 'list'); } }, '查看详情', h(PsIcon, { name: 'arrowRight', size: 14 })))));
      }

      function renderList() {
        const list = visibleBundles();
        if (loading) {
          return h('div', { className: 'ps-view', key: 'list' },
            h(EmptyState, { icon: 'refresh', title: '正在读取 DSH profile…', copy: '从插件管理器获取组合包与插件行。' }));
        }
        if (loadError && !bundles.length) {
          return h('div', { className: 'ps-view', key: 'list' },
            h(EmptyState, {
              icon: 'alert', title: '读取插件状态失败', copy: loadError,
              action: h('button', { type: 'button', className: 'ps-btn ps-btn-primary', onClick: () => refresh() }, '重试'),
            }));
        }
        return h('div', { className: 'ps-view', key: 'list' },
          renderHero(),
          renderStats(),
          renderCheckline(),
          renderToolbar(),
          list.length ? h('section', { className: 'ps-grid', 'aria-label': '插件列表' }, list.map((bundle) => renderCard(bundle))) : h(EmptyState, {
            icon: 'search', title: '这里没有符合条件的组合包', copy: query ? '换个关键词，或者清除搜索再看看。' : '这个状态下暂时没有需要处理的组合包。',
            action: h('div', { className: 'ps-empty-actions' },
              query ? h('button', { type: 'button', className: 'ps-btn ps-btn-primary', onClick: () => setQuery('') }, '清除搜索') : null,
              filter !== 'all' ? h('button', { type: 'button', className: 'ps-btn ps-btn-ghost', onClick: () => setFilter('all') }, '查看全部') : null),
          }));
      }

      function renderRowItem(row) {
        const entry = row.entryId ? pluginByEntry.get(row.entryId) : null;
        const phase = entry ? entry.fiberPhase : null;
        const tone = phase === 'failed' ? 'bad' : phase === 'active' ? 'ok' : 'muted';
        return h('div', { key: row.rowId, className: 'ps-rowitem' },
          h('div', { className: 'ps-rowitem-copy' },
            h('span', { className: 'ps-rowitem-name' }, pickText(row.meta && row.meta.title) || row.rowId),
            h('span', { className: 'ps-rowitem-mod' }, row.moduleName),
            entry && entry.diagnostic ? h('span', { className: 'ps-rowitem-mod', style: { color: 'var(--ps-error-ink)' } }, entry.diagnostic) : null),
          h('span', { className: 'ps-chip ps-rowitem-status ps-status-' + tone }, phaseLabel(phase)));
      }

      function renderDetail() {
        const bundle = library.find((item) => item.name === view.id) || bundles.find((item) => item.name === view.id);
        if (!bundle) {
          return h('div', { className: 'ps-view', key: 'detail' },
            h('button', { type: 'button', className: 'ps-back', onClick: goBack }, h(PsIcon, { name: 'arrowLeft', size: 15 }), '返回'),
            h(EmptyState, { icon: 'layers', title: '这个组合包已经不在插件库中', copy: '它可能已被卸载，或者不在当前 profile 中。', action: h('button', { type: 'button', className: 'ps-btn ps-btn-primary', onClick: () => setView({ name: 'list' }) }, '回到插件库') }));
        }
        const status = statusInfo(bundle);
        const issues = issuesByBundle.get(bundle.name) || { error: null, failed: [] };
        const badge = badgeFor(bundle, status);
        const info = versions[bundle.name];
        const busyHere = busy && busy.name === bundle.name;
        const rows = bundle.rows || [];
        const isSelf = bundle.name === SELF;
        return h('div', { className: 'ps-view', key: 'detail' },
          h('button', { type: 'button', className: 'ps-back', onClick: goBack }, h(PsIcon, { name: 'arrowLeft', size: 15 }), view.from === 'invalid' ? '返回异常列表' : '返回插件库'),
          h('header', { className: 'ps-detail-head' },
            h(Tile, { bundle, size: 'large' }),
            h('div', { className: 'ps-detail-heading' },
              h('div', { className: 'ps-detail-tags' },
                h('span', { className: 'ps-chip' }, bundle.official ? '官方' : '第三方'),
                h('span', { className: 'ps-chip' }, availabilityLabel(bundle)),
                h('span', { className: 'ps-chip' }, bundle.enabled ? '已启用' : '已停用'),
                isSelf ? h('span', { className: 'ps-chip' }, '本面板') : null),
              h('h1', { className: 'ps-detail-title' }, titleOf(bundle)),
              introOf(bundle) ? h('p', { className: 'ps-intro-line' }, h('span', { className: 'ps-intro-text' }, introOf(bundle))) : null),
            h('div', { className: 'ps-detail-badge' }, h('span', { className: 'ps-badge ps-badge-' + badge.tone }, h(PsIcon, { name: badge.icon, size: 13 }), badge.text))),
          status === 'invalid' ? h('div', { className: 'ps-alert', role: 'alert' },
            h('span', { className: 'ps-alert-icon' }, h(PsIcon, { name: 'alert', size: 21 })),
            h('div', { className: 'ps-alert-copy' },
              h('strong', null, '组合包加载异常'),
              issues.error ? h('p', null, issueText(issues.error)) : null,
              issues.failed.map((entry) => h('p', { key: entry.entryId }, entry.moduleName + '：' + (entry.diagnostic || '插件行启动失败'))),
              h('code', null, (issues.error && issues.error.code) || 'PLUGIN_ROW_FAILED')),
            bundle.removable && !isSelf ? h('button', { type: 'button', className: 'ps-btn ps-btn-danger ps-btn-sm', disabled: Boolean(busy), onClick: () => askRemove(bundle) }, h(PsIcon, { name: 'trash', size: 14 }), '卸载组合包') : null) : null,
          h('div', { className: 'ps-detail-layout' },
            h('div', { className: 'ps-detail-main' },
              h('section', { className: 'ps-panel' },
                h('p', { className: 'ps-panel-eyebrow' }, h('span', { className: 'ps-mini-dot' }), '简介'),
                h('h2', { className: 'ps-panel-title' }, '这个组合包是什么'),
                h('p', { className: 'ps-description ps-short-desc' }, introOf(bundle) || '这个组合包没有提供简介。'),
                zhCopyOf(bundle) && descOf(bundle) && descOf(bundle) !== introOf(bundle)
                  ? h('p', { className: 'ps-origin-desc' }, h('span', { className: 'ps-origin-label' }, '原始说明'), descOf(bundle))
                  : null,
                bundle.meta && bundle.meta.error ? h('p', { className: 'ps-card-error', style: { marginTop: '8px' } }, h(PsIcon, { name: 'alert', size: 14 }), '展示元数据有问题：' + bundle.meta.error) : null,
                h('div', { className: 'ps-perms' },
                  h('span', { className: 'ps-perms-label' }, h(PsIcon, { name: 'shield', size: 14 }), '来源'),
                  h('span', { className: 'ps-perm' }, bundle.name),
                  bundle.version ? h('span', { className: 'ps-perm' }, 'v' + bundle.version) : null,
                  bundle.source ? h('span', { className: 'ps-perm' }, bundle.source) : null)),
              h('section', { className: 'ps-panel' },
                h('p', { className: 'ps-panel-eyebrow' }, h('span', { className: 'ps-mini-dot' }), '插件行'),
                h('h2', { className: 'ps-panel-title' }, '它贡献了什么'),
                rows.length ? h('div', { className: 'ps-rowlist' }, rows.map(renderRowItem))
                  : h('p', { className: 'ps-description' }, '这个组合包没有声明插件行（可能是纯配置补丁）。'),
                bundle.overrides && bundle.overrides.length ? h('div', { className: 'ps-chips-list', style: { marginTop: '12px' } },
                  h('span', { className: 'ps-description', style: { marginRight: '5px' } }, '覆盖的内置行'),
                  bundle.overrides.map((id) => h('span', { key: id, className: 'ps-chip' }, id))) : null),
              ),
            h('aside', { className: 'ps-detail-side' },
              h('section', { className: 'ps-panel ps-version-panel' },
                h('p', { className: 'ps-panel-eyebrow' }, h('span', { className: 'ps-mini-dot' }), '版本状态'),
                h('div', { className: 'ps-version-head' },
                  h('span', { className: 'ps-version-orb is-' + (status === 'update' ? 'update' : status === 'invalid' ? 'invalid' : 'latest') }, h(PsIcon, { name: badge.icon, size: 18 })),
                  h('div', null,
                    h('h2', { className: 'ps-panel-title' }, bundle.version ? 'v' + bundle.version : '版本未知'),
                    h('p', { className: 'ps-description ps-version-copy' }, statusCopy(bundle, status)))),
                h('dl', { className: 'ps-rows' },
                  h('div', { className: 'ps-row' }, h('dt', null, '已安装版本'), h('dd', null, bundle.version ? 'v' + bundle.version : '—')),
                  h('div', { className: 'ps-row' }, h('dt', null, '最新版本'), h('dd', null, info && info.latest ? 'v' + info.latest : (status === 'latest' ? '已是最新' : '—'))),
                  h('div', { className: 'ps-row' }, h('dt', null, '更新通道'), h('dd', null, bundle.update === 'registry' ? 'registry (npm)' : bundle.update === 'git' ? 'git 固定提交' : '无')),
                  h('div', { className: 'ps-row' }, h('dt', null, '上次检查'), h('dd', null, fmtChecked(lastCheckedAt))),
                  h('div', { className: 'ps-row' }, h('dt', null, '检查方式'), h('dd', null, autoCheck ? '自动检查' : '手动检查'))),
                status === 'update' ? h('button', { type: 'button', className: 'ps-btn ps-btn-primary ps-btn-wide', disabled: Boolean(busy) || checking, onClick: () => updateBundle(bundle) },
                  busyHere && busy.kind === 'update' ? h('span', { className: 'ps-spinner ps-spinner-light' }) : h(PsIcon, { name: 'arrowUp', size: 15 }), busyHere && busy.kind === 'update' ? '更新中…' : '更新到 v' + info.latest) : null,
                status === 'latest' ? h('p', { className: 'ps-version-note' }, h(PsIcon, { name: 'check', size: 13 }), '已校验，无需手动操作。') : null,
                status === 'error' ? h('p', { className: 'ps-version-note is-danger' }, h(PsIcon, { name: 'alert', size: 13 }), '下次检查会再试一次。') : null,
                status === 'unknown' ? h('button', { type: 'button', className: 'ps-btn ps-btn-ghost ps-btn-wide', disabled: checking, onClick: refreshVersions }, h(PsIcon, { name: 'refresh', size: 14 }), checking ? '检查中…' : '立即检查版本') : null),
              h('section', { className: 'ps-panel ps-info-panel' },
                h('p', { className: 'ps-panel-eyebrow' }, h('span', { className: 'ps-mini-dot' }), '组合包信息'),
                h('dl', { className: 'ps-rows' },
                  h('div', { className: 'ps-row' }, h('dt', null, '包名'), h('dd', null, bundle.name)),
                  h('div', { className: 'ps-row' }, h('dt', null, '来源'), h('dd', null, availabilityLabel(bundle))),
                  h('div', { className: 'ps-row' }, h('dt', null, '官方'), h('dd', null, bundle.official ? '是' : '否')),
                  h('div', { className: 'ps-row' }, h('dt', null, '已在 profile 声明'), h('dd', null, bundle.installed ? '是' : '否')),
                  h('div', { className: 'ps-row' }, h('dt', null, '可卸载'), h('dd', null, bundle.removable ? '是' : '否')),
                  bundle.source ? h('div', { className: 'ps-row' }, h('dt', null, '安装来源'), h('dd', null, bundle.source)) : null,
                  loadedAt ? h('div', { className: 'ps-row' }, h('dt', null, '读取时间'), h('dd', null, fmtDate(loadedAt))) : null)),
              h('section', { className: 'ps-panel ps-manage' },
                h('p', { className: 'ps-panel-eyebrow' }, h('span', { className: 'ps-mini-dot' }), '管理'),
                isSelf ? h('p', { className: 'ps-description' }, '「我的插件」随 macOS 27 玻璃主题一起提供。要停用或卸载它，请到左侧「插件」页操作主题。')
                  : bundle.readOnlyReason ? h('p', { className: 'ps-description' }, '只读：' + (bundle.readOnlyReason === 'management-required' ? 'DSH 管理组件，不允许修改' : '无法定位该条目') + '。')
                    : h('div', null,
                      h('p', { className: 'ps-description' }, '以下操作会立即作用于当前 DSH profile：启停立即重组装载；卸载会执行 pnpm remove；更新先停用旧版本。'),
                      h('div', { className: 'ps-detail-actions' },
                        h('button', { type: 'button', className: 'ps-btn ps-btn-ghost ps-btn-sm', disabled: Boolean(busy), onClick: () => toggleBundle(bundle) },
                          h(PsIcon, { name: 'power', size: 14 }), busyHere && busy.kind === 'toggle' ? '处理中…' : (bundle.enabled ? '停用组合包' : '启用组合包')),
                        bundle.removable ? h('button', { type: 'button', className: 'ps-btn ps-btn-danger-soft ps-btn-sm', disabled: Boolean(busy), onClick: () => askRemove(bundle) },
                          h(PsIcon, { name: 'trash', size: 14 }), '卸载组合包') : null),
                      !bundle.removable ? h('p', { className: 'ps-version-note' }, h(PsIcon, { name: 'info', size: 13 }), '随 DSH 安装的官方 / 内置组合包不能卸载，只能启停。') : null)))));
      }

      function renderInvalid() {
        const invalidBundles = library.filter((bundle) => invalidNames.has(bundle.name));
        const removable = invalidBundles.filter((bundle) => bundle.removable && bundle.name !== SELF);
        const rows = invalidBundles.map((bundle) => {
          const issues = issuesByBundle.get(bundle.name) || { error: null, failed: [] };
          return h('article', { key: bundle.name, className: 'ps-invalid-row' },
            h(Tile, { bundle }),
            h('div', { className: 'ps-invalid-copy' },
              h('div', { className: 'ps-invalid-name-line' }, h('h3', null, titleOf(bundle)), h('span', { className: 'ps-badge ps-badge-invalid' }, '异常')),
              h('p', { className: 'ps-invalid-intro' }, introOf(bundle) || bundle.name),
              issues.error ? h('div', { className: 'ps-invalid-error' }, h(PsIcon, { name: 'alert', size: 14 }), h('span', null, issues.error.diagnostic || '组合包加载失败'), h('code', null, issues.error.code || 'ERROR')) : null,
              issues.failed.map((entry) => h('div', { key: entry.entryId, className: 'ps-invalid-error' },
                h(PsIcon, { name: 'alert', size: 14 }), h('span', null, entry.moduleName + '：' + (entry.diagnostic || '插件行启动失败')), h('code', null, entry.fiberPhase || 'FAILED')))),
            h('div', { className: 'ps-invalid-actions' },
              h('button', { type: 'button', className: 'ps-btn ps-btn-ghost ps-btn-sm', onClick: () => openDetail(bundle.name, 'invalid') }, '查看详情'),
              bundle.removable && bundle.name !== SELF ? h('button', { type: 'button', className: 'ps-btn ps-btn-danger ps-btn-sm', disabled: Boolean(busy), onClick: () => askRemove(bundle) }, h(PsIcon, { name: 'trash', size: 14 }), '卸载组合包') : null));
        });
        return h('div', { className: 'ps-view', key: 'invalid' },
          h('button', { type: 'button', className: 'ps-back', onClick: () => setView({ name: 'list' }) }, h(PsIcon, { name: 'arrowLeft', size: 15 }), '返回插件库'),
          h('header', { className: 'ps-review-head' },
            h('div', null,
              h('p', { className: 'ps-eyebrow' }, 'BROKEN BUNDLES / ' + pad2(invalidBundles.length + orphanFailed.length) + ' FOUND'),
              h('h1', { className: 'ps-h1' }, '异常清理', h('span', { className: 'ps-dot' }, '.')),
              h('p', { className: 'ps-lede' }, invalidBundles.length + orphanFailed.length ? '这些组合包或插件行加载 / 启动失败。先看诊断；确实不再需要的组合包可以卸载。' : '没有发现加载失败或启动失败的组合包与插件行。')),
            removable.length ? h('aside', { className: 'ps-clear-card' },
              h('p', { className: 'ps-suggest-eyebrow' }, '建议立即处理'),
              h('h2', { className: 'ps-suggest-title' }, removable.length + ' 个可卸载'),
              h('p', { className: 'ps-suggest-copy' }, '卸载会执行 pnpm remove 并从 profile 依赖中移除。'),
              h('button', { type: 'button', className: 'ps-suggest-cta', disabled: Boolean(busy), onClick: requestRemoveAllInvalid }, h(PsIcon, { name: 'trash', size: 14 }), '全部卸载')) : null),
          invalidBundles.length ? h('section', { className: 'ps-invalid-list', 'aria-label': '异常组合包' }, rows) : null,
          orphanFailed.length ? h('section', { className: 'ps-panel', style: { marginBottom: '12px' } },
            h('p', { className: 'ps-panel-eyebrow' }, h('span', { className: 'ps-mini-dot' }), '未归属组合包的失败插件行'),
            orphanFailed.map((entry) => h('div', { key: entry.entryId, className: 'ps-invalid-error' },
              h(PsIcon, { name: 'alert', size: 14 }),
              h('span', null, (pickText(entry.meta && entry.meta.title) || entry.entryId) + ' · ' + entry.moduleName + '：' + (entry.diagnostic || '启动失败'))))) : null,
          (!invalidBundles.length && !orphanFailed.length) ? h(EmptyState, {
            icon: 'shield', title: '插件库一切正常', copy: '没有需要清理的异常组合包。',
            action: h('button', { type: 'button', className: 'ps-btn ps-btn-primary', onClick: () => setView({ name: 'list' }) }, '回到插件库'),
          }) : null,
          h('div', { className: 'ps-invalid-note' }, h(PsIcon, { name: 'shield', size: 16 }), h('span', null, '卸载是真实操作：会从 profile 依赖里移除该组合包；随 DSH 安装的官方 / 内置组合包只能启停，无法卸载。')));
      }

      let body;
      if (view.name === 'detail') body = renderDetail();
      else if (view.name === 'invalid') body = renderInvalid();
      else body = renderList();

      return h('div', { ref: rootRef, className: 'ps-root' + (modal ? ' ps-modal-open' : ''), onKeyDown: handleRootKeyDown },
        h('style', null, CSS),
        h('div', { className: 'ps-shell' },
          renderTopbar(),
          body,
          h('footer', { className: 'ps-footer' },
            h('span', null, '真实数据 · 由 DSH 插件管理器读写当前 profile：安装、启停、更新与卸载都会立即作用于你的 DSH。'),
            h('span', { className: 'ps-footer-right' }, '我的插件 · 内置于 macOS 27 玻璃主题'))),
        toast ? h('div', { className: 'ps-toast', role: 'status', 'aria-live': 'polite' },
          h(PsIcon, { name: 'check', size: 15 }),
          h('span', { className: 'ps-toast-text' }, toast.text)) : null,
        modal && modal.type === 'install' ? h(InstallDialog, {
          pm, available, onClose: () => setModal(null), onChanged: () => { refresh(); },
        }) : null,
        modal && modal.type === 'confirm' ? h(ConfirmDialog, {
          modal, onClose: () => setModal(null), onConfirm: () => { const callback = modal.onConfirm; setModal(null); if (callback) callback(); },
        }) : null);
    }

    function SidebarGlyph(props) {
      const size = props && typeof props.size === 'number' ? props.size : 16;
      return h('svg', { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true', style: { display: 'block' } },
        h('path', { d: 'M8 1.8 14 5 8 8.2 2 5 8 1.8Z', fill: 'currentColor', fillOpacity: 0.95 }),
        h('path', { d: 'M2 7.8 8 11l6-3.2', stroke: 'currentColor', strokeWidth: 1.35, strokeLinecap: 'round', strokeLinejoin: 'round' }),
        h('path', { d: 'M2 10.6 8 13.8l6-3.2', stroke: 'currentColor', strokeWidth: 1.35, strokeLinecap: 'round', strokeLinejoin: 'round', opacity: 0.65 }));
    }

    const DICTIONARIES = {
      zh: { nav: '我的插件' },
      en: { nav: 'My plugins' },
    };

    return {
      inject: ['slots', 'locale', 'remote', 'remote.pluginManager'],
      apply(ctx) {
        const t = ctx.locale.bind(NS);
        ctx.effect(() => ctx.locale.register(NS, DICTIONARIES), 'dsh-plugin-stack: dictionaries');
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist', id: 'plugin-stack', order: 7, label: () => t('nav'), locale: NS,
        }, SidebarGlyph));
        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main', key: 'plugin-stack', locale: NS, inject: () => ({ pm: ctx.remote.pluginManager }),
        }, PluginStackPage));
      },
    };
}

    var workbench = MyPluginsWorkbench(require)

    function apply(ctx) {
      applyTheme(ctx)
      workbench.apply(ctx)
    }

    return {
      inject: ['slots', 'locale', 'remote', 'remote.pluginManager'],
      apply: apply,
    }
  },
})
