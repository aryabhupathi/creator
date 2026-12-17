"use client";
import React, { useState } from "react";
import { CheckIcon, WalletIcon, X } from "@phosphor-icons/react";
import { CallRequest, DECLINE_REASONS } from "@/data/mock-data";
interface DeclineRequestModalProps {
  request: CallRequest | null;
  onCancel: () => void;
  onConfirmDecline: (
    id: string,
    reason: string,
    note: string,
    sendBookingLink: boolean,
  ) => void;
}
export function DeclineRequestModal({
  request,
  onCancel,
  onConfirmDecline,
}: DeclineRequestModalProps) {
  const [reason, setReason] = useState(DECLINE_REASONS[0]);
  const [note, setNote] = useState("");
  const [sendLink, setSendLink] = useState(true);
  if (!request) return null;
  const firstName = request.callerName.split(" ")[0];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#18171d]/45 p-4">
      <div className="w-full max-w-140 rounded-[18px] bg-white p-7 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[18px] font-semibold text-[#18171d]">
              Decline {firstName}’s request?
            </h2>
            <p className="mt-0.5 text-[13px] text-[#5f5f69]">
              {request.whenLabel.split("–")[0].trim()} · {request.type} ·{" "}
              {request.durationMin} min · ₹
              {request.amountInr.toLocaleString("en-IN")}
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg p-1 text-[#5f5f69] hover:bg-[#f5f4f7]"
            aria-label="Close"
          >
            <X size={15} />
          </button>
        </div>
        <div className="mt-5">
          <label className="text-[13px] font-semibold text-[#353241]">
            Reason
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            {DECLINE_REASONS.map((r) => {
              const active = reason === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => setReason(r)}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition ${
                    active
                      ? "bg-[#18171d] text-white"
                      : "border border-[#e2e0e6] bg-white text-[#353241] hover:bg-[#fafaf8]"
                  }`}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </div>
        <div className="mt-5">
          <div className="flex items-center gap-1.5">
            <label className="text-[13px] font-semibold text-[#353241]">
              Message for {firstName}
            </label>
            <span className="text-[12px] text-[#8a8a96]">(optional)</span>
          </div>
          <p className="mt-0.5 text-[12px] text-[#5f5f69]">
            {firstName} will see this. A short note on why helps.
          </p>
          <div className="relative mt-2">
            <textarea
              value={note}
              maxLength={300}
              onChange={(e) => setNote(e.target.value)}
              placeholder={`e.g. “So sorry ${firstName}, I’m travelling that day — would love to chat another time!”`}
              className="h-22.75 w-full resize-none rounded-[10px] border-[1.5px] border-[#18171d] bg-white px-3.5 pt-3 pb-6 text-[13px] text-[#18171d] outline-none placeholder:text-[#a09fa8]"
            />
            <span className="pointer-events-none absolute right-3.5 bottom-2.5 text-[11px] text-[#8a8a96]">
              {note.length} / 300
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSendLink((v) => !v)}
          className="mt-3 flex items-start gap-2.5 text-left"
        >
          <span
            className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-[5px] transition ${
              sendLink
                ? "bg-[#18171d] text-white"
                : "border border-[#d8d5cf] bg-white"
            }`}
          >
            {sendLink && <CheckIcon size={12} weight="bold" />}
          </span>
          <div>
            <p className="text-[13px] font-medium text-[#18171d]">
              Send my booking link so {firstName} can pick another time
            </p>
            <p className="text-[12px] text-[#5f5f69]">
              They’ll see your open times for the next 30 days.
            </p>
          </div>
        </button>
        <div className="mt-4 flex items-center gap-2 rounded-[10px] bg-[#f5f6f9] px-3.5 py-2.5 text-[12px] text-[#353241]">
          <WalletIcon size={14} className="shrink-0 text-[#5f5f69]" />
          <span>
            {firstName} gets her ₹{request.amountInr.toLocaleString("en-IN")}{" "}
            back automatically. The slot opens up for others.
          </span>
        </div>
        <div className="mt-5 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="flex h-10.5 items-center justify-center rounded-[10px] border border-[#e2e0e6] bg-white px-4 text-[13px] font-semibold text-[#18171d] hover:bg-[#fafaf8]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirmDecline(request.id, reason, note, sendLink)}
            className="flex h-10 items-center justify-center rounded-[10px] bg-[#d94848] px-4 text-[13px] font-semibold text-white transition hover:bg-[#b91a12]"
          >
            Decline request
          </button>
        </div>
      </div>
    </div>
  );
}
