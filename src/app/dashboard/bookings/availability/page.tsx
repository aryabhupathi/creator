"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeftIcon,
  CalendarIcon,
  CaretDownIcon,
  CheckIcon,
  CurrencyCircleDollarIcon,
  GlobeIcon,
  PlusIcon,
  ShieldIcon,
  X,
} from "@phosphor-icons/react";
import { DayName, TIME_OPTIONS } from "@/data/mock-data";
import { useAppStore } from "@/store/app-store";
import { CopyHoursPopover } from "@/components/bookings/CopyHoursPopover";
import { UnavailableDaysModal } from "@/components/bookings/UnavailableDaysModal";
function formatRangeLabel(start: string, end: string) {
  const sParts = start.split(" ");
  const eParts = end.split(" ");
  if (sParts[1] && sParts[1] === eParts[1]) {
    return `${sParts[0]} – ${end}`;
  }
  return `${start} – ${end}`;
}
export default function AvailabilityPage() {
  const router = useRouter();
  const {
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
    setHasCompletedBookingsSetup,
  } = useAppStore();
  const [activeTab, setActiveTab] = useState<"Availability" | "Pricing">(
    "Availability",
  );
  const [copySourceDay, setCopySourceDay] = useState<DayName | null>(null);
  const [editingSlot, setEditingSlot] = useState<{
    day: DayName;
    slotId: string;
  } | null>(null);
  const [openDropdown, setOpenDropdown] = useState<{
    day: DayName;
    slotId: string;
    field: "start" | "end";
  } | null>(null);
  const [unavailableModalOpen, setUnavailableModalOpen] = useState(false);
  const [unsavedLeaveModal, setUnsavedLeaveModal] = useState(false);
  const [unsavedTabModal, setUnsavedTabModal] = useState(false);
  const [videoPrice, setVideoPrice] = useState("1500");
  const [voicePrice, setVoicePrice] = useState("800");
  useEffect(() => {
    if (typeof window === "undefined") return;
    const modal = new URLSearchParams(window.location.search).get("modal");
    if (modal === "unavailable") {
      setUnavailableModalOpen(true);
    }
  }, []);
  const handleBack = () => {
    if (isAvailabilityDirty) {
      setUnsavedLeaveModal(true);
    } else {
      router.push("/dashboard/bookings");
    }
  };
  const handleSwitchTab = (tab: "Availability" | "Pricing") => {
    if (tab === activeTab) return;
    if (activeTab === "Availability" && isAvailabilityDirty) {
      setUnsavedTabModal(true);
      return;
    }
    setActiveTab(tab);
  };
  const toggleDayEnabled = (day: DayName) => {
    setWeeklyHours(
      weeklyHours.map((d) => {
        if (d.day !== day) return d;
        const nextEnabled = !d.enabled;
        return {
          ...d,
          enabled: nextEnabled,
          slots:
            nextEnabled && d.slots.length === 0
              ? [
                  {
                    id: `${day}-${Date.now()}`,
                    start: "10:00 AM",
                    end: "4:00 PM",
                  },
                ]
              : d.slots,
        };
      }),
    );
  };
  const updateSlotTime = (
    day: DayName,
    slotId: string,
    field: "start" | "end",
    val: string,
  ) => {
    setWeeklyHours(
      weeklyHours.map((d) =>
        d.day !== day
          ? d
          : {
              ...d,
              slots: d.slots.map((s) =>
                s.id === slotId ? { ...s, [field]: val } : s,
              ),
            },
      ),
    );
  };
  const addSlot = (day: DayName) => {
    const newId = `${day}-${Date.now()}`;
    setWeeklyHours(
      weeklyHours.map((d) =>
        d.day !== day
          ? d
          : {
              ...d,
              enabled: true,
              slots: [
                ...d.slots,
                {
                  id: newId,
                  start: "7:00 PM",
                  end: "9:00 PM",
                },
              ],
            },
      ),
    );
    setEditingSlot({ day, slotId: newId });
    setOpenDropdown({ day, slotId: newId, field: "start" });
  };
  const removeSlot = (day: DayName, slotId: string) => {
    setWeeklyHours(
      weeklyHours.map((d) => {
        if (d.day !== day) return d;
        const remaining = d.slots.filter((s) => s.id !== slotId);
        return {
          ...d,
          enabled: remaining.length > 0,
          slots: remaining,
        };
      }),
    );
  };
  const handleCopyApply = (sourceDayName: DayName, targetDays: DayName[]) => {
    const src = weeklyHours.find((d) => d.day === sourceDayName);
    if (!src) return;
    setWeeklyHours(
      weeklyHours.map((d) =>
        targetDays.includes(d.day)
          ? {
              ...d,
              enabled: src.slots.length > 0,
              slots: src.slots.map((s, idx) => ({
                ...s,
                id: `${d.day}-copy-${Date.now()}-${idx}`,
              })),
            }
          : d,
      ),
    );
    setCopySourceDay(null);
  };
  const handleSave = async () => {
    setHasCompletedBookingsSetup(true);
    await saveAvailability();
  };
  return (
    <div className="flex flex-col gap-5 pb-20">
      <button
        type="button"
        onClick={handleBack}
        className="inline-flex w-fit items-center gap-1.5 text-[13px] font-medium text-[#5f5f69] hover:text-[#18171d]"
      >
        <ArrowLeftIcon size={14} />
        Bookings
      </button>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[24px] leading-7.75 font-semibold text-[#18171d]">
            Availability &amp; pricing
          </h1>
          <p className="mt-1 text-[14px] text-[#5f5f69]">
            Set when people can book you, and what your calls cost.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="relative flex h-9.75 items-center gap-2 rounded-[10px] border border-[#e2e0e6] bg-white px-3">
            <GlobeIcon size={14} className="shrink-0 text-[#5f5f69]" />
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="appearance-none bg-transparent pr-4 text-[13px] font-medium text-[#353241] outline-none"
            >
              <option>Asia/Kolkata (IST)</option>
              <option>America/New_York (EST)</option>
              <option>Europe/London (GMT)</option>
              <option>Asia/Singapore (SGT)</option>
            </select>
            <CaretDownIcon
              size={12}
              className="pointer-events-none absolute right-2.5 text-[#5f5f69]"
            />
          </div>
          <button
            type="button"
            disabled={!isAvailabilityDirty && !isSavingAvailability}
            onClick={handleSave}
            className={`flex h-10 items-center justify-center rounded-[10px] px-4 text-[14px] font-semibold transition ${
              isSavingAvailability
                ? "bg-[#353241] text-white"
                : isAvailabilityDirty
                  ? "bg-[#18171d] text-white hover:bg-[#2d2c34]"
                  : "cursor-not-allowed bg-[#eceae7] text-[#a09fa8]"
            }`}
          >
            {isSavingAvailability ? "Saving…" : "Save availability"}
          </button>
        </div>
      </div>
      <div className="inline-flex h-11.5 w-fit items-center gap-1 rounded-xl border border-[#e6e3de] bg-white p-1.25">
        <button
          type="button"
          onClick={() => handleSwitchTab("Availability")}
          className={`flex h-9 items-center gap-2 rounded-[9px] px-4 text-[14px] transition ${
            activeTab === "Availability"
              ? "bg-[#18171d] font-semibold text-white"
              : "font-medium text-[#5f5f69] hover:text-[#18171d]"
          }`}
        >
          <CalendarIcon size={15} />
          Availability
        </button>
        <button
          type="button"
          onClick={() => handleSwitchTab("Pricing")}
          className={`flex h-9 items-center gap-2 rounded-[9px] px-4 text-[14px] transition ${
            activeTab === "Pricing"
              ? "bg-[#18171d] font-semibold text-white"
              : "font-medium text-[#5f5f69] hover:text-[#18171d]"
          }`}
        >
          <CurrencyCircleDollarIcon size={15} />
          Pricing
        </button>
      </div>
      {activeTab === "Pricing" ? (
        <div className="grid max-w-179 grid-cols-1 gap-4 rounded-[14px] border border-[#e2e0e6] bg-white p-6 sm:grid-cols-2">
          <div className="rounded-xl border border-[#e2e0e6] p-4">
            <p className="text-[14px] font-semibold text-[#18171d]">
              1:1 Video Call · 30 min
            </p>
            <p className="mt-0.5 text-[12px] text-[#5f5f69]">
              Deep-dive feedback or mentoring
            </p>
            <div className="mt-3 flex items-center rounded-[10px] border border-[#e2e0e6] px-3">
              <span className="text-[14px] font-semibold text-[#5f5f69]">
                ₹
              </span>
              <input
                type="number"
                value={videoPrice}
                onChange={(e) => setVideoPrice(e.target.value)}
                className="h-10 w-full px-2 text-[14px] font-semibold text-[#18171d] outline-none"
              />
            </div>
          </div>
          <div className="rounded-xl border border-[#e2e0e6] p-4">
            <p className="text-[14px] font-semibold text-[#18171d]">
              1:1 Voice Call · 15 min
            </p>
            <p className="mt-0.5 text-[12px] text-[#5f5f69]">
              Quick Q&amp;A session
            </p>
            <div className="mt-3 flex items-center rounded-[10px] border border-[#e2e0e6] px-3">
              <span className="text-[14px] font-semibold text-[#5f5f69]">
                ₹
              </span>
              <input
                type="number"
                value={voicePrice}
                onChange={(e) => setVoicePrice(e.target.value)}
                className="h-10 w-full px-2 text-[14px] font-semibold text-[#18171d] outline-none"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_295px] min-[1400px]:grid-cols-[minmax(0,716px)_350px]">
          <div className="flex min-w-0 flex-col gap-4 rounded-[14px] border border-[#e6e3de] bg-white p-5 sm:p-6">
            <div>
              <h2 className="text-[16px] font-semibold text-[#18171d]">
                Weekly hours
              </h2>
              <p className="mt-1 text-[13px] leading-4.5 text-[#5f5f69]">
                Set when you’re free. Fans and brands book from these hours —
                you approve every request. Brand calls follow your AI agent’s
                hours while it’s on.
              </p>
            </div>
            <div className="divide-y divide-[#e6e3de]">
              {weeklyHours.map((d) => {
                const usedStarts = new Set(d.slots.map((s) => s.start));
                return (
                  <div
                    key={d.day}
                    className="relative flex items-center justify-between gap-2 py-3"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <button
                        type="button"
                        onClick={() => toggleDayEnabled(d.day)}
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] transition ${
                          d.enabled
                            ? "bg-[#18171d] text-white"
                            : "border border-[#d8d5cf] bg-white"
                        }`}
                        aria-label={`Toggle ${d.day}`}
                      >
                        {d.enabled && <CheckIcon size={12} weight="bold" />}
                      </button>
                      <span className="w-20 shrink-0 text-[14px] font-medium text-[#18171d]">
                        {d.day}
                      </span>
                      {!d.enabled ? (
                        <span className="text-[13px] text-[#8a8a96]">
                          Unavailable
                        </span>
                      ) : (
                        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
                          {d.slots.map((slot, sIdx) => {
                            const isEditingThis =
                              editingSlot?.day === d.day &&
                              editingSlot?.slotId === slot.id;
                            const showEndDropdown =
                              openDropdown?.day === d.day &&
                              openDropdown?.slotId === slot.id &&
                              openDropdown?.field === "end";
                            const showStartDropdown =
                              openDropdown?.day === d.day &&
                              openDropdown?.slotId === slot.id &&
                              openDropdown?.field === "start";
                            const pickerOptions = TIME_OPTIONS.filter(
                              (t) =>
                                [
                                  "6:00 PM",
                                  "6:30 PM",
                                  "7:00 PM",
                                  "7:30 PM",
                                  "8:00 PM",
                                  "8:30 PM",
                                  "9:00 PM",
                                  "9:30 PM",
                                ].includes(t) ||
                                t === slot.start ||
                                t === slot.end,
                            );
                            if (!isEditingThis) {
                              return (
                                <React.Fragment key={slot.id}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEditingSlot({
                                        day: d.day,
                                        slotId: slot.id,
                                      });
                                      setOpenDropdown({
                                        day: d.day,
                                        slotId: slot.id,
                                        field: "start",
                                      });
                                    }}
                                    className="flex h-8.25 shrink-0 items-center whitespace-nowrap rounded-lg border border-[#d8d5cf] bg-white px-2.5 text-[12.5px] font-medium text-[#18171d] transition hover:border-[#18171d]"
                                  >
                                    {formatRangeLabel(slot.start, slot.end)}
                                  </button>
                                  {sIdx === d.slots.length - 1 && (
                                    <button
                                      type="button"
                                      onClick={() => addSlot(d.day)}
                                      className="flex h-7.5 w-7.5 shrink-0 items-center justify-center rounded-lg border border-[#e2e0e6] text-[#353241] hover:bg-[#fafaf8]"
                                      aria-label={`Add hours for ${d.day}`}
                                    >
                                      <PlusIcon size={13} weight="bold" />
                                    </button>
                                  )}
                                </React.Fragment>
                              );
                            }
                            return (
                              <div
                                key={slot.id}
                                className="relative flex w-full flex-wrap items-center gap-2 pt-0.5"
                              >
                                <div className="relative">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setOpenDropdown(
                                        showStartDropdown
                                          ? null
                                          : {
                                              day: d.day,
                                              slotId: slot.id,
                                              field: "start",
                                            },
                                      )
                                    }
                                    className="flex h-8.25 min-w-23 items-center justify-between gap-2 rounded-lg border border-[#18171d] bg-white px-2.5 text-[13px] font-medium text-[#18171d]"
                                  >
                                    <span>{slot.start}</span>
                                    <CaretDownIcon
                                      size={11}
                                      className="text-[#5f5f69]"
                                    />
                                  </button>
                                  {showStartDropdown && (
                                    <div className="absolute top-10 left-0 z-30 w-47.5 rounded-[10px] border border-[#e6e3de] bg-white p-1.75 shadow-xl">
                                      <div className="max-h-50 overflow-y-auto">
                                        {(pickerOptions.length >= 5
                                          ? pickerOptions
                                          : TIME_OPTIONS
                                        ).map((t) => {
                                          const inUse =
                                            (usedStarts.has(t) ||
                                              t === "6:00 PM") &&
                                            t !== slot.start;
                                          const isSelected = t === slot.start;
                                          return (
                                            <button
                                              key={t}
                                              type="button"
                                              disabled={inUse}
                                              onClick={() => {
                                                updateSlotTime(
                                                  d.day,
                                                  slot.id,
                                                  "start",
                                                  t,
                                                );
                                                setOpenDropdown(null);
                                              }}
                                              className={`flex h-7.75 w-full items-center justify-between rounded-md px-2.5 text-left text-[13px] ${
                                                inUse
                                                  ? "cursor-not-allowed text-[#bebdc4]"
                                                  : isSelected
                                                    ? "bg-[#f3f2f0] font-semibold text-[#18171d]"
                                                    : "text-[#18171d] hover:bg-[#fafaf8]"
                                              }`}
                                            >
                                              <span>{t}</span>
                                              {inUse ? (
                                                <span className="text-[10px] font-medium text-[#bebdc4]">
                                                  In use
                                                </span>
                                              ) : isSelected ? (
                                                <CheckIcon
                                                  size={12}
                                                  weight="bold"
                                                />
                                              ) : null}
                                            </button>
                                          );
                                        })}
                                      </div>
                                      <div className="my-1.5 h-px w-full bg-[#e6e3de]" />
                                      <p className="px-1.5 text-[11px] leading-3.5 text-[#8a8a96]">
                                        Times already in your hours are greyed
                                        out.
                                      </p>
                                    </div>
                                  )}
                                </div>
                                <span className="text-[#8a8a96]">–</span>
                                <div className="relative">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setOpenDropdown(
                                        showEndDropdown
                                          ? null
                                          : {
                                              day: d.day,
                                              slotId: slot.id,
                                              field: "end",
                                            },
                                      )
                                    }
                                    className="flex h-8.25 min-w-23 items-center justify-between gap-2 rounded-lg border border-[#e6e3de] bg-white px-2.5 text-[13px] font-medium text-[#18171d]"
                                  >
                                    <span>{slot.end}</span>
                                    <CaretDownIcon
                                      size={11}
                                      className="text-[#5f5f69]"
                                    />
                                  </button>
                                  {showEndDropdown && (
                                    <div className="absolute top-10 left-0 z-30 w-47.5 rounded-[10px] border border-[#e6e3de] bg-white p-1.75 shadow-xl">
                                      <div className="max-h-50 overflow-y-auto">
                                        {TIME_OPTIONS.map((t) => (
                                          <button
                                            key={t}
                                            type="button"
                                            onClick={() => {
                                              updateSlotTime(
                                                d.day,
                                                slot.id,
                                                "end",
                                                t,
                                              );
                                              setOpenDropdown(null);
                                            }}
                                            className={`flex h-7.75 w-full items-center justify-between rounded-md px-2.5 text-left text-[13px] ${
                                              t === slot.end
                                                ? "bg-[#f3f2f0] font-semibold text-[#18171d]"
                                                : "text-[#18171d] hover:bg-[#fafaf8]"
                                            }`}
                                          >
                                            <span>{t}</span>
                                            {t === slot.end && (
                                              <CheckIcon
                                                size={12}
                                                weight="bold"
                                              />
                                            )}
                                          </button>
                                        ))}
                                      </div>
                                    </div>
                                  )}
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingSlot(null);
                                    setOpenDropdown(null);
                                  }}
                                  className="flex h-7 w-7 items-center justify-center rounded-[7px] bg-[#18171d] text-white"
                                  aria-label="Done editing slot"
                                >
                                  <CheckIcon size={12} weight="bold" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingSlot(null);
                                    setOpenDropdown(null);
                                    removeSlot(d.day, slot.id);
                                  }}
                                  className="flex h-7 w-7 items-center justify-center rounded-[7px] text-[#8a8a96] hover:bg-[#f3f2f0] hover:text-[#18171d]"
                                  aria-label="Remove slot"
                                >
                                  <X size={13} />
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                    {d.enabled && (
                      <div className="relative shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            setCopySourceDay(
                              copySourceDay === d.day ? null : d.day,
                            )
                          }
                          className={`text-[12px] font-medium transition ${
                            copySourceDay === d.day
                              ? "text-[#18171d]"
                              : "text-[#8a8a96] hover:text-[#18171d]"
                          }`}
                        >
                          Copy
                        </button>
                        {copySourceDay === d.day && (
                          <CopyHoursPopover
                            sourceDay={d}
                            allDays={weeklyHours}
                            onCancel={() => setCopySourceDay(null)}
                            onApply={(targets) =>
                              handleCopyApply(d.day, targets)
                            }
                          />
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="flex items-start gap-2.5 rounded-[10px] bg-[#f3f2f0] p-3.5 text-[12px] leading-4.25 text-[#353241]">
              <ShieldIcon
                size={15}
                className="mt-0.5 shrink-0 text-[#5f5f69]"
              />
              <span>
                Changes to your hours only apply to new bookings — calls already
                booked won’t change. Every request needs your approval, and
                unanswered requests expire after 48h or 2h before the call.
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-3.5">
            <div className="flex flex-col gap-2.5 rounded-[14px] border border-[#e6e3de] bg-white p-4.5">
              <div>
                <h3 className="text-[15px] font-semibold text-[#18171d]">
                  Unavailable days
                </h3>
                <p className="mt-1 text-[12px] leading-4.25 text-[#5f5f69]">
                  No one can book you on these days. If your AI agent is on, it
                  still takes brand calls.
                </p>
              </div>
              {unavailableDays.map((ov) => (
                <div
                  key={ov.id}
                  className="flex items-center gap-3 rounded-[10px] bg-[#f3f2f0] px-3.5 py-3"
                >
                  <div className="flex w-11 shrink-0 flex-col items-center">
                    <span className="text-[10px] font-semibold text-[#8a8a96]">
                      {ov.month}
                    </span>
                    <span className="text-[15px] font-semibold text-[#18171d]">
                      {ov.rangeLabel}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold text-[#18171d]">
                      {ov.title}
                    </p>
                    <p className="text-[12px] text-[#5f5f69]">{ov.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setUnavailableDays(
                        unavailableDays.filter((item) => item.id !== ov.id),
                      )
                    }
                    className="rounded p-1 text-[#8a8a96] hover:text-[#18171d]"
                    aria-label={`Remove ${ov.title}`}
                  >
                    <X size={13} />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => setUnavailableModalOpen(true)}
                className="flex h-8.75 w-full items-center justify-center rounded-[10px] border border-[#e6e3de] bg-white text-[13px] font-semibold text-[#18171d] transition hover:bg-[#fafaf8]"
              >
                Add unavailable days
              </button>
            </div>
            <div className="flex flex-col gap-3 rounded-[14px] border border-[#e6e3de] bg-white p-4.5">
              <div>
                <h3 className="text-[15px] font-semibold text-[#18171d]">
                  Booking rules
                </h3>
                <p className="mt-0.5 text-[12px] text-[#5f5f69]">
                  Recommended settings — most creators keep these.
                </p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-[#353241]">
                  Break between calls
                </span>
                <select
                  value={bookingRules.breakMin}
                  onChange={(e) =>
                    setBookingRules({
                      ...bookingRules,
                      breakMin: e.target.value,
                    })
                  }
                  className="h-7.75 rounded-lg bg-[#f3f2f0] px-2.5 text-[13px] font-medium text-[#18171d] outline-none"
                >
                  <option>10 min</option>
                  <option>15 min</option>
                  <option>30 min</option>
                </select>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-[#353241]">
                  Notice before a booking
                </span>
                <select
                  value={bookingRules.noticeHours}
                  onChange={(e) =>
                    setBookingRules({
                      ...bookingRules,
                      noticeHours: e.target.value,
                    })
                  }
                  className="h-7.75 rounded-lg bg-[#f3f2f0] px-2.5 text-[13px] font-medium text-[#18171d] outline-none"
                >
                  <option>12 hours</option>
                  <option>24 hours</option>
                  <option>48 hours</option>
                </select>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-[#353241]">
                  Book up to
                </span>
                <select
                  value={bookingRules.bookAheadDays}
                  onChange={(e) =>
                    setBookingRules({
                      ...bookingRules,
                      bookAheadDays: e.target.value,
                    })
                  }
                  className="h-7.75 rounded-lg bg-[#f3f2f0] px-2.5 text-[13px] font-medium text-[#18171d] outline-none"
                >
                  <option>14 days ahead</option>
                  <option>30 days ahead</option>
                  <option>60 days ahead</option>
                </select>
              </div>
              <button
                type="button"
                onClick={() =>
                  setBookingRules({
                    breakMin: "15 min",
                    noticeHours: "24 hours",
                    bookAheadDays: "30 days ahead",
                  })
                }
                className="w-fit text-[12px] font-semibold text-[#353241] hover:underline"
              >
                Reset to recommended
              </button>
            </div>
            <div className="flex flex-col gap-2 rounded-[14px] border border-[#e2e0e6] bg-white p-4.5">
              <h3 className="text-[15px] font-semibold text-[#18171d]">
                Barter collaborations
              </h3>
              <p className="text-[12px] leading-4.25 text-[#5f5f69]">
                Whether brands can offer you a product-exchange deal instead of
                a paid one — based on your Instagram follower count.
              </p>
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#18171d]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#18171d]" />
                Available to you — under 10,000 Instagram followers
              </div>
              <p className="text-[12px] leading-4.25 text-[#5f5f69]">
                AI never takes a barter call, even if your AI agent is on.
                You’ll handle those yourself.
              </p>
            </div>
          </div>
        </div>
      )}
      <UnavailableDaysModal
        open={unavailableModalOpen}
        existingOverrides={unavailableDays}
        onClose={() => setUnavailableModalOpen(false)}
        onAdd={(ov) => setUnavailableDays([...unavailableDays, ov])}
      />
      {unsavedLeaveModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#18171d]/45 p-4">
          <div className="w-full max-w-110 rounded-[18px] bg-white p-6 shadow-2xl">
            <h3 className="text-[18px] font-semibold text-[#18171d]">
              Save changes to availability?
            </h3>
            <p className="mt-1.5 text-[14px] leading-5 text-[#5f5f69]">
              You changed your weekly hours. If you leave now, these changes
              won’t be saved.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  discardAvailabilityChanges();
                  setUnsavedLeaveModal(false);
                  router.push("/dashboard/bookings");
                }}
                className="h-10.5 flex-1 rounded-[10px] border border-[#e2e0e6] bg-white px-4 text-[14px] font-semibold text-[#18171d] hover:bg-[#fafaf8]"
              >
                Discard
              </button>
              <button
                type="button"
                onClick={async () => {
                  await handleSave();
                  setUnsavedLeaveModal(false);
                  router.push("/dashboard/bookings");
                }}
                className="h-10 flex-1 rounded-[10px] bg-[#18171d] px-4 text-[14px] font-semibold text-white hover:bg-[#2d2c34]"
              >
                Save and leave
              </button>
            </div>
            <button
              type="button"
              onClick={() => setUnsavedLeaveModal(false)}
              className="mt-3.5 block w-full text-center text-[13px] font-semibold text-[#353241] hover:underline"
            >
              Keep editing
            </button>
          </div>
        </div>
      )}
      {unsavedTabModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#18171d]/45 p-4">
          <div className="w-full max-w-110 rounded-[18px] bg-white p-6 shadow-2xl">
            <h3 className="text-[18px] font-semibold text-[#18171d]">
              Save changes to availability?
            </h3>
            <p className="mt-1.5 text-[14px] leading-5 text-[#5f5f69]">
              You changed your weekly hours. Save them before you switch to
              Pricing, or they’ll be lost.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  discardAvailabilityChanges();
                  setUnsavedTabModal(false);
                  setActiveTab("Pricing");
                }}
                className="h-10.5 flex-1 rounded-[10px] border border-[#e2e0e6] bg-white px-4 text-[14px] font-semibold text-[#18171d] hover:bg-[#fafaf8]"
              >
                Discard
              </button>
              <button
                type="button"
                onClick={async () => {
                  await handleSave();
                  setUnsavedTabModal(false);
                  setActiveTab("Pricing");
                }}
                className="h-10 flex-1 rounded-[10px] bg-[#18171d] px-4 text-[14px] font-semibold text-white hover:bg-[#2d2c34]"
              >
                Save availability
              </button>
            </div>
            <button
              type="button"
              onClick={() => setUnsavedTabModal(false)}
              className="mt-3.5 block w-full text-center text-[13px] font-semibold text-[#353241] hover:underline"
            >
              Stay on Availability
            </button>
          </div>
        </div>
      )}
      {availabilitySavedToast && (
        <div className="fixed bottom-6 left-1/2 z-40 flex h-10.25 -translate-x-1/2 items-center gap-2.5 rounded-xl bg-[#2e9260] px-4 text-white shadow-lg">
          <CheckIcon size={16} weight="bold" />
          <span className="text-[13px] font-medium">
            Availability saved · Your booked calls stay as they are
          </span>
        </div>
      )}
    </div>
  );
}
