# eGramSwaraj – Unified Panchayat Dashboard (Angular)

Built from **Figma › eGramSwaraj › "Final Pages" › Section 2** (Angular 22, standalone components, signals, SCSS, no UI-library dependency).

## Run
```bash
npm install
npm start          # http://localhost:4200
npm run build
```
**Demo login:** `pr-cag-mgr` / `password123` (taken from the filled login state in the design).

## Screens → components
| Figma frame (Section 2)                         | Route / component                                             |
|--------------------------------------------------|---------------------------------------------------------------|
| Animation (empty + filled login)                 | `/login` → `pages/login`                                      |
| Fund Receipt - District - Agra (state dashboard) | `/panchayat-dashboard` → `pages/panchayat-dashboard`          |
| Article - KPI 1 / 6 / 4 / 7 (4 accordions)      | `sections/profile-details`, `fund-receipts`, `activity-overview`, `sanction-progress` |
| Fund Receipt - District - Agra (beneficiary)     | `/beneficiary-dashboard` → `pages/beneficiary-dashboard`      |

Shared: `shared/gov-header`, `gov-footer`, `collapsible-section`, `donut-chart`, `trend-chart`, `icon`, `dashboard-switcher`, `layout/dashboard-shell`.
Data is mocked in `core/dashboard-data.service.ts` (replace with `HttpClient` calls). Auth is mocked in `core/auth.service.ts`.

## Known placeholders (assets could not be downloaded from Figma)
- National Emblem, eGramSwaraj logo, PM photo, NIC badge → simple stand-ins (`shared/emblem`, header SCSS).
- Madhya Pradesh outline and India map → stylised outline / interactive tile-grid map (`beneficiary-dashboard/india-map`).
Export these from Figma as SVG/PNG into `public/assets` and swap them in.
