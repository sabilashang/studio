# Architecture

## App placement

- **Shipped app root**: `apps/<your-app>/` (Expo / Metro / EAS)

## Navigation

- **Expo Router** (file-based routing)
- Routes: `apps/<your-app>/app/`
- Screens: `apps/<your-app>/screens/` (thin route files)

## Folder structure

| Path | Responsibility |
| ---- | -------------- |
| `app/` | Route files + layouts |
| `screens/` | Screen components |
| `components/` | Reusable UI |
| `services/` | API, AI, notifications clients |
| `store/` | State (e.g. Zustand) |
| `utils/` | Theme, config, helpers |
| `assets/` | Icons, images, fonts |

## Layering rules

- **Routes**: navigation only, no domain logic
- **Screens**: one destination UI; call store/hooks
- **Components**: presentational, reusable
- **Store**: state only, no UI
- **Services**: IO only, no UI

## Backend & AI

_(record intent per phase; integrate in Phase 3+)_
