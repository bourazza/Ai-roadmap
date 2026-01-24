# Navigation Structure & Route Mapping

## Desktop Sidebar Menu Items
- Dashboard
- Focus Mode  
- Progress
- Settings

## Mobile Bottom Navigation Items
- Dashboard
- Focus
- Progress
- Profile

## Route Mapping Table

| Page | Route | Primary Action |
|------|-------|----------------|
| Landing | `/` | Get Started |
| Login | `/login` | Sign In |
| Register | `/register` | Create Account |
| Onboarding | `/onboarding` | Generate My Roadmap |
| Dashboard | `/dashboard` | Start Next Task |
| Focus Mode | `/focus` | Complete Current Task |
| Task View | `/focus/task/:id` | Mark Task Complete |
| Progress | `/progress` | View Roadmap |
| Roadmap Detail | `/roadmap/:id` | Continue Learning |
| Settings | `/settings` | Save Preferences |
| Profile | `/profile` | Update Profile |

## Navigation Rules
- Learning mode hides all navigation except task controls
- Primary actions always use blue (#2563eb) styling
- Maximum 3 interactive elements per screen enforced
- Touch targets minimum 44px for accessibility