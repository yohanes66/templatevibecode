# Grove HR — design QA

## Visual direction

An original light editorial material system: Inter, layered neutral surfaces, a geometric Grove mark, satin ink-blue primary buttons, coordinated soft blue, green, amber and lavender data signals, patterned data bars, segmented attendance ring and tactile calendar cells. An optional graphite dark theme shares the same design tokens and hierarchy. Clear hierarchy, accessible icon labels, status badges and consistent button, field, table and modal styling. Inspired by the general application patterns of modern UI systems, not a copied paid UI kit.

## Verified

- Production TypeScript and Vite build.
- Browser routes: Overview, People, Time off, Attendance, Payroll, Documents, Settings.
- 320px, 393px, 768px and 1440px device widths: no page overflow; mobile navigation, compact responsive tables, modal forms and dialogs.
- Headcount filter and selectable bars, interactive overview calendar, leave approvals, employee create/edit/archive/restore, search, filters, CSV download; leave calendar and date validation.
- Attendance update and export; draft payroll creation and local processing; documents add, preview/download/remove; settings save, light/dark themes and demo reset.
- Data persists across reload; global people search opens the selected profile. No JavaScript exceptions in the exercised flows.
- Data is demo only. No network upload, authentication, payroll transactions, or external service integration.

## Hosting

Vite build outputs to `dist/`. Hash history supports standalone root or subdirectory static deployments. Pages & Parts hosts an optimized self-contained preview; the source of truth is this folder. For Vercel, create a Vite project using root directory `apps/grove-hris`.

Employee portraits are original generated images of fictional people; two sample records and new users use initials. No actual employee images are used.

Mobile attendance rendering uses rounded annular SVG sectors with consistent radial seams, no overlapping round-cap strokes or filter compositing. The ring remains square at 320, 360, 393, 768 and 1440px viewport widths.

Mobile calendar uses spaced date tiles and an accessible, selectable day agenda with complete employee names and request status. Month navigation stays on one row. Three-metric screens avoid a stranded half-width third card. Responsive audit covered all seven routes plus date selection, leave details and month navigation at 320, 360, 393, 768, and 1440px; no horizontal overflow.

Theme-parity regression checks render all seven routes at 320, 360, 393, 768 and 1440px in both light and dark themes. Department rows use transparent surfaces, equal inset padding and clear tracks without legacy gradient/shadow overrides; mobile calendar agenda remains accessible. Dark notice borders and logo contrast use theme-aware tokens.
