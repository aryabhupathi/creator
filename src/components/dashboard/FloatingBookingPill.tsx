"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRightIcon,
  CheckIcon,
  GlobeIcon,
  X,
} from "@phosphor-icons/react";
import { useAppStore } from "@/store/app-store";
export function FloatingBookingPill() {
  const { profile, hasCompletedBookingsSetup } = useAppStore();
  const [copied, setCopied] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  if (!hasCompletedBookingsSetup) return null;
  const handle = profile.username || "aanya";
  const bookingLink = `creator.link/${handle}`;
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`https://${bookingLink}`);
    } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <>
      <div className="fixed right-6 bottom-6 z-30 flex h-13.25 items-center gap-2.5 rounded-full border border-[#e2e0e6] bg-white pr-2 pl-4 shadow-[0_8px_24px_rgba(24,23,29,0.08)]">
        <GlobeIcon size={16} className="shrink-0 text-[#5f5f69]" />
        <div className="flex flex-col leading-tight">
          <span className="text-[11px] font-medium text-[#5f5f69]">
            Your booking page
          </span>
          <span className="text-[13px] font-semibold text-[#18171d]">
            {bookingLink}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="ml-1 flex h-8.75 items-center gap-1 rounded-full border border-[#e2e0e6] bg-white px-3 text-[13px] font-semibold text-[#18171d] transition hover:bg-[#fafaf8]"
        >
          {copied ? (
            <>
              <CheckIcon size={13} className="text-[#1a9e58]" weight="bold" />
              Copied
            </>
          ) : (
            "Copy"
          )}
        </button>
        <button
          type="button"
          onClick={() => setPreviewOpen(true)}
          className="flex h-8.25 items-center gap-1.5 rounded-full bg-[#18171d] px-3.5 text-[13px] font-semibold text-white transition hover:bg-[#2d2c34]"
        >
          <ArrowUpRightIcon size={14} weight="bold" />
          Open
        </button>
      </div>
      {previewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#18171d]/40 p-4">
          <div className="w-full max-w-115 rounded-[18px] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[12px] font-semibold text-[#592eff]">
                  {bookingLink}
                </p>
                <h3 className="mt-0.5 text-[18px] font-semibold text-[#18171d]">
                  Book a 1:1 Call with {profile.firstName || "Aanya"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="rounded-lg p-1 text-[#5f5f69] hover:bg-[#f5f4f7]"
              >
                <X size={16} />
              </button>
            </div>
            <p className="mt-2 text-[13px] leading-4.75 text-[#5f5f69]">
              One link for everyone — bio, stories, emails, media kit. Fans and
              brands book from your available hours and tell us who they are
              when booking.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#e2e0e6] p-3.5">
                <p className="text-[13px] font-semibold text-[#18171d]">
                  Video Call · 30 min
                </p>
                <p className="mt-0.5 text-[12px] text-[#5f5f69]">
                  1:1 Creator Mentoring
                </p>
                <p className="mt-2 text-[15px] font-bold text-[#18171d]">
                  ₹1,500
                </p>
              </div>
              <div className="rounded-xl border border-[#e2e0e6] p-3.5">
                <p className="text-[13px] font-semibold text-[#18171d]">
                  Voice Call · 15 min
                </p>
                <p className="mt-0.5 text-[12px] text-[#5f5f69]">
                  Quick Q&amp;A / Feedback
                </p>
                <p className="mt-2 text-[15px] font-bold text-[#18171d]">
                  ₹800
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="flex h-10 flex-1 items-center justify-center rounded-[10px] border border-[#e2e0e6] bg-white text-[13px] font-semibold text-[#353241] transition hover:bg-[#fafaf8]"
              >
                Close
              </button>
              <Link
                href="/site"
                onClick={() => setPreviewOpen(false)}
                className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-[10px] bg-[#18171d] text-[13px] font-semibold text-white transition hover:bg-[#2d2c34]"
              >
                Visit Full Page
                <ArrowUpRightIcon size={14} weight="bold" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
