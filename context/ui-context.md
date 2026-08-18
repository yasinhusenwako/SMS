# UI Context

## Theme

The School Management System uses a clean, modern, professional education-focused interface designed for daily administrative and academic use. The visual language should prioritize clarity, information density, accessibility, consistency, and efficient workflows over decorative effects.

The default experience should use a light, neutral interface with an optional dark mode. Both modes must use the same semantic design tokens and component system.

The interface should feel trustworthy and organized rather than overly playful. Dashboards may use restrained accent colors to distinguish academic, attendance, financial, and operational information.

The UI must be responsive across desktop, tablet, and mobile screen sizes. Desktop is the primary environment for administrative work, while teacher, student, and parent workflows should remain comfortable on smaller screens.

All colors, typography, spacing, borders, shadows, states, and component behavior must come from the design system. Avoid hardcoded visual values inside individual components when a reusable token exists.

## Colors

Define all visual colors as semantic CSS custom properties. Components must use these tokens rather than hardcoded hex values.

The palette should remain professional and accessible, with strong contrast between content and surfaces.

| Role | CSS Variable | Value |
| --- | --- | --- |
| Page background | `--bg-base` | `#F8FAFC` |
| Surface | `--bg-surface` | `#FFFFFF` |
| Elevated surface | `--bg-elevated` | `#FFFFFF` |
| Primary text | `--text-primary` | `#0F172A` |
| Secondary text | `--text-secondary` | `#334155` |
| Muted text | `--text-muted` | `#64748B` |
| Primary accent | `--accent-primary` | `#2563EB` |
| Accent foreground | `--accent-foreground` | `#FFFFFF` |
| Secondary accent | `--accent-secondary` | `#0EA5E9` |
| Border | `--border-default` | `#E2E8F0` |
| Border strong | `--border-strong` | `#CBD5E1` |
| Success | `--state-success` | `#16A34A` |
| Warning | `--state-warning` | `#D97706` |
| Error | `--state-error` | `#DC2626` |
| Info | `--state-info` | `#0284C7` |
| Overlay | `--overlay` | `rgba(15, 23, 42, 0.45)` |

### Dark Mode

Dark mode must reuse the same semantic variables with dark-mode values. Components must never branch on raw color values.

| Role | CSS Variable | Dark Value |
| --- | --- | --- |
| Page background | `--bg-base` | `#0F172A` |
| Surface | `--bg-surface` | `#111827` |
| Elevated surface | `--bg-elevated` | `#1E293B` |
| Primary text | `--text-primary` | `#F8FAFC` |
| Secondary text | `--text-secondary` | `#CBD5E1` |
| Muted text | `--text-muted` | `#94A3B8` |
| Primary accent | `--accent-primary` | `#3B82F6` |
| Accent foreground | `--accent-foreground` | `#FFFFFF` |
| Border | `--border-default` | `#334155` |
| Border strong | `--border-strong` | `#475569` |
| Success | `--state-success` | `#22C55E` |
| Warning | `--state-warning` | `#F59E0B` |
| Error | `--state-error` | `#EF4444` |
| Info | `--state-info` | `#38BDF8` |

Status colors must be accompanied by text, icons, or other context and must not rely on color alone.

## Typography

Use a highly readable sans-serif typeface for the application UI. Prefer **Inter** or an equivalent modern system sans-serif with good support for English and Amharic.

| Role | Font | Variable |
| --- | --- | --- |
| UI text | Inter / system sans-serif | `--font-sans` |
| Code/mono | JetBrains Mono / system monospace | `--font-mono` |

Typography should establish a clear hierarchy:

- Page titles: `text-2xl` to `text-3xl`, semibold/bold
- Section headings: `text-lg` to `text-xl`, semibold
- Card headings: `text-sm` to `text-base`, semibold
- Body text: `text-sm` to `text-base`
- Supporting text: `text-xs` to `text-sm`
- Dashboard metrics: large, visually prominent numbers with concise labels

Do not use excessively small text for important data such as grades, balances, attendance percentages, or student identifiers.

## Border Radius

Use a restrained radius system to keep the interface modern without becoming overly rounded.

| Context | Class |
| --- | --- |
| Inline / small UI | `rounded-md` |
| Inputs / buttons | `rounded-md` |
| Cards / panels | `rounded-lg` |
| Tables / larger containers | `rounded-lg` |
| Modals / overlays | `rounded-xl` |
| Avatars | `rounded-full` |

Avoid excessive use of `rounded-full` except for avatars, badges, pills, and intentionally circular controls.

## Component Library

Use **shadcn/ui on top of Tailwind CSS** as the primary component foundation.

Components should live in the shared UI component layer and be composed into feature-specific components.

Use existing shadcn/ui components whenever possible instead of creating visually inconsistent replacements.

Core components include:

- Button
- Input
- Textarea
- Select
- Combobox
- Checkbox
- Radio Group
- Switch
- Date Picker
- Calendar
- Dialog
- Drawer
- Sheet
- Dropdown Menu
- Popover
- Tooltip
- Tabs
- Card
- Badge
- Alert
- Alert Dialog
- Table
- Data Table
- Pagination
- Breadcrumb
- Command Menu
- Skeleton
- Toast / Sonner notifications
- Form components

Feature-specific components may be created when the domain requires them, but they must follow the shared design tokens and component patterns.

## Layout Patterns

### Application Shell

- Fixed or sticky sidebar on desktop.
- Top header containing page context, search where applicable, notifications, and user account controls.
- Main content area with consistent responsive padding.
- Sidebar collapses into a drawer/sheet on smaller screens.
- Navigation items are grouped by functional module.

### Dashboard

Dashboards should prioritize actionable information.

Typical structure:

```text
┌──────────────────────────────────────────────────┐
│ Header / Page Context                             │
├──────────────┬───────────────────────────────────┤
│ Sidebar      │ Summary Metrics                    │
│              ├───────────────────────────────────┤
│ Navigation   │ Charts / Performance               │
│              ├───────────────────────────────────┤
│              │ Recent Activity / Tasks            │
└──────────────┴───────────────────────────────────┘
```

Dashboard cards should communicate:

- Metric
- Label
- Relevant time period
- Optional trend/comparison
- Optional link to detailed view

### Data Management Pages

Use a consistent pattern:

```text
Page Header
 ├── Title + description
 └── Primary action

Filters / Search

Data Table
 ├── Selection
 ├── Identity
 ├── Relevant attributes
 ├── Status
 └── Actions

Pagination
```

Large datasets such as students, staff, payments, attendance, and results should support search, filtering, sorting, pagination, and appropriate bulk actions.

### Forms

- Group related fields into logical sections.
- Use clear labels and descriptions.
- Show validation errors close to the affected field.
- Clearly distinguish required and optional fields.
- Use multi-step forms for complex processes such as student admission when appropriate.
- Preserve entered data when recoverable validation errors occur.
- Use confirmation dialogs for destructive or high-impact actions.

### Student Profile

A student profile should provide a clear overview with:

- Student identity and photo
- Admission/enrollment information
- Guardian information
- Current academic placement
- Attendance summary
- Academic performance
- Fees/balance where authorized
- Documents
- Activity/history

Use tabs or clearly separated sections to avoid overwhelming the user.

### Academic Pages

Academic workflows should make school context visible:

```text
Academic Year → Term → Class → Section → Subject
```

Users should always understand which academic context they are viewing or editing.

### Attendance

Attendance should optimize for fast data entry:

- Student list
- Present/absent/late/excused controls
- Date and class context
- Bulk marking actions
- Clear attendance summary
- Immediate save status

### Grades & Results

Use structured tables for entering and reviewing scores.

Display:

- Student
- Assessment
- Score
- Weight
- Total
- Grade
- Status

Use clear visual indicators but ensure the actual value or label is always visible.

### Finance

Financial pages should prioritize clarity and accuracy.

Display:

- Invoice amount
- Amount paid
- Outstanding balance
- Payment status
- Due date
- Receipt/action controls

Financial figures should use consistent currency formatting and avoid ambiguous visual representations.

### Modals / Overlays

- Use centered dialogs for short confirmations and focused forms.
- Use sheets/drawers for mobile-friendly detail views.
- Use destructive confirmation dialogs for irreversible actions.
- Avoid nesting multiple modals when a page or drawer would provide a clearer workflow.

### Empty, Loading, and Error States

Every data-driven page must define:

- Loading state
- Empty state
- Error state
- Permission-denied state
- Success feedback after mutations

Use skeletons for substantial content loading and concise empty-state explanations with a relevant action when possible.

## Navigation

Primary navigation should be role-aware.

Example administrator navigation:

```text
Dashboard

School
 ├── School Profile
 ├── Academic Years
 ├── Classes & Sections
 ├── Subjects
 └── Calendar

People
 ├── Students
 ├── Parents / Guardians
 ├── Teachers
 └── Staff

Academic
 ├── Attendance
 ├── Assessments
 ├── Examinations
 ├── Results
 └── Timetable

Finance
 ├── Fee Structures
 ├── Invoices
 ├── Payments
 └── Reports

Communication
 ├── Announcements
 └── Notifications

Reports
Settings
```

The navigation shown to each role must be generated from permissions and should not expose inaccessible modules.

## Tables & Data Density

School management requires high information density, but readability must remain the priority.

- Use consistent column alignment.
- Right-align numeric and financial values where appropriate.
- Keep identity columns readable.
- Use sticky table headers for long lists where helpful.
- Provide responsive alternatives for mobile rather than forcing wide tables onto small screens.
- Use badges for statuses such as Active, Inactive, Paid, Pending, Absent, Late, Published, and Draft.
- Provide row actions through a consistent menu when multiple actions exist.

## Forms & Validation UI

- Labels must be persistent and explicit.
- Placeholder text must not replace labels.
- Validation messages must explain how to correct the problem.
- Required fields should be identifiable.
- Disabled states must be visually distinct but readable.
- Submit buttons should communicate loading/submission state.
- Avoid clearing valid user input after validation failures.

## Responsive Design

Breakpoints should follow Tailwind conventions unless a feature has a documented reason to differ.

### Desktop

- Full sidebar navigation
- Multi-column dashboards
- Dense data tables
- Side-by-side form sections

### Tablet

- Collapsible sidebar
- Reduced dashboard columns
- Responsive tables
- Touch-friendly controls

### Mobile

- Drawer navigation
- Single-column layouts
- Stacked form fields
- Card/list alternatives for complex tables
- Bottom or contextual actions where appropriate
- Touch targets large enough for comfortable interaction

No core workflow should become unusable on mobile.

## Accessibility

- Follow WCAG-oriented accessibility practices.
- Maintain sufficient color contrast.
- Provide visible keyboard focus states.
- Use semantic HTML.
- All interactive controls must have accessible names.
- Dialogs, dropdowns, tabs, and forms must support keyboard interaction.
- Do not communicate important information through color alone.
- Form errors must be programmatically associated with their fields.
- Support screen readers for important status and notification changes.

## Icons

Use **Lucide React** consistently.

- Stroke-based icons only.
- Inline icons: `h-4 w-4`
- Standard buttons: `h-4 w-4` or `h-5 w-5`
- Navigation icons: `h-5 w-5`
- Large empty states: `h-8 w-8` or larger when appropriate
- Do not use emojis as primary UI icons.
- Icons should reinforce labels rather than replace important text.

## Interaction & Feedback

Every mutation should provide clear feedback.

- Success: concise toast notification or inline confirmation.
- Validation failure: field-level errors.
- Authorization failure: clear permission message.
- Network/server failure: actionable error message with retry where appropriate.
- Destructive actions: explicit confirmation.
- Long-running operations: progress/loading indication.
- Save state: clearly communicate saving, saved, or failed status.

Avoid excessive animations. Use subtle transitions for menus, dialogs, hover states, and state changes.

## Visual Consistency Rules

1. Use design tokens instead of hardcoded colors.
2. Reuse shared components instead of creating one-off UI patterns.
3. Keep spacing, typography, radii, and icon sizing consistent.
4. Maintain consistent page headers and action placement.
5. Use the same terminology throughout the application.
6. Do not change established visual patterns for individual features without documenting the reason.
7. Keep critical information visible and avoid unnecessary decorative UI.
8. Prefer clear hierarchy and predictable interactions over visual novelty.
9. Preserve responsive and accessible behavior when adding components.
10. New AI-generated UI must follow this document and the existing component library before introducing new patterns.
