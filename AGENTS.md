# AGENTS.md

<!-- handoff:learnings:begin -->
## Session Learnings (auto-updated by handoff)

### Implicit Rules
- Stack: zero-dependency vanilla JS, no build for dev; root index.html = output of src/build_single.py
- New Hebrew UI string needs row in i18n.js T or stays Hebrew in en/ru
- Cloud sessions: edit src/ files and rebuild root index.html together

### Key Decisions
- Decision: DOM-level MutationObserver translation, exact lookup in dict T [he,en,ru] — Reason: app.js ~2700 lines of Hebrew string concat; refactoring to keys too large
- Decision: numbers templated {0},{1} before lookup — Reason: counters like '8 פריטים' are single text nodes
- Decision: original Hebrew stored per node/attr — Reason: switching back to he restores without reload
- Decision: language per device in localStorage afula_move_lang, like theme — Reason: display pref, not synced state
- Decision: settings heading renamed '🎨 מראה' — Reason: collided with shopping item 'מראה' (mirror)
- Decision: user data + seed tasks/items not translated; default rooms/categories are — Reason: user content stays as typed; scope
- Decision: Russian app name 'Переезд' — Reason: full name overlapped sync badge on phone topbar
- Decision: fmtDate uses AfulaI18n.locale — Reason: long dates rendered in Hebrew otherwise

<!-- handoff:learnings:end -->
