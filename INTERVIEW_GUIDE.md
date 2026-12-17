# Creators.app — Architecture & Interview Walkthrough Guide

This document summarizes everything built in this project, the tools and libraries used, how the screens and state connect end-to-end, and clear talking points you can use in your frontend / full-stack interview.

---

## 1. Tech Stack & Why Each Tool Was Chosen

| Layer | Choice | Why (Interview Talking Point) |
|---|---|---|
| **Framework** | **Next.js (App Router) + TypeScript** | Gives clean file-based routing for multi-step flows (`/auth`, `/onboarding/*`, `/dashboard/*`), strict type safety across state transitions, and zero-CLS font loading via `next/font/google`. |
| **Styling** | **Tailwind CSS v4 + CSS Variables** (`src/app/globals.css`) | Design tokens (`#592eff`, `#f1f0ec`, `#18171d`, `#e2e0e6`, `#e5484d`) are defined once as CSS custom properties and reused consistently across every card, modal, and state. |
| **Typography** | **Geist** (primary UI) + **Figtree, DM Sans, Urbanist, Inter** (`src/app/layout.tsx`) | Loaded via `next/font/google` so switching fonts in the `3g` Website Customizer updates the live preview instantaneously with no layout shift. |
| **Icons** | **`@phosphor-icons/react`** | Matches the exact icon family used in the Figma design (`Calendar`, `VideoCamera`, `Phone`, `Handshake`, `Sparkle`, `Shield`, `Wallet`, `PushPin`, `SealCheck`, etc.). |
| **Image Cropping** | **`react-easy-crop`** (`src/components/onboarding/PhotoCropModal.tsx`) | Powers the circular 1:1 crop stage (`300 × 300px` output via HTML5 `<canvas>`) and zoom slider for the `3f` profile photo step. |
| **State & Persistence** | **React Context + `localStorage`** (`src/store/app-store.tsx`) | Connects onboarding data (name, handle, avatar, theme) directly to the dashboard and makes bookings/availability actions (accept, decline + undo, copy hours, save guards) fully stateful without a backend. |

---

## 2. Project File Map & Responsibilities

```text
src/
├── app/
│   ├── globals.css                        # Exact Figma color variables & scrollbar styles
│   ├── layout.tsx                         # Google Fonts setup + <AppProvider> wrapper
│   ├── page.tsx                           # Landing Page (Lo-Fi Dummy) -> /auth
│   ├── auth/page.tsx                      # 3a (Email/Phone/OAuth), 3b (Password + Recovery), 3c (Signup), 3e (OTP)
│   ├── onboarding/
│   │   ├── profile/page.tsx               # 3f Profile Completion + error states
│   │   └── website/page.tsx               # 3g Live Storefront Customizer (Color & Font)
│   └── dashboard/
│       ├── layout.tsx                     # Persistent Sidebar + FloatingBookingPill + GlobalCallAlertModal + C41 guard
│       ├── page.tsx                       # Home dashboard placeholder (C51 / C51b global alert preview)
│       └── bookings/
│           ├── page.tsx                   # Switches between C0 (alt) Hero & C1 Calls Dashboard
│           └── availability/page.tsx      # C5 Weekly Hours, C25 slots, C26/C27/C40/C41/C42
├── components/
│   ├── DemoControls.tsx                   # Collapsible reviewer controls docked in Sidebar (C0/C1, 10m/Live, Quick Jump)
│   ├── onboarding/
│   │   ├── PhotoCropModal.tsx             # 3f 300x300 circular cropper + upload-failed banner
│   │   └── StorefrontPreview.tsx          # 3g scrollable Maya Chen storefront preview
│   ├── dashboard/
│   │   ├── Sidebar.tsx                    # 266px persistent nav with dirty-state route interception
│   │   └── FloatingBookingPill.tsx        # Bottom-right creator.link/aisha Copy + Open preview modal
│   └── bookings/
│       ├── BookingsOnboardingHero.tsx     # C0 (alt) dark hero + 2-step setup checklist
│       ├── CallsDashboard.tsx             # C1, C32 toast, C48, C49 menu, C50 live join
│       ├── FanRequestDrawer.tsx           # C23 500px right slide-over drawer
│       ├── DeclineRequestModal.tsx        # C36 decline reasons + message + automatic refund notice
│       ├── UnavailableDaysModal.tsx       # C27 Oct calendar + booked-call conflict warning
│       ├── CopyHoursPopover.tsx           # C26 / C26b smart matching-day copy popover
│       └── GlobalCallAlertModal.tsx       # C51 / C51b top-right alert + interactive Video Lobby modal
├── data/
│   └── mock-data.ts                       # Typed models, Maya Chen storefront data, sample calls & hours
└── store/
    └── app-store.tsx                      # Centralized state machine & localStorage persistence
```

---

## 3. How the Flows Connect End-to-End

### Flow A: Creator Registration & Onboarding (`/auth` → `/onboarding/profile` → `/onboarding/website`)
1. **Landing (`/`)** → Clicking **Sign In**, **Join as a Creator**, or **Get Started** navigates to `/auth`.
2. **Auth State Machine (`/auth`)**:
   - **Email Path (`3a`)**: Validates email format (`Please enter a valid email address.`). Entering `aanya@example.com` branches to **Existing Account (`3b`)** (password check + **Forgot password?** → `3b-recovery-1` → `3b-recovery-2`); any other valid email branches to **New Account (`3c`)** with 8+ char / letter / number / symbol validation.
   - **Phone Path (`3a-phone` → `3e`)**: Clicking **Use Mobile Number** switches to the `+91` input and transitions to the 6-digit OTP boxes with a live 30-second resend timer and paste/backspace keyboard navigation.
   - **Social Auth**: Google and Apple buttons set session profile defaults and advance directly to `/onboarding/profile`.
3. **Profile Completion (`/onboarding/profile` — `3f`)**:
   - Collects **Photo** (via `<input type="file">` or *"Use sample photo"*), **First Name**, **Last Name**, and **Username**.
   - Uploading opens `PhotoCropModal`, which crops to a `300×300px` circular JPEG on an HTML5 `<canvas>` and updates the avatar preview (`PRO-002` `"Replace Photo"`).
   - Enforces missing photo, >5 MB / invalid format, and taken-username (`taken`, `maya`, `karina`) errors with clickable handle suggestions (`aanya.kapoor`, `aanya_k`, `itsaanya`).
4. **Website Customizer (`/onboarding/website` — `3g`)**:
   - Saves profile state into `AppProvider` (`localStorage`) and renders `StorefrontPreview` inside a `800×763px` browser frame using the user's chosen username.
   - Selecting any of the **4 Accent Colors** (`Purple`, `Charcoal`, `Orange`, `Red`) or **4 Fonts** (`Geist`, `Figtree`, `DM Sans`, `Urbanist`) updates CSS styles on `StorefrontPreview` in real time.
   - Clicking **Continue to Dashboard** opens the **First-Time Bookings Hero (`C0 alt`)**; clicking **Skip for now** opens the **Active Calls Dashboard (`C1`)**.

---

### Flow B: Bookings & Availability (`/dashboard/bookings` ↔ `/dashboard/bookings/availability`)
All dashboard routes share `src/app/dashboard/layout.tsx`, which mounts the **266px `Sidebar`**, **`FloatingBookingPill`**, **`GlobalCallAlertModal`**, and **`DemoControls`**.

1. **First-Time Intro vs. Active Calls (`C0 alt` vs `C1`)**:
   - `BookingsPage` reads `hasCompletedBookingsSetup` from `useAppStore()` to toggle between `BookingsOnboardingHero` and `CallsDashboard`.
2. **Managing Call Requests (`C1` → `C23` → `C36` → `C32`)**:
   - **Accept**: Moves the request (`Priya Sharma` or `Rohan Mehta`) out of `NEEDS YOUR RESPONSE` and appends it to `UPCOMING`.
   - **View details (`C23`)**: Opens the `500px` right slide-over `FanRequestDrawer` showing call type, slot conflict warning, ₹1,500 escrow hold note, and the fan's full message.
   - **Decline (`C36` → `C32`)**: Opens `DeclineRequestModal` with reason chips, 300-char optional message, booking-link toggle, and automatic-refund banner. Confirming removes the request and surfaces the green `C32` toast (`Request declined · Priya is refunded ₹1,500`) with a working **`Undo`** button that restores the request.
   - **More menu (`C49`), Upcoming `Details` & `Schedule a brand call`**: Each upcoming row's `Details` button opens a 500px slide-over drawer with single-call cancel, its `⋯` menu includes `Cancel all upcoming calls`, the header `Schedule a brand call` modal appends new confirmed brand calls, and the `Past calls` tab displays completed sessions and payouts.
3. **Time-Aware Call Alerts (`C48`, `C50`, `C51`, `C51b`)**:
   - Toggling `callTimingMode` (`Normal` / `10m Before` / `Live Now`) updates both the `UPCOMING` row + `Next call` dark card (`Opens at 3:50 PM` → `Join call` → `Join now`) AND triggers the top-right `GlobalCallAlertModal` on **any** dashboard page (`/dashboard` or `/dashboard/bookings/*`), which opens an interactive video lobby modal.
4. **Availability Editor & Guardrails (`/dashboard/bookings/availability`)**:
   - **Weekly Hours (`C5`, `C25`)**: Toggle days on/off, add/remove multiple time slots per day, and grey out already-used start times (`In use`).
   - **Copy Hours (`C26` / `C26b`)**: `CopyHoursPopover` compares slot signatures across days, disables days that already match (`Same hours`), badges inactive days (`Turns it on`), and copies slots cleanly.
   - **Unavailable Days (`C27`)**: `UnavailableDaysModal` renders an interactive October 2026 calendar, disables existing overrides (`Oct 15–18`), and dynamically checks `BOOKED_OCTOBER_CALLS` to surface an amber `#fff4e5` conflict warning if selected days overlap booked calls (`Ananya Rao`, `Mamaearth`).
   - **Save & Unsaved-Changes Guards (`C40`, `C40b`, `C41`, `C42`)**: Editing any hour, override, or booking rule marks `isAvailabilityDirty = true` (activating `#18171d` `Save availability`). Navigating away via `← Bookings` or the `Sidebar` triggers **`C41`** (`Discard` / `Keep editing` / `Save and leave`); switching to the `Pricing` tab triggers **`C42`** (`Discard` / `Stay on Availability`). Saving runs `C40` (`Saving…`) and displays the `C40b` green confirmation toast.

---

## 4. Key Engineering Highlights for Your Interview
- **Single-source design tokens**: Extracted exact hex values, spacing, border radii, and font scales from Figma into `globals.css` rather than relying on generic component-library defaults.
- **Guardrails & Edge Cases**: Implemented every non-happy-path state designed in Figma — 6 auth/profile validation & upload errors, competing-slot warnings, duplicate-day detection in Copy Hours, booked-call conflict detection in Unavailable Days, undoable refunds, and dirty-state route interception across both internal tabs and sidebar navigation.
- **Reviewer ergonomics**: Built `DemoControls` so an interviewer can inspect time-gated states (`10m Before`, `Live Now`, `C0` vs `C1`) in one click without changing code.
