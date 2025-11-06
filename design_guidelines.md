# CRM Contact Management - Design Guidelines

## Design Approach
**Selected System:** Linear-inspired productivity design with Notion's data organization principles
**Justification:** This is a utility-focused productivity tool where efficiency, scannability, and quick data access are paramount. The clean, structured approach of modern SaaS tools like Linear and Notion best serves CRM functionality.

## Typography
- **Primary Font:** Inter (Google Fonts)
- **Headers:** Font weights 600-700, sizes from text-2xl to text-4xl
- **Body Text:** Font weight 400, text-sm to text-base
- **Labels/Meta:** Font weight 500, text-xs to text-sm
- **Data Fields:** Font weight 400, monospace for phone/email where appropriate

## Layout System
**Spacing Units:** Consistent use of Tailwind units 2, 4, 6, and 8
- Component padding: p-4 to p-6
- Section margins: m-4 to m-8
- Grid gaps: gap-4 to gap-6
- Form field spacing: space-y-4

**Container Structure:**
- Main content area: max-w-7xl with px-6
- Form modals/sidebars: max-w-2xl
- Data cards: Responsive grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)

## Core Layout Structure

### Header/Navigation
- Fixed top navigation bar with search prominently placed
- Left: Logo/app name
- Center: Global search bar (w-full max-w-2xl)
- Right: Add contact button (primary CTA) + user profile

### Main Dashboard View
**Dual View Options:**
1. **Table View** (Default):
   - Clean data table with sortable columns
   - Columns: Name, Email, Phone, Company, Last Contact, Actions
   - Row hover states for quick actions
   - Compact row height (h-12 to h-14)

2. **Card View** (Toggle):
   - Responsive grid of contact cards
   - Each card: Avatar/initials, name, company, key contact info
   - Quick action buttons on card

### Sidebar Filters (Left, w-64)
- Contact type filters
- Company grouping
- Recent contacts
- Tags/categories
- Collapsible on mobile

## Component Library

### Contact Cards
- Rounded corners (rounded-lg)
- Border treatment with hover elevation
- Avatar circle with initials fallback
- Contact info in hierarchical text sizes
- Action buttons (edit, delete) in top-right

### Forms (Add/Edit Contact)
**Modal or Slide-over Panel:**
- Full-height slide-over from right (w-full max-w-2xl)
- Form fields with clear labels above inputs
- Input styling: border-2, rounded-md, p-3
- Field grouping: Personal Info, Contact Details, Additional Notes
- Textarea for notes (min-h-32)
- Bottom fixed action bar with Cancel + Save buttons

### Search & Filter Bar
- Prominent search input with icon
- Filter dropdowns inline
- Active filter pills/tags below search
- Clear all filters option

### Empty States
- Centered illustration or icon
- Encouraging message ("Add your first contact")
- Primary CTA button
- Simple, non-distracting

### Action Buttons
**Primary Actions:** Larger size (px-6 py-3), rounded-md
**Secondary Actions:** Smaller (px-4 py-2), subtle treatment
**Icon Buttons:** Square (w-10 h-10), rounded-md, hover states

### Data Table
- Header row with sort indicators
- Alternating row treatment for scannability
- Fixed header on scroll
- Responsive: Stack to cards on mobile
- Checkbox column for bulk actions
- Actions column always visible

### Delete Confirmation
- Centered modal (max-w-md)
- Clear warning message
- Contact name/details for context
- Destructive action button styling
- Cancel button prominent

## Navigation Patterns
- Tab-style view switcher (Table/Cards)
- Breadcrumb for any detail views
- Keyboard shortcuts support (Add: Cmd+N, Search: Cmd+K)

## Icons
**Library:** Heroicons (via CDN)
- User icons for contacts/avatars
- Action icons (edit, delete, search, filter)
- Navigation icons (grid, list, settings)
- Status indicators where needed

## Responsive Behavior
- **Desktop (lg+):** Full layout with sidebar, table view optimal
- **Tablet (md):** Collapsible sidebar, maintain table or switch to cards
- **Mobile:** Card view default, bottom navigation, full-width search

## Micro-interactions
**Minimal animations only:**
- Smooth modal/slide-over entrance (300ms ease)
- Hover state transitions (150ms)
- Loading states for data fetch
- Toast notifications for actions (slide in from top-right)

## Accessibility
- All form inputs with visible labels
- Focus indicators on all interactive elements
- Keyboard navigation throughout
- ARIA labels for icon-only buttons
- Screen reader announcements for actions

## Images
**No hero images needed** - This is a functional dashboard application, not a marketing page. Focus on clean data presentation and efficient workflows.