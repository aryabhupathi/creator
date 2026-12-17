export type WebsiteAccentKey = "purple" | "charcoal" | "orange" | "red";
export type WebsiteFontKey = "Geist" | "Figtree" | "DM Sans" | "Urbanist";
export interface CallRequest {
  id: string;
  callerName: string;
  handle: string;
  initial: string;
  type: "Video" | "Voice";
  durationMin: number;
  amountInr: number;
  whenLabel: string;
  whenFullLabel: string;
  respondIn: string;
  badgeText: string;
  fanSince: string;
  conflictWarning?: string;
  message: string;
  fullMessage: string;
  category: "fan" | "brand";
}
export interface UpcomingCall {
  id: string;
  callerName: string;
  initial: string;
  dayTop: string;
  dayNum: string;
  isToday?: boolean;
  timeRange: string;
  type: "Video" | "Voice";
  durationMin: number;
  amountInr: number;
  startsInLabel: string;
  dateLabel: string;
  category: "fan" | "brand";
}
export interface TimeSlot {
  id: string;
  start: string;
  end: string;
}
export type DayName =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";
export interface DayAvailability {
  day: DayName;
  enabled: boolean;
  slots: TimeSlot[];
}
export interface UnavailableOverride {
  id: string;
  month: string;
  rangeLabel: string;
  title: string;
  subtitle: string;
  days: number[];
}
export const WEBSITE_ACCENTS: Record<
  WebsiteAccentKey,
  { label: string; hex: string; hover: string; tint: string }
> = {
  purple: {
    label: "Purple",
    hex: "#592eff",
    hover: "#3f1fd1",
    tint: "#f1edff",
  },
  charcoal: {
    label: "Charcoal",
    hex: "#2b2b2b",
    hover: "#4a4a4a",
    tint: "#f1f0ec",
  },
  orange: {
    label: "Orange",
    hex: "#ff4d00",
    hover: "#c23a00",
    tint: "#fff1eb",
  },
  red: {
    label: "Red",
    hex: "#e9281f",
    hover: "#b91a12",
    tint: "#ffeceb",
  },
};
export const WEBSITE_FONTS: {
  key: WebsiteFontKey;
  label: string;
  cssVar: string;
  tagline: string;
}[] = [
  {
    key: "Geist",
    label: "Geist",
    cssVar: "var(--font-geist)",
    tagline: "Clean & modern",
  },
  {
    key: "Figtree",
    label: "Figtree",
    cssVar: "var(--font-figtree)",
    tagline: "Friendly & rounded",
  },
  {
    key: "DM Sans",
    label: "DM Sans",
    cssVar: "var(--font-dm-sans)",
    tagline: "Geometric & crisp",
  },
  {
    key: "Urbanist",
    label: "Urbanist",
    cssVar: "var(--font-urbanist)",
    tagline: "Editorial & airy",
  },
];
export const INITIAL_CALL_REQUESTS: CallRequest[] = [
  {
    id: "req-priya",
    callerName: "Priya Sharma",
    handle: "@priya.wellness",
    initial: "P",
    type: "Video",
    durationMin: 30,
    amountInr: 1500,
    whenLabel: "Thu, Oct 8 · 4:00 – 4:30 PM",
    whenFullLabel: "Thu, Oct 8 · 4:00 – 4:30 PM IST",
    respondIn: "Respond in 22h",
    badgeText: "First-time booking",
    fanSince: "Fan since Aug 2026",
    conflictWarning:
      "1 other request for this time · the first one you accept gets the slot",
    message:
      "“Excited to chat about my wellness routine — first time booking!”",
    fullMessage:
      "“Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.”",
    category: "fan",
  },
  {
    id: "req-rohan",
    callerName: "Rohan Mehta",
    handle: "@rohan.lifts",
    initial: "R",
    type: "Voice",
    durationMin: 15,
    amountInr: 800,
    whenLabel: "Fri, Oct 9 · 11:00 – 11:15 AM",
    whenFullLabel: "Fri, Oct 9 · 11:00 – 11:15 AM IST",
    respondIn: "Respond in 40h",
    badgeText: "Booked 2 calls before",
    fanSince: "Fan since Mar 2026",
    message: "“Quick fitness Q&A, following up on your last reel.”",
    fullMessage:
      "“Quick fitness Q&A, following up on your last reel. Wanted to ask about Zone 2 pacing alongside strength days.”",
    category: "fan",
  },
];
export const INITIAL_BRAND_REQUESTS: CallRequest[] = [
  {
    id: "req-zomato",
    callerName: "Zomato Brand Team",
    handle: "@zomato",
    initial: "Z",
    type: "Video",
    durationMin: 30,
    amountInr: 12000,
    whenLabel: "Fri, Oct 9 · 3:00 – 3:30 PM",
    whenFullLabel: "Fri, Oct 9 · 3:00 – 3:30 PM IST",
    respondIn: "Respond in 18h",
    badgeText: "AI vetted · ₹50k–₹75k budget",
    fanSince: "Campaign · Festive Wellness",
    message:
      "“AI agent confirmed deliverables (2 reels + 3 stories) and Q4 timeline.”",
    fullMessage:
      "“AI agent confirmed deliverables (2 reels + 3 stories) and Q4 timeline. Looking to finalize creative brief on a 30 min call.”",
    category: "brand",
  },
  {
    id: "req-lenskart",
    callerName: "Lenskart Studio",
    handle: "@lenskart",
    initial: "L",
    type: "Video",
    durationMin: 20,
    amountInr: 8500,
    whenLabel: "Sat, Oct 10 · 11:00 – 11:20 AM",
    whenFullLabel: "Sat, Oct 10 · 11:00 – 11:20 AM IST",
    respondIn: "Respond in 32h",
    badgeText: "AI vetted · Paid collab",
    fanSince: "Campaign · Activewear Frames",
    message:
      "“Interested in a creator studio shoot collab for our new lightweight collection.”",
    fullMessage:
      "“Interested in a creator studio shoot collab for our new lightweight collection. Budget approved, flexible on shoot dates.”",
    category: "brand",
  },
];
export const INITIAL_UPCOMING_CALLS: UpcomingCall[] = [
  {
    id: "up-kabir",
    callerName: "Kabir Singh",
    initial: "K",
    dayTop: "TODAY",
    dayNum: "5",
    isToday: true,
    timeRange: "4:00 – 4:30 PM",
    type: "Video",
    durationMin: 30,
    amountInr: 1500,
    startsInLabel: "Starts in 2h 15m",
    dateLabel: "Today · 4:00 PM · Video · 30 min",
    category: "fan",
  },
  {
    id: "up-ananya",
    callerName: "Ananya Rao",
    initial: "A",
    dayTop: "WED",
    dayNum: "7",
    timeRange: "6:00 – 6:15 PM",
    type: "Voice",
    durationMin: 15,
    amountInr: 800,
    startsInLabel: "Details",
    dateLabel: "Wed, Oct 7 · 6:00 PM · Voice · 15 min",
    category: "fan",
  },
  {
    id: "up-meera",
    callerName: "Meera Iyer",
    initial: "M",
    dayTop: "SAT",
    dayNum: "10",
    timeRange: "12:00 – 12:30 PM",
    type: "Video",
    durationMin: 30,
    amountInr: 1500,
    startsInLabel: "Details",
    dateLabel: "Sat, Oct 10 · 12:00 PM · Video · 30 min",
    category: "fan",
  },
];
export const INITIAL_WEEKLY_HOURS: DayAvailability[] = [
  {
    day: "Monday",
    enabled: true,
    slots: [
      { id: "mon-1", start: "10:00 AM", end: "1:00 PM" },
      { id: "mon-2", start: "3:00 PM", end: "6:00 PM" },
    ],
  },
  {
    day: "Tuesday",
    enabled: true,
    slots: [
      { id: "tue-1", start: "10:00 AM", end: "1:00 PM" },
      { id: "tue-2", start: "2:00 PM", end: "6:00 PM" },
    ],
  },
  {
    day: "Wednesday",
    enabled: true,
    slots: [{ id: "wed-1", start: "10:00 AM", end: "6:00 PM" }],
  },
  {
    day: "Thursday",
    enabled: true,
    slots: [
      { id: "thu-1", start: "11:00 AM", end: "1:00 PM" },
      { id: "thu-2", start: "2:00 PM", end: "6:00 PM" },
    ],
  },
  {
    day: "Friday",
    enabled: true,
    slots: [{ id: "fri-1", start: "10:00 AM", end: "4:00 PM" }],
  },
  {
    day: "Saturday",
    enabled: true,
    slots: [{ id: "sat-1", start: "11:00 AM", end: "2:00 PM" }],
  },
  {
    day: "Sunday",
    enabled: false,
    slots: [],
  },
];
export const INITIAL_UNAVAILABLE_DAYS: UnavailableOverride[] = [
  {
    id: "unavail-1",
    month: "OCT",
    rangeLabel: "15–18",
    title: "Travelling",
    subtitle: "Unavailable all day",
    days: [15, 16, 17, 18],
  },
];
export const TIME_OPTIONS = [
  "8:00 AM",
  "8:30 AM",
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
  "9:30 PM",
];
export const DECLINE_REASONS = [
  "I’m not available then",
  "Not something I offer",
  "Fully booked this week",
  "Other",
];
export const BOOKED_OCTOBER_CALLS = [
  {
    day: 21,
    name: "Ananya Rao",
    detail: "Wed, Oct 21 · 6:00 PM · Voice",
  },
  {
    day: 22,
    name: "Mamaearth",
    detail: "Thu, Oct 22 · 2:00 PM · Video",
  },
];
export interface PastCall {
  id: string;
  callerName: string;
  handle: string;
  initial: string;
  dateLabel: string;
  type: "Video" | "Voice";
  durationMin: number;
  amountInr: number;
  status: "Completed" | "Refunded";
}
export const INITIAL_PAST_CALLS: PastCall[] = [
  {
    id: "past-vikram",
    callerName: "Vikram Desai",
    handle: "@vikram.runs",
    initial: "V",
    dateLabel: "Tue, Sep 29 · 5:00 – 5:30 PM",
    type: "Video",
    durationMin: 30,
    amountInr: 1500,
    status: "Completed",
  },
  {
    id: "past-myntra",
    callerName: "Myntra Creator Studio",
    handle: "@myntra",
    initial: "M",
    dateLabel: "Fri, Sep 25 · 2:00 – 2:30 PM",
    type: "Video",
    durationMin: 30,
    amountInr: 9500,
    status: "Completed",
  },
  {
    id: "past-neha",
    callerName: "Neha Kapoor",
    handle: "@neha.yoga",
    initial: "N",
    dateLabel: "Mon, Sep 21 · 11:30 – 11:45 AM",
    type: "Voice",
    durationMin: 15,
    amountInr: 800,
    status: "Completed",
  },
];
export const MAYA_HIGHLIGHTS = [
  "Yoga",
  "Recipes",
  "Studio",
  "Q&A",
  "Travel",
  "Tips",
];
