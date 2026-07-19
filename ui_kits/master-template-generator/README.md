# UI Kit — Master Template Generator

An interactive, high-fidelity recreation of the **Master Template Generator** application shell, recreated from the real source (`MasterTemplatePage.tsx`, `GeneratorSidebar.tsx`, `SlideNavList.tsx`, `UploadPanel.tsx`).

- **`index.html`** — the full shell: fixed 236px sidebar (Wozku wordmark, grouped slide navigation with hover row actions, Source Material upload, Generate + Share dropdown) and a scrolling presentation canvas with the edit toolbar and floating edit-session bar.
- **`Sidebar.jsx`** — the sidebar, composed from the DS primitives (`Button`, `IconButton`, `UploadZone`). Exposes `window.WozkuKit`.

It composes design-system components and the shared slide renderers (`slides/slideRenderers.jsx`) — nothing is re-implemented.

## What's interactive

- **Slide nav** — click any row to smooth-scroll the canvas to that slide; the active row highlights (emerald). Hover a row for hide / duplicate / delete actions; hidden slides dim and can be restored.
- **Edit Content** — toggles edit mode; a floating dark session bar appears with Save / Discard.
- **Share** — expands Export PDF / Export PPTX / Copy Share Link.
- **Upload** — the Source Material dropzone accepts a file and shows it as the active record.

## Fidelity notes

Parsing, real export, and inline `contentEditable` slot editing are cosmetic here (the kit's job is visual + interaction fidelity, not the production pipeline). The presentation canvas renders the same 14 templates the real app produces, at 1920×1080 scaled to fit.
