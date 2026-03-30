# Implementation Plan: CampusConnect TN

## Overview

Build a React + Tailwind CSS + shadcn/ui multi-college event discovery platform for Tamil Nadu students. The app is fully client-side with mock data, covering 7 pages: Login, Home/Dashboard, Explore, Event Detail, Participation Passport, Notifications, and Admin.

## Tasks

- [x] 1. Project setup and core infrastructure
  - Initialize React 18 project with Vite + TypeScript
  - Install and configure Tailwind CSS, shadcn/ui, React Router v6, date-fns, Lucide React
  - Configure `tailwind.config.ts` with DM Sans and Syne fonts (via Google Fonts import)
  - Set up `src/` directory structure: `data/`, `context/`, `pages/`, `components/`, `lib/`
  - Create `src/lib/utils.ts` with `cn()` helper (shadcn/ui standard)
  - _Requirements: Tech stack and architecture_

- [ ] 2. Define TypeScript interfaces and mock data
  - [x] 2.1 Create `src/data/colleges.ts` with `College` interface and all 10 colleges with accent colors
    - Include: SKCT, SKCET, Anna University, PSG Tech, NIT Trichy, VIT Vellore, CEG Chennai, Thiagarajar College, Kongu Engineering College, Sri Ramakrishna Engineering College
    - _Requirements: College accent color system_

  - [x] 2.2 Create `src/data/events.ts` with `Event` interface and 15+ mock events
    - Include all required events: HackFest TN, Pragyan, Kurukshetra, Coimbatore Tech Summit, SKCT Innovate, VIT TechFest, Anna University Symposium (past + gallery), PSG Cultural Fest (past + gallery), Thiagarajar Sports Meet (past + gallery)
    - Include 2+ events with `registered >= capacity` (waitlist), 1+ event with `status: 'closed'`, 1+ event with `national: true`
    - _Requirements: Event data model, mock data seed_

  - [x] 2.3 Create `src/data/users.ts` with `User` interface and 3+ mock user profiles
    - Each user has `registrations` array pre-populated with some event IDs for passport demo
    - _Requirements: User data model_

  - [x] 2.4 Create `src/data/notifications.ts` with `Notification` interface and 10+ mock notifications
    - Cover all 4 types: confirmed, reminder, info, cancelled
    - Mix of read/unread, spread across Today / Yesterday / Earlier timestamps
    - _Requirements: Notification data model_

- [ ] 3. App context and routing
  - [x] 3.1 Create `src/context/AppContext.tsx` with `AppProvider` and `useApp` hook
    - State: `currentUser`, `bookmarks` (Set\<string\>), `notifications` (array), `registrations` (Map\<eventId, Registration\>)
    - Actions: `login`, `logout`, `toggleBookmark`, `markNotificationRead`, `markAllRead`, `addRegistration`
    - _Requirements: State management, auth flow_

  - [x] 3.2 Set up React Router v6 in `src/main.tsx` / `src/App.tsx`
    - Routes: `/` → Login, `/home` → Home, `/explore` → Explore, `/events/:id` → EventDetail, `/passport` → Passport, `/notifications` → Notifications, `/admin` → Admin
    - Implement `ProtectedRoute` wrapper — redirects to `/` if `currentUser` is null
    - _Requirements: Routing, auth protection_

- [ ] 4. Layout components
  - [x] 4.1 Create `src/components/layout/Navbar.tsx`
    - Deep Navy `#1E2A4A` background, app logo/name
    - Nav links: Home, Explore, Passport, Notifications, Admin
    - Notification bell icon with unread count badge (from context)
    - User avatar + name display, logout button
    - _Requirements: Navigation, notification badge_

  - [x] 4.2 Create `src/components/layout/AppShell.tsx`
    - Wraps all protected pages with `Navbar` + main content area
    - Responsive layout (sidebar on desktop, top nav on mobile)
    - _Requirements: Layout wrapper_

- [ ] 5. Login page
  - [x] 5.1 Create `src/pages/Login.tsx` with split layout
    - Left panel (40%): dynamic accent color background based on selected college, college logo text/initials, tagline
    - Right panel (60%): login form with College selector dropdown, Student ID field, Password field
    - College dropdown change updates left panel accent color in real time
    - _Requirements: Login page, college branding_

  - [x] 5.2 Implement mock login validation and redirect
    - Any non-empty Student ID + Password passes validation
    - On success: call `login()` from context with matching mock user (or first user if no match), redirect to `/home`
    - Show inline error if fields are empty
    - _Requirements: Auth flow, mock validation_

- [ ] 6. EventCard and shared event components
  - [x] 6.1 Create `src/components/events/EventCard.tsx`
    - Display: cover image, title, college badge (with college accent color), category tag, date, venue
    - Bookmark toggle icon (filled/outline) — calls `toggleBookmark` from context
    - Click navigates to `/events/:id`
    - Status badge: Upcoming / Ongoing / Past / Closed
    - _Requirements: Event card, bookmark toggle_

  - [x] 6.2 Create `src/components/events/EventGrid.tsx`
    - Responsive 3-column grid (1-col mobile, 2-col tablet, 3-col desktop)
    - Accepts `events` array prop, renders `EventCard` for each
    - Empty state message when no events match filters
    - _Requirements: Event grid layout_

  - [x] 6.3 Create `src/components/events/CountdownTimer.tsx`
    - Props: `targetDate: string`
    - Uses `date-fns` + `setInterval` (1s) to compute days/hours/minutes/seconds remaining
    - Cleans up interval on unmount
    - Hidden/returns null for past events
    - _Requirements: Countdown timer_

  - [x] 6.4 Create `src/components/events/RegistrationModal.tsx`
    - shadcn/ui Dialog wrapping a form: Name, DOB, College (dropdown), Department, City, Email, Phone
    - Client-side validation: all fields required, email format, phone 10 digits
    - On submit: calls `addRegistration()` from context, shows success confirmation state
    - Handles waitlist state (button label changes, status set to `waitlisted`)
    - _Requirements: Registration modal, form validation_

- [ ] 7. Home / Dashboard page
  - [x] 7.1 Create `src/pages/Home.tsx` with personalized greeting and KPI cards
    - Greeting: "Welcome back, [name]" using `currentUser` from context
    - 4 KPI cards: Events This Month, Registered, Bookmarked, Colleges Visited
    - Compute KPI values from mock data + context state
    - _Requirements: Dashboard KPIs_

  - [x] 7.2 Add toggle and category filter pills to Home
    - "My College" / "All TN" toggle — filters event grid
    - Category pills: All, Technical, Cultural, Sports, Workshop, Hackathon
    - Active pill has Royal Blue `#2563EB` highlight
    - _Requirements: Home filters_

  - [ ] 7.3 Add event grid and National Competitions strip to Home
    - Main event grid filtered by toggle + category selection
    - National Competitions horizontal scroll strip at bottom — shows events with `national: true`
    - _Requirements: Home event grid, national strip_

- [ ] 8. Explore page
  - [x] 8.1 Create `src/pages/Explore.tsx` with search bar and filter panel
    - Full-width search bar (filters by event title)
    - Collapsible filter panel with: College multi-select, Category multi-select, Date range picker (start/end inputs), Status filter (Upcoming / Ongoing / Past / All)
    - _Requirements: Explore search and filters_

  - [x] 8.2 Wire filter state to EventGrid on Explore page
    - All active filters applied simultaneously (AND logic)
    - Results count shown above grid ("X events found")
    - Bookmark toggle on each card functional via context
    - _Requirements: Explore filter logic, bookmark on explore_

- [ ] 9. Event Detail page
  - [x] 9.1 Create `src/pages/EventDetail.tsx` with event header section
    - Read `:id` param, look up event from mock data
    - Cover image (full-width), event title, college badge with accent color, category tag, date/time, venue
    - Description text block
    - _Requirements: Event detail header_

  - [x] 9.2 Add registration UI states to EventDetail
    - Open: "Register Now" button → opens `RegistrationModal`
    - Waitlist (`registered >= capacity`): "Join Waitlist" button → opens `RegistrationModal` in waitlist mode
    - Closed (`status: 'closed'`): disabled "Registration Closed" button
    - Past: no registration UI; show photo gallery grid instead (from `event.gallery`)
    - Show `CountdownTimer` for upcoming/ongoing events
    - _Requirements: Registration states, countdown, gallery_

- [ ] 10. Participation Passport page
  - [x] 10.1 Create `src/components/passport/BadgeCard.tsx`
    - Props: `badge: Badge`, `earned: boolean`
    - Earned: full color, icon visible; Locked: grayscale, lock overlay
    - Shows badge name and description
    - _Requirements: Badge display_

  - [x] 10.2 Create `src/components/passport/EventHistoryTable.tsx`
    - Columns: Event Name, College, Date, Category, Status (Attended / Upcoming / Waitlisted)
    - Status chip with color coding
    - _Requirements: Event history table_

  - [x] 10.3 Create `src/pages/Passport.tsx`
    - Stats row: Total Events, Colleges Visited, Badges Earned, Upcoming Registered
    - Badge grid: evaluate all 3 badge conditions against user's registrations
      - First Event: ≥1 registration
      - Multi-College Explorer: ≥3 distinct colleges
      - Hackathon Veteran: ≥3 hackathon registrations
    - Event history table below badges
    - _Requirements: Passport page, badge conditions_

- [ ] 11. Notifications page
  - [x] 11.1 Create `src/pages/Notifications.tsx`
    - Group notifications by day: Today, Yesterday, Earlier (using date-fns)
    - Each notification: colored left border (green=confirmed, amber=reminder, blue=info, red=cancelled), title, body, timestamp, read/unread visual state
    - "Mark all as read" button — calls `markAllRead()` from context
    - Clicking a notification marks it read via `markNotificationRead()`
    - _Requirements: Notifications page, grouping, read state_

- [ ] 12. Admin page
  - [x] 12.1 Create `src/components/admin/KpiCard.tsx`
    - Generic card: icon, label, value
    - _Requirements: Admin KPI cards_

  - [x] 12.2 Create `src/components/admin/ApprovalRow.tsx`
    - Row: event name, college, submitted date, Approve button, Reject button
    - Approve/Reject updates local state (removes from pending list)
    - _Requirements: Admin approvals_

  - [x] 12.3 Create `src/components/admin/ActivityChart.tsx`
    - 7-day registrations bar chart using inline SVG
    - X-axis: day labels (Mon–Sun), Y-axis: registration count
    - Bars filled with Royal Blue `#2563EB`
    - _Requirements: Admin activity chart_

  - [x] 12.4 Create `src/pages/Admin.tsx`
    - KPI cards: Total Events, Pending Approvals, Registered Students, Active Colleges
    - Pending approvals table using `ApprovalRow`
    - Activity chart section
    - _Requirements: Admin page layout_

- [x] 13. Checkpoint — wire everything together and verify navigation
  - Ensure `AppShell` wraps all protected routes correctly
  - Verify all page-to-page navigation works (navbar links, event card clicks, login redirect)
  - Confirm `ProtectedRoute` redirects unauthenticated users to `/`
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 14. Polish and responsive layout
  - [x] 14.1 Apply consistent design tokens across all pages
    - Deep Navy `#1E2A4A` for nav/header, Royal Blue `#2563EB` for primary actions
    - White cards with subtle box-shadow, DM Sans body, Syne headings
    - College accent colors applied consistently on badges and left borders
    - _Requirements: Design system_

  - [x] 14.2 Verify responsive behavior on mobile, tablet, desktop breakpoints
    - EventGrid: 1-col → 2-col → 3-col
    - Login split layout collapses to single column on mobile
    - Navbar collapses to hamburger/bottom nav on mobile
    - _Requirements: Responsive layout_

- [x] 15. Final checkpoint — full app review
  - Verify all 7 pages render without errors
  - Confirm mock data covers all UI states (upcoming, ongoing, past, waitlist, closed, national)
  - Confirm bookmark, registration, and notification read state persist within session
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- All data is mock/static — no API calls, no localStorage persistence required
- Registration and bookmark state lives in `AppContext` and resets on page refresh (session-only)
- The Admin page is accessible to any logged-in user (no role-based auth needed for mock)
- Checkpoints ensure incremental validation before moving to the next phase
