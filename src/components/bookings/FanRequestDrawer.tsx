"use client";
import React from "react";
import {
  CalendarIcon,
  ClockIcon,
  PhoneIcon,
  VideoCameraIcon,
  WalletIcon,
  X,
} from "@phosphor-icons/react";
import { CallRequest } from "@/data/mock-data";
interface FanRequestDrawerProps {
  request: CallRequest | null;
  onClose: () => void;
  onAccept: (id: string) => void;
  onDecline: (request: CallRequest) => void;
}
export function FanRequestDrawer({
  request,
  onClose,
  onAccept,
  onDecline,
}: FanRequestDrawerProps) {
  if (!request) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#18171d]/22">
      <div className="flex-1" onClick={onClose} />
      <div className="flex h-full w-full max-w-125 flex-col bg-white p-7 shadow-2xl">
        <div className="flex items-start gap-3.5">
          <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-[#f5f6f9] text-[18px] font-semibold text-[#353241]">
            {request.initial}
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-[18px] font-semibold text-[#18171d]">
              {request.callerName}
            </h2>
            <p className="text-[13px] text-[#5f5f69]">
              {request.handle} · {request.fanSince}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <span className="inline-flex rounded-full bg-[#f5f6f9] px-2.5 py-0.5 text-[11px] font-medium text-[#353241]">
                {request.badgeText}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#fff4e5] px-2.5 py-0.5 text-[11px] font-medium text-[#b06810]">
                <ClockIcon size={11} />
                {request.respondIn}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-[#5f5f69] hover:bg-[#f5f4f7]"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>
        <div className="my-5 h-px w-full bg-[#e2e0e6]" />
        <div className="flex flex-col gap-3.5">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f5f6f9] text-[#5f5f69]">
              {request.type === "Video" ? (
                <VideoCameraIcon size={15} />
              ) : (
                <PhoneIcon size={15} />
              )}
            </div>
            <div>
              <p className="text-[12px] font-normal text-[#5f5f69]">Call</p>
              <p className="text-[14px] font-semibold text-[#18171d]">
                {request.type} call · {request.durationMin} min
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f5f6f9] text-[#5f5f69]">
              <CalendarIcon size={15} />
            </div>
            <div>
              <p className="text-[12px] font-normal text-[#5f5f69]">When</p>
              <p className="text-[14px] font-semibold text-[#18171d]">
                {request.whenFullLabel}
              </p>
              {request.conflictWarning && (
                <p className="mt-1 text-[12px] text-[#8a8a96]">
                  1 other request for this time — the first one you accept gets
                  the slot
                </p>
              )}
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f5f6f9] text-[#5f5f69]">
              <WalletIcon size={15} />
            </div>
            <div>
              <p className="text-[12px] font-normal text-[#5f5f69]">Payment</p>
              <p className="text-[14px] font-semibold text-[#18171d]">
                ₹{request.amountInr.toLocaleString("en-IN")} paid
              </p>
              <p className="mt-0.5 text-[12px] leading-4.25 text-[#8a8a96]">
                Held safely until you accept. Refunded to{" "}
                {request.callerName.split(" ")[0]} automatically if you decline.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-5 rounded-xl bg-[#f5f6f9] p-4">
          <p className="text-[12px] font-semibold text-[#5f5f69]">
            Message from {request.callerName.split(" ")[0]}
          </p>
          <p className="mt-1.5 text-[14px] leading-5.25 text-[#353241]">
            {request.fullMessage}
          </p>
        </div>
        <div className="flex-1" />
        <div className="flex items-center justify-end gap-2.5 border-t border-[#e2e0e6] pt-4">
          <button
            type="button"
            onClick={() => onDecline(request)}
            className="flex h-10.5 items-center justify-center rounded-[10px] border border-[#d94848] bg-white px-5 text-[14px] font-semibold text-[#d94848] transition hover:bg-[#fff5f5]"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => {
              onAccept(request.id);
              onClose();
            }}
            className="flex h-10 items-center justify-center rounded-[10px] bg-[#18171d] px-5 text-[14px] font-semibold text-white transition hover:bg-[#2d2c34]"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
