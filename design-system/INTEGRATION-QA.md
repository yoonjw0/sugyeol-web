# v0.6 운영 통합 검수
- Base: 37de4a25ce05b60b105e2fa49321241e7cfd5d0c. Four original blob hashes verified before patch.
- UI: the reviewed v0.6 standalone component source was reconstructed into icons.js, studio.js and the two CSS assets; model/reading functions and transport retained.
- Built exact pinned runtime dependencies on Mac with esbuild: Motion, Embla Carousel, Floating UI, Sonner/React. Removed text opacity during entrance animation after axe identified transient contrast failures. Carousel and tooltip cleanup added on re-render.
- Integration QA: actual public sample photos 1 and 2; model inference, native file upload, chapter selection, raw toggle, evidence dialog, second hand and pair view passed. Simulated camera passed.
- Layout: 320x568, 375x667, 390x844, 768x1024, 1280x900; zero horizontal overflow and nested vertical scrollers on pair result.
- axe-core WCAG 2.0/2.1 A/AA tags on pair result: 0 violations after fix (not full accessibility certification).
- Independent Chromium contexts: real PeerJS/WebRTC connection, QR invite data, bilateral image sharing, both comparison scenes, Embla drag, Floating UI tooltip, Sonner toast passed. JS page errors: 0.
- Limitations: no actual iPhone camera or cross-network device test; no new segmentation-accuracy benchmark or interpretation changes. Storybook, Penpot native project and UI UX Pro Max CLI not run in this integration. Public example files were used locally, not added to repository.
