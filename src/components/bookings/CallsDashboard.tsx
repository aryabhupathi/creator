"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  BellIcon,
  BroadcastIcon,
  CalendarIcon,
  CaretRightIcon,
  CheckIcon,
  ClockIcon,
  CopyIcon,
  GlobeIcon,
  HandshakeIcon,
  PhoneIcon,
  ShieldIcon,
  SparkleIcon,
  TrendUpIcon,
  VideoCameraIcon,
  WalletIcon,
  X,
} from "@phosphor-icons/react";
import { CallRequest, UpcomingCall } from "@/data/mock-data";
import { useAppStore } from "@/store/app-store";
import { FanRequestDrawer } from "@/components/bookings/FanRequestDrawer";
import { DeclineRequestModal } from "@/components/bookings/DeclineRequestModal";
const AVATAR_COLOR: Record<string, string> = {
  "Priya Sharma": "#7a4d8b",
  "Rohan Mehta": "#d0b229",
  "Kabir Singh": "#73c255",
  "Ananya Rao": "#7a4d8b",
  "Meera Iyer": "#7a4d8b",
};
export function CallsDashboard() {
  const {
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
    cancelAllUpcoming,
    callTimingMode,
    setInCallLobby,
  } = useAppStore();
  const [tab, setTab] = useState<"Fans" | "Brands" | "Past calls">("Fans");
  const [selectedRequest, setSelectedRequest] = useState<CallRequest | null>(
    null,
  );
  const [selectedUpcoming, setSelectedUpcoming] = useState<UpcomingCall | null>(
    null,
  );
  const [declineTarget, setDeclineTarget] = useState<CallRequest | null>(null);
  const [moreMenuOpenId, setMoreMenuOpenId] = useState<string | null>(null);
  const [brandModalOpen, setBrandModalOpen] = useState(false);
  const [brandName, setBrandName] = useState("Nykaa Brand Team");
  const [brandDate, setBrandDate] = useState("Tue, Oct 13");
  const [brandTime, setBrandTime] = useState("3:00 – 3:30 PM");
  const [brandAmount, setBrandAmount] = useState("10000");
  const visibleRequests = tab === "Brands" ? brandRequests : fanRequests;
  const totalPending = fanRequests.length + brandRequests.length;
  const firstUpcoming = upcomingCalls[0];
  const isModalMode =
    selectedRequest !== null || declineTarget !== null || tab === "Brands";
  const handleScheduleBrandCall = (e: React.FormEvent) => {
    e.preventDefault();
    scheduleBrandCall(
      brandName,
      brandDate,
      brandTime,
      Number(brandAmount) || 10000,
    );
    setBrandModalOpen(false);
  };
  return (
    <div className="flex flex-col gap-7 pb-20">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[24px] leading-7.75 font-semibold text-[#18171d]">
            Bookings
          </h1>
          <p className="mt-1 text-[14px] text-[#5f5f69]">
            Manage 1:1 call requests from fans and brands, and your upcoming
            calls.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/dashboard/bookings/availability"
            className="inline-flex h-10.5 items-center gap-2 rounded-[10px] border border-[#e2e0e6] bg-white px-4 text-[14px] font-semibold text-[#18171d] transition hover:bg-[#fafaf8]"
          >
            <CalendarIcon size={16} />
            Manage availability &amp; Pricing
          </Link>
          {isModalMode && (
            <button
              type="button"
              onClick={() => setBrandModalOpen(true)}
              className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-[#18171d] px-4 text-[14px] font-semibold text-white transition hover:bg-[#2d2c34]"
            >
              <HandshakeIcon size={16} />
              Schedule a brand call
            </button>
          )}
        </div>
      </div>
      {!isModalMode && (
        <div className="border-b border-[#ededed] pb-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Total live streams",
                value: "1,000",
                delta: "+12 from last week",
              },
              {
                label: "Total video calls",
                value: "1,000",
                delta: "+12 from last week",
              },
              {
                label: "Total audio calls",
                value: "1,000",
                delta: "+12 from last week",
              },
              {
                label: "Total bookings",
                value: "1,000",
                delta: "+12 from last week",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex h-33.5 flex-col justify-between rounded-[7px] border border-[#ededed] bg-white p-2.75"
              >
                <div className="flex h-16 items-start gap-2 rounded-sm bg-[#f5f5f5] p-1.5">
                  <span className="flex h-4.75 w-4.75 shrink-0 items-center justify-center rounded-sm bg-[#e5deeb] text-[#353241]">
                    <BroadcastIcon size={12} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[14px] leading-4.5 text-[#757575]">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-[18px] leading-5 font-semibold text-[#000000]">
                      {stat.value}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-0.5 text-[14px] text-[#339933]">
                  <TrendUpIcon size={16} weight="bold" />
                  <span>{stat.delta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,736px)_340px]">
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between">
            {isModalMode || tab === "Past calls" ? (
              <div className="inline-flex h-11 items-center rounded-xl border border-[#e2e0e6] bg-white p-1">
                {(["Brands", "Fans"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTab(t)}
                    className={`flex h-8.5 items-center rounded-[9px] px-4 text-[13px] font-semibold transition ${
                      tab === t
                        ? "bg-[#18171d] text-white"
                        : "text-[#5f5f69] hover:text-[#18171d]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            ) : (
              <div />
            )}
            <button
              type="button"
              onClick={() =>
                setTab(tab === "Past calls" ? "Fans" : "Past calls")
              }
              className="inline-flex items-center gap-1 text-[14px] font-medium text-[#353241] hover:underline"
            >
              {tab === "Past calls" ? "Back to Requests" : "Past calls"}
              <CaretRightIcon size={12} weight="bold" />
            </button>
          </div>
          {tab === "Past calls" ? (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold tracking-[0.04em] text-[#5f5f69]">
                  PAST CALLS
                </span>
                <span className="flex h-4.5 min-w-5.5 items-center justify-center rounded-full bg-[#f5f6f9] px-1.5 text-[11px] font-semibold text-[#18171d]">
                  {pastCalls.length}
                </span>
              </div>
              <div className="divide-y divide-[#e2e0e6] rounded-[14px] border border-[#e2e0e6] bg-white">
                {pastCalls.map((pc) => (
                  <div
                    key={pc.id}
                    className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f5f6f9] text-[13px] font-semibold text-[#353241]">
                        {pc.initial}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[14px] font-semibold text-[#18171d]">
                            {pc.callerName}
                          </span>
                          <span className="text-[12px] text-[#5f5f69]">
                            {pc.handle}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[12px] text-[#5f5f69]">
                          {pc.dateLabel} · {pc.type} · {pc.durationMin} min
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-[#eafaf0] px-2.5 py-0.5 text-[11px] font-semibold text-[#2e9260]">
                        {pc.status}
                      </span>
                      <span className="text-[14px] font-semibold text-[#18171d]">
                        ₹{pc.amountInr.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold tracking-[0.04em] text-[#5f5f69]">
                      NEEDS YOUR RESPONSE
                    </span>
                    <span className="flex h-4.5 min-w-5.5 items-center justify-center rounded-full bg-[#f5f6f9] px-1.5 text-[11px] font-semibold text-[#18171d]">
                      {visibleRequests.length}
                    </span>
                  </div>
                  <span className="text-[12px] text-[#8a8a96]">
                    Unanswered requests expire after 48h, or 2h before the call
                  </span>
                </div>
                {visibleRequests.length === 0 ? (
                  <div className="rounded-[14px] border border-[#e2e0e6] bg-[#fafaf8] p-6 text-center text-[13px] text-[#5f5f69]">
                    No pending {tab.toLowerCase()} requests right now.
                  </div>
                ) : (
                  visibleRequests.map((req) => {
                    const useNeutralAvatar =
                      isModalMode || Boolean(lastDeclined);
                    const avatarBg = useNeutralAvatar
                      ? "#f5f6f9"
                      : AVATAR_COLOR[req.callerName] || "#f5f6f9";
                    const avatarTxt = useNeutralAvatar ? "#353241" : "#ffffff";
                    return (
                      <div
                        key={req.id}
                        className={`flex flex-col gap-3.5 rounded-[14px] bg-white p-5.25 ${
                          selectedRequest?.id === req.id
                            ? "border border-[#18171d]"
                            : "border border-[#e2e0e6]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-2.5">
                            <div
                              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold"
                              style={{
                                backgroundColor: avatarBg,
                                color: avatarTxt,
                              }}
                            >
                              {req.initial}
                            </div>
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[15px] font-semibold text-[#18171d]">
                                  {req.callerName}
                                </span>
                                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-[#353241]">
                                  {req.type === "Video" ? (
                                    <VideoCameraIcon size={12} />
                                  ) : (
                                    <PhoneIcon size={12} />
                                  )}
                                  {req.type} · {req.durationMin} min
                                </span>
                              </div>
                              <p className="mt-0.5 text-[13px] text-[#5f5f69]">
                                {req.handle} · {req.badgeText}
                              </p>
                            </div>
                          </div>
                          <div className="flex flex-col items-end">
                            <p className="text-[15px] font-semibold text-[#18171d]">
                              ₹{req.amountInr.toLocaleString("en-IN")}
                            </p>
                            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#fff4e5] px-2.5 py-0.5 text-[11px] font-medium text-[#b06810]">
                              <ClockIcon size={11} />
                              {req.respondIn}
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center gap-1.5 text-[13px] font-medium text-[#353241]">
                            <CalendarIcon
                              size={14}
                              className="text-[#5f5f69]"
                            />
                            {req.whenLabel}
                          </div>
                          {req.conflictWarning && (
                            <div className="inline-flex w-fit items-center gap-1.5 rounded-md bg-[#f5f6f9] px-2.5 py-1 text-[11px] font-medium text-[#353241]">
                              <ClockIcon size={11} />
                              {req.conflictWarning}
                            </div>
                          )}
                          {(isModalMode || Boolean(lastDeclined)) && (
                            <p className="text-[13px] text-[#5f5f69]">
                              {req.message}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center justify-between pt-0.5">
                          <button
                            type="button"
                            onClick={() => setSelectedRequest(req)}
                            className="inline-flex items-center gap-1 text-[13px] font-medium text-[#353241] hover:underline"
                          >
                            View details
                            <CaretRightIcon size={12} weight="bold" />
                          </button>
                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => setDeclineTarget(req)}
                              className="flex h-8.75 items-center justify-center rounded-[10px] border border-[#e2e0e6] bg-white px-4 text-[13px] font-semibold text-[#18171d] transition hover:bg-[#fafaf8]"
                            >
                              Decline
                            </button>
                            <button
                              type="button"
                              onClick={() => acceptRequest(req.id)}
                              className="flex h-8.25 items-center justify-center rounded-[10px] bg-[#18171d] px-4 text-[13px] font-semibold text-white transition hover:bg-[#2d2c34]"
                            >
                              Accept
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold tracking-[0.04em] text-[#5f5f69]">
                    UPCOMING
                  </span>
                  <span className="flex h-4.5 min-w-5.5 items-center justify-center rounded-full bg-[#f5f6f9] px-1.5 text-[11px] font-semibold text-[#18171d]">
                    {upcomingCalls.length}
                  </span>
                </div>
                {upcomingCalls.length === 0 ? (
                  <div className="rounded-[14px] border border-[#e2e0e6] bg-[#fafaf8] p-6 text-center text-[13px] text-[#5f5f69]">
                    All upcoming calls have been cancelled.
                  </div>
                ) : (
                  <div className="divide-y divide-[#e2e0e6] rounded-[14px] border border-[#e2e0e6] bg-white">
                    {upcomingCalls.map((call, idx) => {
                      const isFirst = idx === 0 && call.isToday;
                      const isTenMin =
                        isFirst && callTimingMode === "ten_min_before";
                      const isLive = isFirst && callTimingMode === "live_now";
                      const useNeutralAvatar =
                        isModalMode || Boolean(lastDeclined);
                      const avatarBg = useNeutralAvatar
                        ? "#f5f6f9"
                        : AVATAR_COLOR[call.callerName] || "#f5f6f9";
                      const avatarTxt = useNeutralAvatar
                        ? "#353241"
                        : "#ffffff";
                      return (
                        <div
                          key={call.id}
                          className="relative flex flex-wrap items-center gap-4 px-5 py-4"
                        >
                          <div
                            className={`flex h-13.5 w-13.5 shrink-0 flex-col items-center justify-center rounded-[10px] ${
                              isFirst
                                ? "bg-[#18171d] text-white"
                                : "bg-[#f5f6f9] text-[#18171d]"
                            }`}
                          >
                            <span
                              className={`text-[10px] font-semibold tracking-[0.04em] ${
                                isFirst ? "text-[#c8c7d0]" : "text-[#8a8a96]"
                              }`}
                            >
                              {call.dayTop}
                            </span>
                            <span className="text-[18px] leading-tight font-semibold">
                              {call.dayNum}
                            </span>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span
                                className="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold"
                                style={{
                                  backgroundColor: avatarBg,
                                  color: avatarTxt,
                                }}
                              >
                                {call.initial}
                              </span>
                              <span className="text-[14px] font-semibold text-[#18171d]">
                                {call.callerName}
                              </span>
                            </div>
                            <p className="mt-1 flex items-center gap-1.5 text-[13px] text-[#5f5f69]">
                              {call.type === "Video" ? (
                                <VideoCameraIcon size={13} />
                              ) : (
                                <PhoneIcon size={13} />
                              )}
                              <span>
                                {call.timeRange} · {call.type} ·{" "}
                                {call.durationMin} min · ₹
                                {call.amountInr.toLocaleString("en-IN")}
                              </span>
                            </p>
                          </div>
                          {isLive ? (
                            <div className="flex items-center gap-2.5">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffebeb] px-2.5 py-1 text-[12px] font-medium text-[#be2828]">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#d94848]" />
                                Live
                              </span>
                              <button
                                type="button"
                                onClick={() => setInCallLobby(true)}
                                className="h-8.5 rounded-[10px] bg-[#d94848] px-3.5 text-[13px] font-semibold text-white hover:bg-[#b91a12]"
                              >
                                Join now
                              </button>
                            </div>
                          ) : isTenMin ? (
                            <div className="flex items-center gap-2.5">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eafaf0] px-2.5 py-1 text-[12px] font-medium text-[#2e9260]">
                                <ClockIcon size={12} />
                                Starts in 8 min
                              </span>
                              <button
                                type="button"
                                onClick={() => setInCallLobby(true)}
                                className="h-8.5 rounded-[10px] bg-[#18171d] px-3.5 text-[13px] font-semibold text-white hover:bg-[#2d2c34]"
                              >
                                Join
                              </button>
                            </div>
                          ) : isFirst ? (
                            <span className="inline-flex items-center gap-1.5 px-2 text-[12px] font-medium text-[#353241]">
                              <ClockIcon size={12} />
                              {call.startsInLabel}
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setSelectedUpcoming(call)}
                              className="h-8.75 rounded-[10px] border border-[#e2e0e6] bg-white px-3.5 text-[13px] font-semibold text-[#18171d] transition hover:bg-[#fafaf8]"
                            >
                              Details
                            </button>
                          )}
                          <div className="relative">
                            <button
                              type="button"
                              onClick={() =>
                                setMoreMenuOpenId(
                                  moreMenuOpenId === call.id ? null : call.id,
                                )
                              }
                              className="flex h-8.5 w-8.5 items-center justify-center rounded-lg text-[#353241] hover:bg-[#f5f6f9]"
                              aria-label="More actions"
                            >
                              <span className="text-[16px] font-bold leading-none">
                                ⋯
                              </span>
                            </button>
                            {moreMenuOpenId === call.id && (
                              <div className="absolute top-10 right-0 z-20 w-50 rounded-xl border border-[#e2e0e6] bg-[#e5484d] p-1.75 shadow-xl">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setMoreMenuOpenId(null);
                                    cancelAllUpcoming();
                                  }}
                                  className="flex h-8.75 w-full items-center rounded-lg px-3 text-left text-[13px] font-medium text-white hover:bg-[#d93d42]"
                                >
                                  Cancel all upcoming calls
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
        <div className="flex flex-col gap-4">
          {Boolean(lastDeclined) && (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col justify-between rounded-[14px] border border-[#e2e0e6] bg-white p-3.25 min-h-34.75">
                  <div className="flex items-start gap-2 text-[13px] font-medium text-[#5f5f69]">
                    <BellIcon size={16} className="mt-0.5 shrink-0" />
                    <span>Needs your response</span>
                  </div>
                  <p className="text-[24px] font-semibold text-[#18171d]">
                    {String(totalPending).padStart(2, "0")}
                  </p>
                  <p className="text-[12px] text-[#8a8a96]">
                    {fanRequests.length} from fans · {brandRequests.length} from
                    brands
                  </p>
                </div>
                <div className="flex flex-col justify-between rounded-[14px] border border-[#e2e0e6] bg-white p-3.25 min-h-34.75">
                  <div className="flex items-start gap-2 text-[13px] font-medium text-[#5f5f69]">
                    <CalendarIcon size={16} className="mt-0.5 shrink-0" />
                    <span>Upcoming this week</span>
                  </div>
                  <p className="text-[24px] font-semibold text-[#18171d]">
                    {String(upcomingCalls.length).padStart(2, "0")}
                  </p>
                  <p className="text-[12px] text-[#8a8a96]">
                    Next: Today, 4:00 PM
                  </p>
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-[14px] border border-[#e2e0e6] bg-white p-5.25 min-h-30.5">
                <div className="flex items-center gap-2 text-[13px] font-medium text-[#5f5f69]">
                  <WalletIcon size={16} className="shrink-0" />
                  <span>Earned from calls · Oct</span>
                </div>
                <p className="text-[24px] font-semibold text-[#18171d]">
                  ₹24,300
                </p>
                <p className="text-[12px] text-[#8a8a96]">+18% vs September</p>
              </div>
            </div>
          )}
          {firstUpcoming && (
            <div className="flex flex-col gap-3.5 rounded-[14px] bg-[#18171d] p-5 text-white">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#2e2d34] px-2.5 py-1 text-[11px] font-medium text-[#c8c7d0]">
                  {callTimingMode === "live_now" ? "Live now" : "Next call"}
                </span>
                <span className="text-[12px] font-medium text-[#c8c7d0]">
                  {callTimingMode === "live_now"
                    ? "Started 2 min ago"
                    : callTimingMode === "ten_min_before"
                      ? "in 8 min"
                      : "in 2h 15m"}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2e2d34] text-[15px] font-semibold">
                  {firstUpcoming.initial}
                </div>
                <div>
                  <p className="text-[15px] font-semibold">
                    {firstUpcoming.callerName}
                  </p>
                  <p className="text-[12px] text-[#c8c7d0]">
                    {firstUpcoming.dateLabel}
                  </p>
                </div>
              </div>
              {callTimingMode === "live_now" ? (
                <>
                  <button
                    type="button"
                    onClick={() => setInCallLobby(true)}
                    className="flex h-9 w-full items-center justify-center rounded-[10px] bg-[#d94848] text-[13px] font-semibold text-white transition hover:bg-[#b91a12]"
                  >
                    Join now
                  </button>
                  <p className="text-[11px] text-[#8a8a96]">
                    {firstUpcoming.callerName.split(" ")[0]} is waiting for you.
                  </p>
                </>
              ) : callTimingMode === "ten_min_before" ? (
                <>
                  <button
                    type="button"
                    onClick={() => setInCallLobby(true)}
                    className="flex h-9 w-full items-center justify-center rounded-[10px] bg-white text-[13px] font-semibold text-[#18171d] transition hover:bg-[#f3f2f0]"
                  >
                    Join call
                  </button>
                  <p className="text-[11px] text-[#8a8a96]">
                    Check your camera and mic in the lobby before{" "}
                    {firstUpcoming.callerName.split(" ")[0]} joins.
                  </p>
                </>
              ) : (
                <>
                  <div className="flex h-8.25 w-full items-center justify-center rounded-[10px] bg-[#2e2d34] text-[13px] font-semibold text-[#c8c7d0]">
                    Opens at 3:50 PM
                  </div>
                  <p className="text-[11px] text-[#8a8a96]">
                    You can join 10 minutes before the call.
                  </p>
                </>
              )}
            </div>
          )}
          <div className="flex items-center gap-3 rounded-xl border border-[#e2e0e6] bg-white p-3.5">
            <SparkleIcon size={16} className="shrink-0 text-[#18171d]" />
            <p className="flex-1 text-[13px] leading-4.25 font-medium text-[#18171d]">
              Your AI agent spoke with 2 brands — Zomato and Lenskart
            </p>
            <button
              type="button"
              onClick={() => setTab("Brands")}
              className="inline-flex shrink-0 items-center gap-0.5 text-[13px] font-semibold text-[#18171d] hover:underline"
            >
              View all
              <CaretRightIcon size={12} weight="bold" />
            </button>
          </div>
          {isModalMode && (
            <div className="flex flex-col gap-3 rounded-[14px] border border-[#e2e0e6] bg-white p-5.25">
              <h3 className="text-[14px] font-semibold text-[#18171d]">
                Your booking link
              </h3>
              <p className="text-[12px] leading-4.25 text-[#5f5f69]">
                One link for everyone — bio, stories, emails, media kit. Fans
                and brands book from the same hours and tell us who they are
                when booking.
              </p>
              <div className="flex h-11.75 items-center justify-between rounded-[10px] bg-[#f5f6f9] px-3">
                <span className="flex items-center gap-2 text-[13px] font-medium text-[#18171d]">
                  <GlobeIcon size={14} className="text-[#5f5f69]" />
                  creator.link/aisha
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg border border-[#e2e0e6] bg-white px-2.5 py-1 text-[12px] font-semibold text-[#18171d]">
                  <CopyIcon size={12} />
                  Copy
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
      <FanRequestDrawer
        request={selectedRequest}
        onClose={() => setSelectedRequest(null)}
        onAccept={(id) => acceptRequest(id)}
        onDecline={(req) => {
          setSelectedRequest(null);
          setDeclineTarget(req);
        }}
      />
      {selectedUpcoming && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#18171d]/22">
          <div className="flex-1" onClick={() => setSelectedUpcoming(null)} />
          <div className="flex h-full w-full max-w-125 flex-col bg-white p-7 shadow-2xl">
            <div className="flex items-start gap-3.5">
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-[#f5f6f9] text-[18px] font-semibold text-[#353241]">
                {selectedUpcoming.initial}
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-[18px] font-semibold text-[#18171d]">
                  {selectedUpcoming.callerName}
                </h2>
                <p className="text-[13px] text-[#5f5f69]">
                  Confirmed {selectedUpcoming.category} booking
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedUpcoming(null)}
                className="rounded-lg p-1 text-[#5f5f69] hover:bg-[#f5f4f7]"
              >
                <X size={16} />
              </button>
            </div>
            <div className="my-5 h-px w-full bg-[#e2e0e6]" />
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                {selectedUpcoming.type === "Video" ? (
                  <VideoCameraIcon
                    size={17}
                    className="mt-0.5 shrink-0 text-[#5f5f69]"
                  />
                ) : (
                  <PhoneIcon
                    size={17}
                    className="mt-0.5 shrink-0 text-[#5f5f69]"
                  />
                )}
                <div>
                  <p className="text-[12px] font-medium text-[#5f5f69]">Call</p>
                  <p className="text-[14px] font-medium text-[#18171d]">
                    {selectedUpcoming.type} call ·{" "}
                    {selectedUpcoming.durationMin} min
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CalendarIcon
                  size={17}
                  className="mt-0.5 shrink-0 text-[#5f5f69]"
                />
                <div>
                  <p className="text-[12px] font-medium text-[#5f5f69]">When</p>
                  <p className="text-[14px] font-medium text-[#18171d]">
                    {selectedUpcoming.dateLabel}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldIcon
                  size={17}
                  className="mt-0.5 shrink-0 text-[#5f5f69]"
                />
                <div>
                  <p className="text-[12px] font-medium text-[#5f5f69]">
                    Payout
                  </p>
                  <p className="text-[14px] font-semibold text-[#18171d]">
                    ₹{selectedUpcoming.amountInr.toLocaleString("en-IN")} locked
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#5f5f69]">
                    Released automatically after the call completes.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex-1" />
            <div className="flex items-center justify-end gap-2.5 border-t border-[#e2e0e6] pt-4">
              <button
                type="button"
                onClick={() => {
                  cancelUpcomingCall(selectedUpcoming.id);
                  setSelectedUpcoming(null);
                }}
                className="flex h-10.5 items-center justify-center rounded-[10px] border border-[#d94848] bg-white px-4 text-[13px] font-semibold text-[#d94848] hover:bg-[#fff5f5]"
              >
                Cancel call
              </button>
              <button
                type="button"
                onClick={() => setSelectedUpcoming(null)}
                className="flex h-10 items-center justify-center rounded-[10px] bg-[#18171d] px-5 text-[13px] font-semibold text-white"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
      {brandModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#18171d]/45 p-4">
          <form
            onSubmit={handleScheduleBrandCall}
            className="w-full max-w-115 rounded-[18px] bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-[18px] font-semibold text-[#18171d]">
                  Schedule a brand call
                </h3>
                <p className="mt-0.5 text-[13px] text-[#5f5f69]">
                  Add a confirmed 1:1 brand collab call to your upcoming list.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBrandModalOpen(false)}
                className="rounded-lg p-1 text-[#5f5f69] hover:bg-[#f5f4f7]"
              >
                <X size={16} />
              </button>
            </div>
            <div className="mt-5 flex flex-col gap-3.5">
              <div>
                <label className="text-[12px] font-semibold text-[#353241]">
                  Brand / Contact Name
                </label>
                <input
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  className="mt-1 h-10 w-full rounded-[10px] border border-[#e2e0e6] px-3 text-[14px] outline-none focus:border-[#18171d]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[12px] font-semibold text-[#353241]">
                    Date
                  </label>
                  <input
                    type="text"
                    value={brandDate}
                    onChange={(e) => setBrandDate(e.target.value)}
                    className="mt-1 h-10 w-full rounded-[10px] border border-[#e2e0e6] px-3 text-[14px] outline-none focus:border-[#18171d]"
                  />
                </div>
                <div>
                  <label className="text-[12px] font-semibold text-[#353241]">
                    Time
                  </label>
                  <input
                    type="text"
                    value={brandTime}
                    onChange={(e) => setBrandTime(e.target.value)}
                    className="mt-1 h-10 w-full rounded-[10px] border border-[#e2e0e6] px-3 text-[14px] outline-none focus:border-[#18171d]"
                  />
                </div>
              </div>
              <div>
                <label className="text-[12px] font-semibold text-[#353241]">
                  Deal / Call Value (₹)
                </label>
                <input
                  type="number"
                  value={brandAmount}
                  onChange={(e) => setBrandAmount(e.target.value)}
                  className="mt-1 h-10 w-full rounded-[10px] border border-[#e2e0e6] px-3 text-[14px] outline-none focus:border-[#18171d]"
                />
              </div>
            </div>
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setBrandModalOpen(false)}
                className="h-10 rounded-[10px] border border-[#e2e0e6] px-4 text-[13px] font-semibold text-[#18171d]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-10 rounded-[10px] bg-[#18171d] px-4 text-[13px] font-semibold text-white hover:bg-[#2d2c34]"
              >
                Add to Upcoming
              </button>
            </div>
          </form>
        </div>
      )}
      <DeclineRequestModal
        request={declineTarget}
        onCancel={() => setDeclineTarget(null)}
        onConfirmDecline={(id, reason, note, sendLink) => {
          declineRequest(id, reason, note, sendLink);
          setDeclineTarget(null);
        }}
      />
      {lastDeclined && (
        <div className="fixed bottom-6 left-1/2 z-40 flex h-10.25 -translate-x-1/2 items-center gap-3 rounded-xl bg-[#1a9e58] px-4 text-white shadow-lg">
          <CheckIcon size={16} weight="bold" />
          <span className="text-[13px] font-medium">
            {lastDeclined.message}
          </span>
          <button
            type="button"
            onClick={undoLastDecline}
            className="text-[13px] font-bold hover:underline"
          >
            Undo
          </button>
        </div>
      )}
    </div>
  );
}
