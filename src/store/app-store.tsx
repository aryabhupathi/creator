"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import {
  CallRequest,
  DayAvailability,
  INITIAL_BRAND_REQUESTS,
  INITIAL_CALL_REQUESTS,
  INITIAL_PAST_CALLS,
  INITIAL_UNAVAILABLE_DAYS,
  INITIAL_UPCOMING_CALLS,
  INITIAL_WEEKLY_HOURS,
  PastCall,
  UnavailableOverride,
  UpcomingCall,
  WebsiteAccentKey,
  WebsiteFontKey,
} from "@/data/mock-data";
export type CallTimingMode = "normal" | "ten_min_before" | "live_now";
export interface ProfileState {
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  username: string;
  avatarUrl: string;
  websiteAccent: WebsiteAccentKey;
  websiteFont: WebsiteFontKey;
}
export interface BookingRulesState {
  breakMin: string;
  noticeHours: string;
  bookAheadDays: string;
}
export interface UserAccount {
  email: string;
  phone: string;
  password: string;
  onboardingComplete: boolean;
  hasCompletedBookingsSetup: boolean;
  profile: ProfileState;
}
function normalizePhoneDigits(phone: string) {
  return phone.replace(/\D/g, "").slice(-10);
}
interface AppContextValue {
  profile: ProfileState;
  setProfile: React.Dispatch<React.SetStateAction<ProfileState>>;
  activeAccountKey: string | null;
  accounts: Record<string, UserAccount>;
  findAccountByEmail: (email: string) => UserAccount | undefined;
  findAccountByPhone: (phone: string) => UserAccount | undefined;
  registerAccount: (opts: {
    email?: string;
    phone?: string;
    password?: string;
  }) => UserAccount;
  loginWithPassword: (
    email: string,
    password: string,
  ) => { ok: boolean; account?: UserAccount };
  loginOrRegisterByPhone: (phone: string) => {
    account: UserAccount;
    isNew: boolean;
  };
  resetAccountPassword: (email: string, newPassword: string) => boolean;
  markOnboardingComplete: (bookingsSetup?: boolean) => void;
  logoutAccount: () => void;
  hasCompletedBookingsSetup: boolean;
  setHasCompletedBookingsSetup: (val: boolean) => void;
  fanRequests: CallRequest[];
  brandRequests: CallRequest[];
  upcomingCalls: UpcomingCall[];
  pastCalls: PastCall[];
  acceptRequest: (id: string) => void;
  declineRequest: (
    id: string,
    reason: string,
    note: string,
    sendLink: boolean,
  ) => void;
  scheduleBrandCall: (
    brandName: string,
    dateStr: string,
    timeStr: string,
    amountInr: number,
  ) => void;
  cancelUpcomingCall: (id: string) => void;
  lastDeclined: { request: CallRequest; message: string } | null;
  undoLastDecline: () => void;
  dismissLastDeclineToast: () => void;
  cancelAllUpcoming: () => void;
  resetBookingsDemo: () => void;
  callTimingMode: CallTimingMode;
  setCallTimingMode: (mode: CallTimingMode) => void;
  globalAlertDismissed: boolean;
  setGlobalAlertDismissed: (val: boolean) => void;
  inCallLobby: boolean;
  setInCallLobby: (val: boolean) => void;
  timezone: string;
  setTimezone: (tz: string) => void;
  weeklyHours: DayAvailability[];
  setWeeklyHours: (next: DayAvailability[]) => void;
  unavailableDays: UnavailableOverride[];
  setUnavailableDays: (next: UnavailableOverride[]) => void;
  bookingRules: BookingRulesState;
  setBookingRules: (next: BookingRulesState) => void;
  isAvailabilityDirty: boolean;
  saveAvailability: () => Promise<void>;
  discardAvailabilityChanges: () => void;
  isSavingAvailability: boolean;
  availabilitySavedToast: boolean;
  dismissAvailabilitySavedToast: () => void;
  simulateUploadFail: boolean;
  setSimulateUploadFail: (v: boolean) => void;
}
const EMPTY_PROFILE: ProfileState = {
  email: "",
  phone: "",
  firstName: "",
  lastName: "",
  username: "",
  avatarUrl: "",
  websiteAccent: "purple",
  websiteFont: "Geist",
};
const SEEDED_AANYA_PROFILE: ProfileState = {
  email: "aanya@example.com",
  phone: "+91 98765 43210",
  firstName: "Aanya",
  lastName: "Kapoor",
  username: "aanya",
  avatarUrl: "/images/creator-avatar.png",
  websiteAccent: "purple",
  websiteFont: "Geist",
};
const INITIAL_ACCOUNTS: Record<string, UserAccount> = {
  "aanya@example.com": {
    email: "aanya@example.com",
    phone: "+91 98765 43210",
    password: "Aanya@123",
    onboardingComplete: true,
    hasCompletedBookingsSetup: true,
    profile: SEEDED_AANYA_PROFILE,
  },
};
const DEFAULT_RULES: BookingRulesState = {
  breakMin: "15 min",
  noticeHours: "24 hours",
  bookAheadDays: "30 days ahead",
};
const STORAGE_KEY = "creators_app_demo_v2";
const AppContext = createContext<AppContextValue | null>(null);
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [accounts, setAccounts] =
    useState<Record<string, UserAccount>>(INITIAL_ACCOUNTS);
  const [activeAccountKey, setActiveAccountKey] = useState<string | null>(
    "aanya@example.com",
  );
  const [profile, setProfileState] = useState<ProfileState>(SEEDED_AANYA_PROFILE);
  const [hasCompletedBookingsSetup, setHasCompletedBookingsSetupState] =
    useState(true);
  const [fanRequests, setFanRequests] = useState<CallRequest[]>(
    INITIAL_CALL_REQUESTS,
  );
  const [brandRequests, setBrandRequests] = useState<CallRequest[]>(
    INITIAL_BRAND_REQUESTS,
  );
  const [upcomingCalls, setUpcomingCalls] = useState<UpcomingCall[]>(
    INITIAL_UPCOMING_CALLS,
  );
  const [pastCalls, setPastCalls] = useState<PastCall[]>(INITIAL_PAST_CALLS);
  const [lastDeclined, setLastDeclined] = useState<{
    request: CallRequest;
    message: string;
  } | null>(null);
  const [callTimingMode, setCallTimingModeState] =
    useState<CallTimingMode>("normal");
  const [globalAlertDismissed, setGlobalAlertDismissed] = useState(false);
  const [inCallLobby, setInCallLobby] = useState(false);
  const [timezone, setTimezoneState] = useState("Asia/Kolkata (IST)");
  const [savedWeeklyHours, setSavedWeeklyHours] =
    useState<DayAvailability[]>(INITIAL_WEEKLY_HOURS);
  const [weeklyHours, setWeeklyHoursState] =
    useState<DayAvailability[]>(INITIAL_WEEKLY_HOURS);
  const [savedUnavailable, setSavedUnavailable] = useState<
    UnavailableOverride[]
  >(INITIAL_UNAVAILABLE_DAYS);
  const [unavailableDays, setUnavailableDaysState] = useState<
    UnavailableOverride[]
  >(INITIAL_UNAVAILABLE_DAYS);
  const [savedRules, setSavedRules] =
    useState<BookingRulesState>(DEFAULT_RULES);
  const [bookingRules, setBookingRulesState] =
    useState<BookingRulesState>(DEFAULT_RULES);
  const [isAvailabilityDirty, setIsAvailabilityDirty] = useState(false);
  const [isSavingAvailability, setIsSavingAvailability] = useState(false);
  const [availabilitySavedToast, setAvailabilitySavedToast] = useState(false);
  const [simulateUploadFail, setSimulateUploadFail] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.accounts && typeof parsed.accounts === "object") {
          const merged = { ...INITIAL_ACCOUNTS, ...parsed.accounts };
          setAccounts(merged);
          const key =
            parsed.activeAccountKey !== undefined
              ? parsed.activeAccountKey
              : "aanya@example.com";
          setActiveAccountKey(key);
          if (key && merged[key]) {
            setProfileState(merged[key].profile);
            setHasCompletedBookingsSetupState(
              merged[key].hasCompletedBookingsSetup,
            );
            if (!merged[key].hasCompletedBookingsSetup) {
              setFanRequests([]);
              setBrandRequests([]);
              setUpcomingCalls([]);
              setPastCalls([]);
            }
          } else if (parsed.profile) {
            setProfileState(parsed.profile);
          }
        }
      }
    } catch {}
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          accounts,
          activeAccountKey,
          profile,
          hasCompletedBookingsSetup,
        }),
      );
    } catch {}
  }, [accounts, activeAccountKey, profile, hasCompletedBookingsSetup, hydrated]);

  const setProfile: React.Dispatch<React.SetStateAction<ProfileState>> = (
    updater,
  ) => {
    const next = typeof updater === "function" ? updater(profile) : updater;
    setProfileState(next);
    if (activeAccountKey) {
      setAccounts((accMap) => {
        const cur = accMap[activeAccountKey];
        if (!cur) return accMap;
        return {
          ...accMap,
          [activeAccountKey]: {
            ...cur,
            email: next.email || cur.email,
            phone: next.phone || cur.phone,
            profile: next,
          },
        };
      });
    }
  };

  const setHasCompletedBookingsSetup = (val: boolean) => {
    setHasCompletedBookingsSetupState(val);
    if (activeAccountKey) {
      setAccounts((accMap) => {
        const cur = accMap[activeAccountKey];
        if (!cur) return accMap;
        return {
          ...accMap,
          [activeAccountKey]: { ...cur, hasCompletedBookingsSetup: val },
        };
      });
    }
  };

  const findAccountByEmail = (email: string) => {
    const clean = email.trim().toLowerCase();
    return Object.values(accounts).find(
      (a) => a.email.toLowerCase() === clean,
    );
  };

  const findAccountByPhone = (phone: string) => {
    const targetDigits = normalizePhoneDigits(phone);
    if (!targetDigits) return undefined;
    return Object.values(accounts).find(
      (a) => normalizePhoneDigits(a.phone) === targetDigits,
    );
  };

  const registerAccount = (opts: {
    email?: string;
    phone?: string;
    password?: string;
  }) => {
    const cleanEmail = (opts.email || "").trim().toLowerCase();
    const cleanPhone = (opts.phone || "").trim();
    const key = cleanEmail || `phone:${normalizePhoneDigits(cleanPhone)}`;
    const freshProfile: ProfileState = {
      ...EMPTY_PROFILE,
      email: cleanEmail,
      phone: cleanPhone,
    };
    const nextAccount: UserAccount = {
      email: cleanEmail,
      phone: cleanPhone,
      password: opts.password || "",
      onboardingComplete: false,
      hasCompletedBookingsSetup: false,
      profile: freshProfile,
    };
    setAccounts((prev) => ({ ...prev, [key]: nextAccount }));
    setActiveAccountKey(key);
    setProfileState(freshProfile);
    setHasCompletedBookingsSetupState(false);
    setFanRequests([]);
    setBrandRequests([]);
    setUpcomingCalls([]);
    setPastCalls([]);
    return nextAccount;
  };

  const loginWithPassword = (email: string, password: string) => {
    const clean = email.trim().toLowerCase();
    const entry = Object.entries(accounts).find(
      ([, a]) => a.email.toLowerCase() === clean,
    );
    if (!entry) return { ok: false };
    const [key, acc] = entry;
    if (acc.password !== password) return { ok: false };
    setActiveAccountKey(key);
    setProfileState(acc.profile);
    setHasCompletedBookingsSetupState(acc.hasCompletedBookingsSetup);
    if (acc.hasCompletedBookingsSetup) {
      setFanRequests(INITIAL_CALL_REQUESTS);
      setBrandRequests(INITIAL_BRAND_REQUESTS);
      setUpcomingCalls(INITIAL_UPCOMING_CALLS);
      setPastCalls(INITIAL_PAST_CALLS);
    } else {
      setFanRequests([]);
      setBrandRequests([]);
      setUpcomingCalls([]);
      setPastCalls([]);
    }
    return { ok: true, account: acc };
  };

  const loginOrRegisterByPhone = (phone: string) => {
    const targetDigits = normalizePhoneDigits(phone);
    const existingEntry = Object.entries(accounts).find(
      ([, a]) => normalizePhoneDigits(a.phone) === targetDigits,
    );
    if (existingEntry) {
      const [key, acc] = existingEntry;
      setActiveAccountKey(key);
      setProfileState(acc.profile);
      setHasCompletedBookingsSetupState(acc.hasCompletedBookingsSetup);
      if (acc.hasCompletedBookingsSetup) {
        setFanRequests(INITIAL_CALL_REQUESTS);
        setBrandRequests(INITIAL_BRAND_REQUESTS);
        setUpcomingCalls(INITIAL_UPCOMING_CALLS);
        setPastCalls(INITIAL_PAST_CALLS);
      } else {
        setFanRequests([]);
        setBrandRequests([]);
        setUpcomingCalls([]);
        setPastCalls([]);
      }
      return { account: acc, isNew: false };
    }
    const formattedPhone = phone.trim().startsWith("+")
      ? phone.trim()
      : `+91 ${phone.trim()}`;
    const acc = registerAccount({ phone: formattedPhone });
    return { account: acc, isNew: true };
  };

  const resetAccountPassword = (email: string, newPassword: string) => {
    const clean = email.trim().toLowerCase();
    const entry = Object.entries(accounts).find(
      ([, a]) => a.email.toLowerCase() === clean,
    );
    if (!entry) return false;
    const [key, acc] = entry;
    setAccounts((prev) => ({
      ...prev,
      [key]: { ...acc, password: newPassword },
    }));
    return true;
  };

  const markOnboardingComplete = (bookingsSetup?: boolean) => {
    if (typeof bookingsSetup === "boolean") {
      setHasCompletedBookingsSetupState(bookingsSetup);
    }
    if (activeAccountKey) {
      setAccounts((accMap) => {
        const cur = accMap[activeAccountKey];
        if (!cur) return accMap;
        return {
          ...accMap,
          [activeAccountKey]: {
            ...cur,
            onboardingComplete: true,
            hasCompletedBookingsSetup:
              typeof bookingsSetup === "boolean"
                ? bookingsSetup
                : cur.hasCompletedBookingsSetup,
          },
        };
      });
    }
  };

  const logoutAccount = () => {
    setActiveAccountKey(null);
    setProfileState(EMPTY_PROFILE);
  };
  const setCallTimingMode = (mode: CallTimingMode) => {
    setCallTimingModeState(mode);
    setGlobalAlertDismissed(false);
  };
  const acceptRequest = (id: string) => {
    const fan = fanRequests.find((r) => r.id === id);
    const brand = brandRequests.find((r) => r.id === id);
    const target = fan || brand;
    if (!target) return;
    if (fan) setFanRequests((prev) => prev.filter((r) => r.id !== id));
    if (brand) setBrandRequests((prev) => prev.filter((r) => r.id !== id));
    const newUpcoming: UpcomingCall = {
      id: `up-${target.id}`,
      callerName: target.callerName,
      initial: target.initial,
      dayTop: target.whenLabel.split(",")[0].toUpperCase(),
      dayNum: target.whenLabel.match(/\d+/)?.[0] || "8",
      timeRange: target.whenLabel.split("·")[1]?.trim() || "4:00 – 4:30 PM",
      type: target.type,
      durationMin: target.durationMin,
      amountInr: target.amountInr,
      startsInLabel: "Details",
      dateLabel: target.whenLabel,
      category: target.category,
    };
    setUpcomingCalls((prev) => [...prev, newUpcoming]);
  };
  const declineRequest = (
    id: string,
    reason: string,
    note: string,
    sendLink: boolean,
  ) => {
    void reason;
    void note;
    void sendLink;
    const fan = fanRequests.find((r) => r.id === id);
    const brand = brandRequests.find((r) => r.id === id);
    const target = fan || brand;
    if (!target) return;
    if (fan) setFanRequests((prev) => prev.filter((r) => r.id !== id));
    if (brand) setBrandRequests((prev) => prev.filter((r) => r.id !== id));
    const firstName = target.callerName.split(" ")[0];
    setLastDeclined({
      request: target,
      message: `Request declined · ${firstName} is refunded ₹${target.amountInr.toLocaleString("en-IN")}`,
    });
  };
  const undoLastDecline = () => {
    if (!lastDeclined) return;
    const req = lastDeclined.request;
    if (req.category === "fan") {
      setFanRequests((prev) => [req, ...prev]);
    } else {
      setBrandRequests((prev) => [req, ...prev]);
    }
    setLastDeclined(null);
  };
  const dismissLastDeclineToast = () => setLastDeclined(null);
  const cancelAllUpcoming = () => {
    setUpcomingCalls([]);
  };
  const scheduleBrandCall = (
    brandName: string,
    dateStr: string,
    timeStr: string,
    amountInr: number,
  ) => {
    const cleanName = brandName.trim() || "Brand Partner";
    const newCall: UpcomingCall = {
      id: `up-brand-${Date.now()}`,
      callerName: cleanName,
      initial: cleanName.charAt(0).toUpperCase(),
      dayTop: "TUE",
      dayNum: dateStr.match(/\d+/)?.[0] || "13",
      timeRange: timeStr,
      type: "Video",
      durationMin: 30,
      amountInr,
      startsInLabel: "Details",
      dateLabel: `${dateStr} · ${timeStr} · Video · 30 min`,
      category: "brand",
    };
    setUpcomingCalls((prev) => [...prev, newCall]);
  };
  const cancelUpcomingCall = (id: string) => {
    setUpcomingCalls((prev) => prev.filter((c) => c.id !== id));
  };
  const resetBookingsDemo = () => {
    setFanRequests(INITIAL_CALL_REQUESTS);
    setBrandRequests(INITIAL_BRAND_REQUESTS);
    setUpcomingCalls(INITIAL_UPCOMING_CALLS);
    setLastDeclined(null);
    setCallTimingModeState("normal");
    setGlobalAlertDismissed(false);
    setInCallLobby(false);
  };
  const setTimezone = (tz: string) => {
    setTimezoneState(tz);
    setIsAvailabilityDirty(true);
  };
  const setWeeklyHours = (next: DayAvailability[]) => {
    setWeeklyHoursState(next);
    setIsAvailabilityDirty(true);
  };
  const setUnavailableDays = (next: UnavailableOverride[]) => {
    setUnavailableDaysState(next);
    setIsAvailabilityDirty(true);
  };
  const setBookingRules = (next: BookingRulesState) => {
    setBookingRulesState(next);
    setIsAvailabilityDirty(true);
  };
  const saveAvailability = async () => {
    setIsSavingAvailability(true);
    await new Promise((r) => setTimeout(r, 700));
    setSavedWeeklyHours(weeklyHours);
    setSavedUnavailable(unavailableDays);
    setSavedRules(bookingRules);
    setIsAvailabilityDirty(false);
    setIsSavingAvailability(false);
    setAvailabilitySavedToast(true);
    setTimeout(() => setAvailabilitySavedToast(false), 4000);
  };
  const discardAvailabilityChanges = () => {
    setWeeklyHoursState(savedWeeklyHours);
    setUnavailableDaysState(savedUnavailable);
    setBookingRulesState(savedRules);
    setIsAvailabilityDirty(false);
  };
  const dismissAvailabilitySavedToast = () => setAvailabilitySavedToast(false);
  return (
    <AppContext.Provider
      value={{
        profile,
        setProfile,
        activeAccountKey,
        accounts,
        findAccountByEmail,
        findAccountByPhone,
        registerAccount,
        loginWithPassword,
        loginOrRegisterByPhone,
        resetAccountPassword,
        markOnboardingComplete,
        logoutAccount,
        hasCompletedBookingsSetup,
        setHasCompletedBookingsSetup,
        fanRequests,
        brandRequests,
        upcomingCalls,
        pastCalls,
        acceptRequest,
        declineRequest,
        scheduleBrandCall,
        cancelUpcomingCall,
        lastDeclined,
        undoLastDecline,
        dismissLastDeclineToast,
        cancelAllUpcoming,
        resetBookingsDemo,
        callTimingMode,
        setCallTimingMode,
        globalAlertDismissed,
        setGlobalAlertDismissed,
        inCallLobby,
        setInCallLobby,
        timezone,
        setTimezone,
        weeklyHours,
        setWeeklyHours,
        unavailableDays,
        setUnavailableDays,
        bookingRules,
        setBookingRules,
        isAvailabilityDirty,
        saveAvailability,
        discardAvailabilityChanges,
        isSavingAvailability,
        availabilitySavedToast,
        dismissAvailabilitySavedToast,
        simulateUploadFail,
        setSimulateUploadFail,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
export function useAppStore() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppStore must be used inside AppProvider");
  return ctx;
}
