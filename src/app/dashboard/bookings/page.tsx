"use client";
import React, { useEffect, useState } from "react";
import { useAppStore } from "@/store/app-store";
import { BookingsOnboardingHero } from "@/components/bookings/BookingsOnboardingHero";
import { CallsDashboard } from "@/components/bookings/CallsDashboard";
export default function BookingsPage() {
  const {
    hasCompletedBookingsSetup,
    setHasCompletedBookingsSetup,
    setCallTimingMode,
    setGlobalAlertDismissed,
  } = useAppStore();
  const [forceOnboarding, setForceOnboarding] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const view = params.get("view");
    const timing = params.get("timing");
    if (view === "onboarding") {
      setForceOnboarding(true);
    } else if (view === "calls") {
      setForceOnboarding(false);
      setHasCompletedBookingsSetup(true);
    }
    if (timing === "normal") {
      setCallTimingMode("normal");
    } else if (timing === "10m") {
      setGlobalAlertDismissed(true);
      setCallTimingMode("ten_min_before");
      setGlobalAlertDismissed(true);
    } else if (timing === "live") {
      setCallTimingMode("live_now");
      setGlobalAlertDismissed(true);
    }
  }, [
    setHasCompletedBookingsSetup,
    setCallTimingMode,
    setGlobalAlertDismissed,
  ]);
  if (forceOnboarding || !hasCompletedBookingsSetup) {
    return <BookingsOnboardingHero />;
  }
  return <CallsDashboard />;
}
