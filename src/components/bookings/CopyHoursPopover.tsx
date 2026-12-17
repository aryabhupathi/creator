"use client";
import React, { useMemo, useState } from "react";
import { CheckIcon } from "@phosphor-icons/react";
import { DayAvailability, DayName } from "@/data/mock-data";
interface CopyHoursPopoverProps {
  sourceDay: DayAvailability;
  allDays: DayAvailability[];
  onCancel: () => void;
  onApply: (targetDays: DayName[]) => void;
}
function slotsSignature(d: DayAvailability) {
  return d.slots.map((s) => `${s.start}-${s.end}`).join("|");
}
export function CopyHoursPopover({
  sourceDay,
  allDays,
  onCancel,
  onApply,
}: CopyHoursPopoverProps) {
  const sourceSig = slotsSignature(sourceDay);
  const otherDays = useMemo(
    () => allDays.filter((d) => d.day !== sourceDay.day),
    [allDays, sourceDay.day],
  );
  const matchingDays = useMemo(
    () =>
      otherDays.filter(
        (d) => d.enabled && slotsSignature(d) === sourceSig && sourceSig !== "",
      ),
    [otherDays, sourceSig],
  );
  const [selected, setSelected] = useState<DayName[]>(() =>
    otherDays
      .filter((d) => !(d.enabled && slotsSignature(d) === sourceSig))
      .slice(0, 4)
      .map((d) => d.day),
  );
  const toggle = (day: DayName) => {
    setSelected((prev) =>
      prev.includes(day) ? prev.filter((x) => x !== day) : [...prev, day],
    );
  };
  const hoursLabel =
    sourceDay.slots.map((s) => `${s.start} – ${s.end}`).join(", ") ||
    "Unavailable";
  const ctaLabel =
    selected.length === 1
      ? `Copy to ${selected[0]}`
      : `Copy to ${selected.length} days`;
  return (
    <div className="absolute top-10 right-0 z-30 w-70 rounded-xl border border-[#e6e3de] bg-white p-4.25 shadow-xl">
      <h4 className="text-[14px] font-semibold text-[#18171d]">
        Copy {sourceDay.day}’s hours to
      </h4>
      <p className="mt-1 text-[12px] text-[#5f5f69]">{hoursLabel}</p>
      {matchingDays.length > 0 && (
        <p className="mt-2.5 rounded-lg bg-[#f3f2f0] px-2.5 py-2 text-[11px] leading-3.75 text-[#5f5f69]">
          {matchingDays.map((d) => d.day.slice(0, 3)).join(", ")} already have
          these hours — nothing to copy there.
        </p>
      )}
      <div className="mt-3 flex flex-col gap-1.5">
        {otherDays.map((d) => {
          const isSame = d.enabled && slotsSignature(d) === sourceSig;
          const isChecked = selected.includes(d.day);
          return (
            <button
              key={d.day}
              type="button"
              disabled={isSame}
              onClick={() => toggle(d.day)}
              className={`flex items-center justify-between rounded-md py-1 text-left text-[13px] transition ${
                isSame ? "cursor-not-allowed opacity-55" : "hover:bg-[#fafaf8]"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex h-4.5 w-4.5 items-center justify-center rounded-[5px] ${
                    isChecked && !isSame
                      ? "bg-[#18171d] text-white"
                      : "border border-[#d8d5cf] bg-white"
                  }`}
                >
                  {isChecked && !isSame && (
                    <CheckIcon size={11} weight="bold" />
                  )}
                </span>
                <span className="font-medium text-[#18171d]">{d.day}</span>
              </div>
              {isSame ? (
                <span className="text-[11px] font-normal text-[#8a8a96]">
                  Same hours
                </span>
              ) : !d.enabled ? (
                <span className="text-[11px] font-normal text-[#8a8a96]">
                  Turns it on
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
      <p className="mt-2.5 text-[11px] text-[#8a8a96]">
        Replaces the hours on the days you pick.
      </p>
      <div className="mt-3.5 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="h-8.75 rounded-lg border border-[#e6e3de] bg-white px-3 text-[12px] font-semibold text-[#18171d] hover:bg-[#fafaf8]"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={selected.length === 0}
          onClick={() => onApply(selected)}
          className="h-8.25 rounded-lg bg-[#18171d] px-3 text-[12px] font-semibold text-white disabled:opacity-40"
        >
          {ctaLabel}
        </button>
      </div>
    </div>
  );
}
