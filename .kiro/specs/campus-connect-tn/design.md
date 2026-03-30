# CampusConnect TN — Design Document

## Overview

CampusConnect TN is a multi-college event discovery and participation platform for students across Tamil Nadu. It enables students from 10 participating colleges to discover, register for, and track inter-college events — from hackathons to cultural fests — all in one place.

The application is a single-page React app (client-side only) with no backend. All data is mock/static. State is managed in-memory with session-level persistence for bookmarks and notifications.

**Tech Stack:**
- React 18 (functional components, hooks)
- Tailwind CSS + shadcn/ui component library
- React Router v6 for client-side routing
- date-fns for date/countdown utilities
- Lucide React for icons

**Design System:**
- Body font: DM Sans
- Heading font: Syne
- Primary nav/header: Deep Navy `#1E2A4A`
- Primary action color: Royal Blue `#2563EB`
- Cards: white background, subtle box-shadow
- Theme: light only

**Participating Colleges with Accent Colors:**

| College | Accent |
|---|---|
| SKCT | `#F97316` (orange) |
| SKCET | `#8B5CF6` (violet) |
| Anna University | `#DC2626` (red) |
| PSG Tech | `#0891B2` (cyan) |
| NIT Trichy | `#16A34A` (green) |
| VIT Vellore | `#7C3AED` (purple) |
| CEG Chennai | `#B45309` (amber) |
| Thiagarajar College | `#0F766E` (teal) |
| Kongu Engineering College | `#BE185D` (pink) |
| Sri Ramakrishna Engineering College | `#1D4ED8` (blue) |

---

## Architecture

The app follows a flat component architecture with a shared mock data layer and a lightweight React Context for global state (auth, bookmarks, notifications).

```
src/
├── data/
│   ├── colleges.ts        # College definitions + accent colors
│   ├── events.ts          # 15+ mock events
│   ├── users.ts           # Mock user profiles
│   └── notifications.ts   # Mock notification feed
├── context/
│   └── AppContext.tsx      # Auth, bookmarks, notification state
├── pages/
│   ├── Login.tsx
│   ├── Home.tsx
│   ├── Explore.tsx
│   ├── EventDetail.tsx
│   ├── Passport.tsx
│   ├── Notifications.tsx
│   └── Admin.tsx
├── components/
│   ├── layout/
│   │   ├── AppShell.tsx    # Nav + sidebar wrapper
│   │   └── Navbar.tsx
│   ├── events/
│   │   ├── EventCard.tsx
│   │   ├── EventGrid.tsx
│   │   ├── CountdownTimer.tsx
│   │   └── RegistrationModal.tsx
│   ├── passport/
│   │   ├── BadgeCard.tsx
│   │   └── EventHistoryTable.tsx
│   ├── admin/
│   │   ├── KpiCard.tsx
│   │   ├── ApprovalRow.tsx
│   │   └── ActivityChart.tsx
│   └── ui/                # shadcn/ui re-exports
└── lib/
    └── utils.ts
```

### Routing

```
/              → Login
/home          → Home/Dashboard
/explore       → Explore
/events/:id    → Event Detail
/passport      → Participation Passport
/notifications → Notifications
/admin         → Admin Panel
```

All routes except `/` are protected — redirect to `/` if no user in context.

### State Management

A single `AppContext` holds:
- `currentUser` — logged-in user object (set on login)
- `bookmarks` — `Set<string>` of event IDs (session-persisted via `useState`)
- `notifications` — array with `read` flags
- `registrations` — `Map<eventId, RegistrationEntry>` tracking user registrations

No external state library needed given the mock-only scope.

---

## Components and Interfaces

### Login Page

Split layout: left panel (40%) shows college branding with dynamic accent color based on selected college dropdown; right panel (60%) has the login form.

- College selector dropdown populates left panel color + logo text
- Fields: College, Student ID, Password (mock validation — any non-empty values pass)
- On success: sets `currentUser` in context, redirects to `/home`
- No guest login option

### Home / Dashboard

Top section: personalized greeting + 4 KPI cards (Events This Month, Registered, Bookmarked, Colleges Visited).

Toggle: "My College" / "All TN" — filters event grid to college-specific or all events.

Category filter pills: Technical, Cultural, Sports, Workshop, Hackathon, All.

Event grid: 3-column responsive grid of `EventCard` components.

National Competitions strip: horizontal scroll strip at bottom showing events tagged `national: true`.

### Explore Page

Full-width search bar + collapsible filter panel:
- College multi-select
- Category multi-select
- Date range picker (start/end)
- Status filter: Upcoming / Ongoing / Past / All

Results as `EventCard` grid. Each card has a bookmark toggle icon (filled/outline).

### Event Detail Page

- Cover image (Unsplash URL from mock data)
- Event title, college badge, category tag, date/time, venue
- Live countdown timer (days/hours/minutes/seconds) — hidden for past events
- Registration states:
  - **Open**: "Register Now" button → opens `RegistrationModal`
  - **Waitlist**: "Join Waitlist" button (event at capacity)
  - **Closed**: disabled "Registration Closed" button
  - **Past**: no registration UI; photo gallery shown instead
- `RegistrationModal`: name, DOB, college (dropdown), department, city, email, phone → success state with confirmation message

### Participation Passport

Stats row: Total Events, Colleges Visited, Badges Earned, Upcoming Registered.

Badge grid: each badge has icon, name, description, earned/locked state.

| Badge | Condition |
|---|---|
| First Event | Registered for ≥1 event |
| Multi-College Explorer | Attended events at ≥3 different colleges |
| Hackathon Veteran | Registered for ≥3 hackathon events |

Event history table: event name, college, date, category, status (Attended / Upcoming / Waitlisted).

### Notifications Page

Notifications grouped by day (Today, Yesterday, Earlier).

Each notification has:
- Colored left border indicator: green (confirmed), amber (reminder), blue (info), red (cancelled)
- Title + body text
- Timestamp
- Read/unread state

Unread count badge shown in navbar.

### Admin Page (`/admin`)

KPI cards: Total Events, Pending Approvals, Registered Students, Active Colleges.

Pending approvals table: event name, college, submitted date, Approve / Reject action buttons.

7-day activity bar chart: registrations per day (mock data, rendered with inline SVG or a lightweight chart).

---

## Data Models

```typescript
// College
interface College {
  id: string;           // e.g. "nit-trichy"
  name: string;
  shortName: string;
  accentColor: string;  // hex
  logoText: string;     // initials for placeholder logo
}

// Event
interface Event {
  id: string;
  title: string;
  college: string;      // College.id
  category: 'Technical' | 'Cultural' | 'Sports' | 'Workshop' | 'Hackathon';
  date: string;         // ISO date string
  endDate?: string;
  venue: string;
  description: string;
  coverImage: string;   // Unsplash URL
  capacity: number;
  registered: number;
  status: 'upcoming' | 'ongoing' | 'past' | 'closed';
  national: boolean;
  gallery?: string[];   // Unsplash URLs, only for past events
}

// User
interface User {
  id: string;
  name: string;
  college: string;      // College.id
  department: string;
  studentId: string;
  email: string;
  avatar?: string;
  registrations: string[]; // Event IDs
}

// Registration
interface Registration {
  eventId: string;
  userId: string;
  name: string;
  dob: string;
  college: string;
  department: string;
  city: string;
  email: string;
  phone: string;
  status: 'confirmed' | 'waitlisted';
  registeredAt: string;
}

// Notification
interface Notification {
  id: string;
  type: 'confirmed' | 'reminder' | 'info' | 'cancelled';
  title: string;
  body: string;
  timestamp: string;    // ISO
  read: boolean;
  eventId?: string;
}

// Badge
interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;         // Lucide icon name
  condition: (registrations: Registration[]) => boolean;
}
```

### Mock Data Seed

15+ events including:
- HackFest TN (NIT Trichy, Hackathon, upcoming, national)
- Pragyan (NIT Trichy, Technical, upcoming)
- Kurukshetra (CEG Chennai, Cultural, upcoming)
- Coimbatore Tech Summit (PSG Tech, Technical, upcoming)
- SKCT Innovate (SKCT, Workshop, upcoming)
- VIT TechFest (VIT Vellore, Technical, ongoing)
- Anna University Symposium (Anna University, Technical, past — with gallery)
- PSG Cultural Fest (PSG Tech, Cultural, past — with gallery)
- Thiagarajar Sports Meet (Thiagarajar College, Sports, past — with gallery)
- 2+ events with `registered >= capacity` (waitlist state)
- 1+ event with `status: 'closed'`

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

