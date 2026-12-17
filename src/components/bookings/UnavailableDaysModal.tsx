"use client";
import React, { useMemo, useState } from "react";
import {
  CalendarIcon,
  CaretLeftIcon,
  CaretRightIcon,
  WarningIcon,
  X,
} from "@phosphor-icons/react";
import { BOOKED_OCTOBER_CALLS, UnavailableOverride } from "@/data/mock-data";
interface UnavailableDaysModalProps {
  open: boolean;
  existingOverrides: UnavailableOverride[];
  onClose: () => void;
  onAdd: (override: UnavailableOverride) => void;
}
export function UnavailableDaysModal({
  open,
  existingOverrides,
  onClose,
  onAdd,
}: UnavailableDaysModalProps) {
  const [selectedDays, setSelectedDays] = useState<number[]>([20, 21, 22]);
  const [note, setNote] = useState("Goa shoot");
  const alreadyBlocked = useMemo(() => {
    const s = new Set<number>();
    existingOverrides.forEach((o) => o.days.forEach((d) => s.add(d)));
    return s;
  }, [existingOverrides]);
  if (!open) return null;
  const toggleDay = (d: number) => {
    if (alreadyBlocked.has(d)) return;
    setSelectedDays((prev) =>
      prev.includes(d)
        ? prev.filter((x) => x !== d)
        : [...prev, d].sort((a, b) => a - b),
    );
  };
  const affectedCalls = BOOKED_OCTOBER_CALLS.filter((c) =>
    selectedDays.includes(c.day),
  );
  const rangeText =
    selectedDays.length === 0
      ? "Select days on calendar"
      : selectedDays.length === 1
        ? `Oct ${selectedDays[0]} · 1 day unavailable`
        : `Tue, Oct ${selectedDays[0]} – Thu, Oct ${selectedDays[selectedDays.length - 1]} · ${selectedDays.length} days unavailable`;
  const handleConfirm = () => {
    if (selectedDays.length === 0) return;
    const minD = selectedDays[0];
    const maxD = selectedDays[selectedDays.length - 1];
    onAdd({
      id: `unavail-${Date.now()}`,
      month: "OCT",
      rangeLabel: minD === maxD ? `${minD}` : `${minD}–${maxD}`,
      title: note.trim() || "Time off",
      subtitle: "Unavailable all day",
      days: selectedDays,
    });
    onClose();
  };
  const leadingBlanks = [null, null, null];
  const allDays = [
    ...leadingBlanks,
    ...Array.from({ length: 31 }, (_, i) => i + 1),
  ];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#18171d]/45 p-4">
      <div className="max-h-[92vh] w-full max-w-140 overflow-y-auto rounded-[18px] bg-white p-7 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[18px] font-semibold text-[#18171d]">
              Add unavailable days
            </h2>
            <p className="mt-0.5 text-[13px] text-[#5f5f69]">
              Pick the days you’re not available. No one can book you on these
              days.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-[#5f5f69] hover:bg-[#f5f4f7]"
          >
            <X size={15} />
          </button>
        </div>
        <div className="mt-4 rounded-xl border border-[#e6e3de] p-4">
          <div className="flex items-center justify-between pb-3">
            <span className="flex h-6 w-6 items-center justify-center text-[#5f5f69]">
              <CaretLeftIcon size={14} />
            </span>
            <span className="text-[14px] font-semibold text-[#18171d]">
              October 2026
            </span>
            <span className="flex h-6 w-6 items-center justify-center text-[#5f5f69]">
              <CaretRightIcon size={14} />
            </span>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[#8a8a96]">
            {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
              <div key={d} className="py-1">
                {d}
              </div>
            ))}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1 text-center">
            {allDays.map((day, idx) => {
              if (!day) return <div key={`blank-${idx}`} className="h-9" />;
              const isExisting = alreadyBlocked.has(day);
              const isSelected = selectedDays.includes(day);
              const isEndpoint =
                isSelected &&
                (day === selectedDays[0] ||
                  day === selectedDays[selectedDays.length - 1]);
              return (
                <button
                  key={day}
                  type="button"
                  disabled={isExisting}
                  onClick={() => toggleDay(day)}
                  className={`flex h-9 items-center justify-center rounded-lg text-[13px] font-medium transition ${
                    isExisting
                      ? "cursor-not-allowed text-[#a09fa8] line-through"
                      : isEndpoint
                        ? "bg-[#18171d] font-semibold text-white"
                        : isSelected
                          ? "bg-[#f0eeeb] font-medium text-[#18171d]"
                          : "text-[#18171d] hover:bg-[#f3f2f0]"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
          <p className="mt-2.5 text-[11px] text-[#8a8a96]">
            Oct 15–18 is already unavailable (Travelling)
          </p>
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-[10px] bg-[#f3f2f0] px-3.5 py-2.5 text-[13px] font-semibold text-[#18171d]">
          <CalendarIcon size={15} className="shrink-0 text-[#5f5f69]" />
          {rangeText}
        </div>
        <div className="mt-4">
          <label className="text-[12px] font-semibold text-[#353241]">
            Note for yourself (optional)
          </label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. Goa shoot"
            className="mt-1.5 h-10 w-full rounded-[10px] border border-[#e6e3de] px-3 text-[13px] text-[#18171d] outline-none focus:border-[#18171d]"
          />
        </div>
        {affectedCalls.length > 0 && (
          <div className="mt-4 rounded-xl bg-[#fff4e5] p-3.5 text-[#b06810]">
            <div className="flex items-center gap-2 text-[13px] font-semibold">
              <WarningIcon size={15} weight="fill" />
              {affectedCalls.length} booked call
              {affectedCalls.length > 1 ? "s" : ""} fall on these days
            </div>
            <div className="mt-2 space-y-1">
              {affectedCalls.map((call) => (
                <div
                  key={call.name}
                  className="flex items-center justify-between text-[12px] font-medium"
                >
                  <span className="font-semibold text-[#8c4f08]">
                    {call.name}
                  </span>
                  <span>{call.detail}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[12px] leading-4.25">
              These calls stay booked. If you can’t make one, cancel it from
              Upcoming — they’ll get your booking link to pick another time.
            </p>
          </div>
        )}
        <div className="mt-5 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="flex h-10.5 items-center justify-center rounded-[10px] border border-[#e6e3de] bg-white px-4 text-[13px] font-semibold text-[#18171d] hover:bg-[#fafaf8]"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={selectedDays.length === 0}
            onClick={handleConfirm}
            className="flex h-10 items-center justify-center rounded-[10px] bg-[#18171d] px-4 text-[13px] font-semibold text-white transition hover:bg-[#2d2c34] disabled:opacity-40"
          >
            Add unavailable days
          </button>
        </div>
      </div>
    </div>
  );
}
