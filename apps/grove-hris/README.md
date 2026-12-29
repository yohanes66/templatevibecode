# Grove HR

![Grove HR dashboard](cover.jpg)

A clean, responsive people-operations workspace template with working employee, leave, attendance, payroll, document and settings workflows.

| | |
|---|---|
| Live demo | [Pages & Parts live preview](https://pagesandparts.yohanesnico50.workers.dev/previews/grove-hris) |
| Type | Dashboard / HRIS |
| Stack | React 19, TypeScript, Vite, TanStack Router, Lucide, CSS |
| Design | Original Original editorial Grove visual system; softly colored data cards, ink-blue controls, and fictional generated employee portraits |
| Vercel | Project `grove-hris`, Root Directory `apps/grove-hris` |
| Local port | 3600 |

## Getting Started

Requires Node.js 22+ (tested with Node 24).

```bash
npm ci
npm run dev        # http://127.0.0.1:3600
```

| Script | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build the standalone app |
| `npm run preview` | Preview the production build |

## Features

- Overview: computed headcount and attendance summaries, chart period selector, selectable headcounts, interactive monthly calendar, pending leave approvals and upcoming leave.
- People: search, filter, sort, pagination, selection, CSV export, add/edit profiles, archive and restore.
- Time off: create requests, approve or decline them, and browse the interactive monthly calendar.
- Attendance: date selection, filters, edit daily check-in/check-out records, and CSV export.
- Payroll: fictional pay-run drafts, employee/salary snapshots, CSV export, and a clearly labeled demo processing state.
- Documents: sample policy previews and downloads, local file selection, search/filter and removal.
- Settings: profile and workspace editing, notification preferences, appearance and reset demo data.
- Global keyboard search, responsive navigation, keyboard-friendly dialogs, and reduced-motion support.

Routes use hash history so the app can run on static hosts: `/#/`, `/#/people`, `/#/time-off`, `/#/attendance`, `/#/payroll`, `/#/documents`, and `/#/settings`.

## Editing

| File | Contents |
|---|---|
| `src/data.ts` | Fictional people, departments, dates, attendance, leave, payroll and document seed data |
| `src/store.tsx` | Local state, persistence, notifications and downloads |
| `src/main.tsx` | TanStack Router and route registrations |
| `src/shell.tsx` | Workspace navigation, search, notifications and profile menu |
| `src/ui.tsx` | Shared controls, cards, dialog, avatar and badges |
| `src/overview.tsx`, `src/people.tsx`, `src/time.tsx`, `src/operations.tsx` | Screen workflows |
| `src/styles.css` | Design tokens, layout, responsive tables, gradients and transitions |

## Notes

Grove is a frontend template, not a production HRIS. All employees, salaries and records are fictional. LocalStorage preserves non-file demo changes in the browser; new document bytes stay in the current session only. No information is sent to a server, no payroll payment is made, and no authentication is performed. Connect a private, authenticated backend with access controls and audit logging before using real employee or payroll data.

Inter is self-hosted using Fontsource under OFL-1.1 (see `public/fonts/OFL.txt`). Lucide icons use the ISC license. The template's original code is MIT licensed (see LICENSE).

## QA

[Design and interaction QA](docs/design-qa.md).

Sample profile portraits are generated images of fictional people. Replace them with your own assets or use the built-in initials fallback. No real employee data is included.
