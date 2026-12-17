"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRightIcon,
  CalendarIcon,
  CaretRightIcon,
  CheckIcon,
  ClockIcon,
  CopyIcon,
  GlobeIcon,
  PhoneIcon,
  SlidersHorizontalIcon,
  TrendUpIcon,
  UsersIcon,
  VideoCameraIcon,
  WalletIcon,
} from "@phosphor-icons/react";
import { useAppStore } from "@/store/app-store";
import { WEBSITE_ACCENTS } from "@/data/mock-data";
export default function DashboardHomePage() {
  const {
    profile,
    hasCompletedBookingsSetup,
    fanRequests,
    brandRequests,
    upcomingCalls,
    pastCalls,
    weeklyHours,
    timezone,
    setCallTimingMode,
    setGlobalAlertDismissed,
  } = useAppStore();
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const alertParam = new URLSearchParams(window.location.search).get("alert");
    if (alertParam === "10m") {
      setGlobalAlertDismissed(false);
      setCallTimingMode("ten_min_before");
    } else if (alertParam === "live") {
      setGlobalAlertDismissed(false);
      setCallTimingMode("live_now");
    }
  }, [setCallTimingMode, setGlobalAlertDismissed]);
  const firstName = profile.firstName?.trim() || "Aanya";
  const lastName = profile.lastName?.trim() || "Kapoor";
  const fullName = `${firstName} ${lastName}`.trim();
  const handle = profile.username?.trim() || "aanya";
  const activeAccent = WEBSITE_ACCENTS[profile.websiteAccent];
  const pendingRequests = [...fanRequests, ...brandRequests];
  const openDaysCount = weeklyHours.filter((d) => d.enabled).length;
  const totalEarnings = hasCompletedBookingsSetup
    ? [...upcomingCalls, ...pastCalls].reduce(
        (sum, item) => sum + item.amountInr,
        0,
      )
    : 0;
  const handleCopyWebsite = async () => {
    try {
      await navigator.clipboard.writeText(`https://creators.app/${handle}`);
    } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const kpis = hasCompletedBookingsSetup
    ? [
        {
          label: "Upcoming 1:1 calls",
          value: String(upcomingCalls.length),
          delta: `${openDaysCount} days open weekly`,
          icon: CalendarIcon,
        },
        {
          label: "Pending requests",
          value: String(pendingRequests.length),
          delta: `${brandRequests.length} brand inquiries`,
          icon: UsersIcon,
        },
        {
          label: "Booking earnings",
          value: `₹${totalEarnings.toLocaleString("en-IN")}`,
          delta: "+18% from last month",
          icon: WalletIcon,
        },
        {
          label: "Website visits",
          value: "2,480",
          delta: "+12% from last week",
          icon: GlobeIcon,
        },
      ]
    : [
        {
          label: "Upcoming 1:1 calls",
          value: "0",
          delta: "Set hours to enable bookings",
          icon: CalendarIcon,
        },
        {
          label: "Pending requests",
          value: "0",
          delta: "No requests yet",
          icon: UsersIcon,
        },
        {
          label: "Booking earnings",
          value: "₹0",
          delta: "Set your call pricing",
          icon: WalletIcon,
        },
        {
          label: "Website visits",
          value: "0",
          delta: "Share your link to grow",
          icon: GlobeIcon,
        },
      ];
  return (
    <div className="flex flex-col gap-6 pb-20">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[24px] leading-7.75 font-semibold text-[#18171d]">
            Good afternoon, {firstName}
          </h1>
          <p className="mt-1.5 text-[14px] text-[#5f5f69]">
            Here’s what’s happening with your page today.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/site"
            className="inline-flex h-10 items-center gap-1.5 rounded-[10px] border border-[#e2e0e6] bg-white px-4 text-[13px] font-semibold text-[#18171d] transition hover:bg-[#fafaf8]"
          >
            <GlobeIcon size={15} />
            View Live Website
          </Link>
          <Link
            href="/dashboard/bookings"
            className="inline-flex h-10 items-center gap-1.5 rounded-[10px] bg-[#18171d] px-4 text-[13px] font-semibold text-white transition hover:bg-[#2d2c34]"
          >
            <CalendarIcon size={15} />
            Manage Bookings
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="flex h-33.5 flex-col justify-between rounded-[14px] border border-[#e2e0e6] bg-white p-3"
            >
              <div className="flex h-16 items-start gap-2.5 rounded-lg bg-[#f5f5f5] p-2">
                <span className="flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-sm bg-[#e5deeb] text-[#353241]">
                  <Icon size={13} />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[13px] leading-4.5 text-[#6c6c77]">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-[18px] leading-5 font-semibold text-[#18171d]">
                    {stat.value}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 px-1 text-[13px] text-[#339933]">
                <TrendUpIcon size={15} weight="bold" />
                <span className="truncate">{stat.delta}</span>
              </div>
            </div>
          );
        })}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="flex flex-col justify-between rounded-[14px] border border-[#e2e0e6] bg-white p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[16px] font-semibold text-[#18171d]">
                  Your creator website
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#eafaf0] px-2.5 py-0.5 text-[11px] font-semibold text-[#2e9260]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2e9260]" />
                  Live
                </span>
              </div>
              <Link
                href="/onboarding/website"
                className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#5f5f69] transition hover:text-[#18171d]"
              >
                <SlidersHorizontalIcon size={14} />
                Customize
              </Link>
            </div>
            <div className="mt-5 flex items-center gap-4 rounded-xl border border-[#e2e0e6] bg-[#fafaf8] p-4">
              {profile.avatarUrl ? (
                <Image
                  src={profile.avatarUrl}
                  alt={fullName}
                  width={56}
                  height={56}
                  unoptimized
                  className="h-14 w-14 shrink-0 rounded-full border border-[#e2e0e6] object-cover"
                />
              ) : (
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#18171d] text-[18px] font-semibold text-white">
                  {firstName.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-[16px] font-semibold text-[#18171d]">
                  {fullName}
                </p>
                <p className="truncate text-[13px] text-[#5f5f69]">
                  creators.app/{handle}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e2e0e6] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#353241]">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: activeAccent.hex }}
                    />
                    {activeAccent.label}
                  </span>
                  <span className="rounded-full border border-[#e2e0e6] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#353241]">
                    {profile.websiteFont}
                  </span>
                  <span className="rounded-full border border-[#e2e0e6] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#353241]">
                    {timezone.split(" ")[0]}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#f0eeeb] bg-[#f5f6f9] p-3.5">
                <p className="text-[12px] text-[#6c6c77]">Bio link</p>
                <p className="mt-1 truncate text-[13px] font-semibold text-[#18171d]">
                  creators.app/{handle}
                </p>
              </div>
              <div className="rounded-xl border border-[#f0eeeb] bg-[#f5f6f9] p-3.5">
                <p className="text-[12px] text-[#6c6c77]">1:1 booking link</p>
                <p className="mt-1 truncate text-[13px] font-semibold text-[#18171d]">
                  creator.link/{handle}
                </p>
              </div>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-2">
            <Link
              href="/site"
              className="inline-flex h-10.5 flex-1 items-center justify-center gap-1.5 rounded-xl text-[13px] font-semibold text-white transition hover:opacity-90"
              style={{ backgroundColor: activeAccent.hex }}
            >
              Open Live Website
              <ArrowUpRightIcon size={14} weight="bold" />
            </Link>
            <button
              type="button"
              onClick={handleCopyWebsite}
              className="inline-flex h-10.5 items-center justify-center gap-1.5 rounded-xl border border-[#e2e0e6] bg-white px-4 text-[13px] font-semibold text-[#353241] transition hover:bg-[#fafaf8]"
            >
              {copied ? (
                <>
                  <CheckIcon
                    size={14}
                    weight="bold"
                    className="text-[#2e9260]"
                  />
                  Copied
                </>
              ) : (
                <>
                  <CopyIcon size={14} />
                  Copy URL
                </>
              )}
            </button>
          </div>
        </div>
        {!hasCompletedBookingsSetup ? (
          <div className="flex flex-col justify-between rounded-[14px] border border-[#e2e0e6] bg-white p-6">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-[16px] font-semibold text-[#18171d]">
                  Finish setting up your page
                </h2>
                <span className="rounded-full bg-[#f1f0ec] px-2.5 py-0.5 text-[11px] font-semibold text-[#353241]">
                  2 of 3 done
                </span>
              </div>
              <p className="mt-1 text-[13px] text-[#5f5f69]">
                Complete bookings setup to start receiving paid 1:1 fan and
                brand call requests.
              </p>
              <div className="mt-4 flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#e2e0e6] bg-[#fafaf8] px-3.5 py-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2e9260] text-white">
                      <CheckIcon size={12} weight="bold" />
                    </span>
                    <div>
                      <p className="text-[13.5px] font-semibold text-[#18171d]">
                        Create your creator profile
                      </p>
                      <p className="text-[12px] text-[#5f5f69]">
                        creators.app/{handle} is reserved
                      </p>
                    </div>
                  </div>
                  <span className="text-[12px] font-semibold text-[#2e9260]">
                    Done
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#e2e0e6] bg-[#fafaf8] px-3.5 py-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2e9260] text-white">
                      <CheckIcon size={12} weight="bold" />
                    </span>
                    <div>
                      <p className="text-[13.5px] font-semibold text-[#18171d]">
                        Customize your website look
                      </p>
                      <p className="text-[12px] text-[#5f5f69]">
                        {activeAccent.label} theme · {profile.websiteFont}
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/onboarding/website"
                    className="text-[12px] font-semibold text-[#353241] hover:underline"
                  >
                    Edit
                  </Link>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#18171d]/20 bg-white px-3.5 py-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#18171d] text-[11px] font-semibold text-white">
                      3
                    </span>
                    <div>
                      <p className="text-[13.5px] font-semibold text-[#18171d]">
                        Set up 1:1 bookings &amp; hours
                      </p>
                      <p className="text-[12px] text-[#5f5f69]">
                        Choose your weekly schedule and call pricing
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/dashboard/bookings"
                    className="inline-flex h-8 shrink-0 items-center rounded-lg bg-[#18171d] px-3 text-[12px] font-semibold text-white transition hover:bg-[#2d2c34]"
                  >
                    Set up bookings
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col justify-between rounded-[14px] border border-[#e2e0e6] bg-white p-6">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-[16px] font-semibold text-[#18171d]">
                  Upcoming calls &amp; requests
                </h2>
                <Link
                  href="/dashboard/bookings"
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#5f5f69] transition hover:text-[#18171d]"
                >
                  All bookings
                  <CaretRightIcon size={13} weight="bold" />
                </Link>
              </div>
              <div className="mt-4 flex flex-col gap-2.5">
                {upcomingCalls.slice(0, 2).map((call) => (
                  <div
                    key={call.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#e2e0e6] bg-[#fafaf8] px-3.5 py-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e5deeb] text-[13px] font-semibold text-[#353241]">
                        {call.initial}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-semibold text-[#18171d]">
                          {call.callerName}
                        </p>
                        <p className="flex items-center gap-1.5 text-[12px] text-[#5f5f69]">
                          {call.type === "Video" ? (
                            <VideoCameraIcon size={12} />
                          ) : (
                            <PhoneIcon size={12} />
                          )}
                          {call.dateLabel} · {call.timeRange}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#eafaf0] px-2.5 py-1 text-[11px] font-semibold text-[#2e9260]">
                      {call.startsInLabel}
                    </span>
                  </div>
                ))}
                {pendingRequests.slice(0, 2).map((req) => (
                  <div
                    key={req.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#e2e0e6] bg-white px-3.5 py-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f1f0ec] text-[13px] font-semibold text-[#353241]">
                        {req.initial}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-semibold text-[#18171d]">
                          {req.callerName}
                        </p>
                        <p className="truncate text-[12px] text-[#5f5f69]">
                          {req.whenLabel} · ₹
                          {req.amountInr.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#fff4e5] px-2.5 py-1 text-[11px] font-semibold text-[#b06810]">
                      <ClockIcon size={11} />
                      {req.respondIn}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#f0eeeb] pt-4">
              <span className="text-[12px] text-[#6c6c77]">
                {pendingRequests.length} awaiting approval ·{" "}
                {upcomingCalls.length} confirmed
              </span>
              <Link
                href="/dashboard/bookings"
                className="inline-flex h-9.5 items-center gap-1.5 rounded-xl bg-[#18171d] px-4 text-[13px] font-semibold text-white transition hover:bg-[#2d2c34]"
              >
                Review in Bookings
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
