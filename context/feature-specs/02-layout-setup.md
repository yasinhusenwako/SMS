# Layout Setup Specification

Read `AGENTS.md` before starting.

## Goal

Create the foundational application shell layout for the School Management System. This includes the authenticated application layout structure with sidebar navigation, header, and main content area following the UI context specifications.

## Requirements

### Application Shell Components

1. **AppShell Component** (`components/layout/app-shell.tsx`)
   - Fixed sidebar on desktop (collapsible)
   - Responsive drawer/sheet for mobile/tablet
   - Top header with page context
   - Main content area with proper spacing
   - Dark theme compatible

2. **Sidebar Component** (`components/layout/sidebar.tsx`)
   - Logo/branding area
   - Role-aware navigation menu
   - Collapsible on desktop
   - Drawer mode for mobile
   - Navigation grouping by module:
     - Dashboard
     - School (Profile, Academic Years, Classes, Subjects, Calendar)
     - People (Students, Parents, Teachers, Staff)
     - Academic (Attendance, Assessments, Examinations, Results, Timetable)
     - Finance (Fee Structures, Invoices, Payments, Reports)
     - Communication (Announcements, Notifications)
     - Reports
     - Settings

3. **Header Component** (`components/layout/header.tsx`)
   - Mobile menu toggle
   - Page title/breadcrumb area
   - Search (placeholder for future)
   - Notifications icon (placeholder)
   - User account dropdown
   - Theme toggle (optional for future)

4. **Navigation Items** (`lib/navigation.ts`)
   - Centralized navigation configuration
   - Typed navigation structure
   - Icon mappings using Lucide React
   - Role-based filtering (foundation)

### Layout Structure

```
┌────────────────────────────────────────────────────┐
│ Sidebar          │ Header                          │
│ (Fixed Desktop)  ├─────────────────────────────────┤
│                  │                                 │
│ Logo             │                                 │
│                  │                                 │
│ Nav Items        │     Main Content Area          │
│  - Dashboard     │                                 │
│  - School        │                                 │
│  - People        │                                 │
│  - Academic      │                                 │
│  - Finance       │                                 │
│  - Comm.         │                                 │
│  - Reports       │                                 │
│  - Settings      │                                 │
│                  │                                 │
└──────────────────┴─────────────────────────────────┘
```

### Responsive Behavior

- **Desktop (≥1024px)**: Fixed sidebar, full navigation visible
- **Tablet (768px-1023px)**: Collapsible sidebar or drawer
- **Mobile (<768px)**: Hamburger menu with drawer navigation

### Required shadcn/ui Components

Install if not already present:
- Sheet (for mobile drawer)
- Separator
- DropdownMenu (for user menu)
- Avatar (for user profile)
- Badge (for navigation notifications - future)

### Typography & Styling

- Follow all design tokens from `ui-context.md`
- Use semantic CSS variables for colors
- Proper spacing: main content padding, sidebar width
- Icons: Lucide React, consistent sizing (h-5 w-5 for nav)
- Navigation hover/active states
- Keyboard accessible focus states

### Demo Pages

Create placeholder pages to demonstrate the layout:
1. `/dashboard` - Dashboard page with layout
2. `/students` - Students list page with layout
3. `/settings` - Settings page with layout

Each should show:
- The layout working correctly
- Page title in header
- Active navigation state
- Proper content area spacing
- Responsive behavior

### Implementation Checklist

- [ ] Create `lib/navigation.ts` with navigation configuration
- [ ] Install Sheet, Separator, DropdownMenu, Avatar components
- [ ] Create `components/layout/sidebar.tsx`
- [ ] Create `components/layout/header.tsx`
- [ ] Create `components/layout/app-shell.tsx`
- [ ] Create demo dashboard page at `app/(dashboard)/dashboard/page.tsx`
- [ ] Create demo students page at `app/(dashboard)/students/page.tsx`
- [ ] Create demo settings page at `app/(dashboard)/settings/page.tsx`
- [ ] Create layout file at `app/(dashboard)/layout.tsx` using AppShell
- [ ] Test responsive behavior (desktop, tablet, mobile)
- [ ] Test navigation active states
- [ ] Test sidebar collapse/expand
- [ ] Test mobile drawer open/close
- [ ] Verify keyboard navigation
- [ ] Verify dark theme consistency

### Success Criteria

- ✅ Application shell renders without errors
- ✅ Sidebar navigation is visible and functional
- ✅ Mobile drawer opens and closes correctly
- ✅ Navigation items highlight active route
- ✅ Header displays correctly with user menu
- ✅ Main content area has proper spacing
- ✅ Layout is responsive across breakpoints
- ✅ Dark theme is consistently applied
- ✅ Keyboard navigation works throughout
- ✅ All components use design tokens from ui-context.md
- ✅ Build succeeds without warnings
- ✅ TypeScript compilation passes

### Future Enhancements (Not in Scope)

- Role-based navigation filtering
- Real notifications system
- Advanced search functionality
- Theme switcher
- User profile management
- Breadcrumb navigation
- Multi-school selector

## Notes

- This is a foundational layout; authentication and authorization will be added later
- Navigation is currently static; role-based filtering will be implemented with auth
- Focus on structure and responsive behavior first
- Follow all architectural principles from `architecture.md`
- Use TypeScript strict mode throughout
- Maintain accessibility standards
