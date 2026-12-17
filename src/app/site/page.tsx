"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeftIcon,
  CalendarCheckIcon,
  CheckIcon,
  CopyIcon,
  GlobeIcon,
  PhoneIcon,
  SlidersHorizontalIcon,
  VideoCameraIcon,
  X,
} from "@phosphor-icons/react";
import { useAppStore } from "@/store/app-store";
import {
  WEBSITE_ACCENTS,
  WEBSITE_FONTS,
  WebsiteAccentKey,
} from "@/data/mock-data";
import { StorefrontPreview } from "@/components/onboarding/StorefrontPreview";
export default function LiveCreatorSitePage() {
  const { profile, setProfile, weeklyHours, timezone, upcomingCalls } =
    useAppStore();
  const [copied, setCopied] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);
  const [enquiryName, setEnquiryName] = useState("");
  const [enquiryTopic, setEnquiryTopic] = useState("");
  const firstName = profile.firstName?.trim() || "Aanya";
  const lastName = profile.lastName?.trim() || "Kapoor";
  const fullName = `${firstName} ${lastName}`.trim();
  const handle = profile.username?.trim() || "aanya";
  const bookingLink = `creator.link/${handle}`;
  const openDaysCount = weeklyHours.filter((d) => d.enabled).length;
  const activeAccent = WEBSITE_ACCENTS[profile.websiteAccent];
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(`https://${bookingLink}`);
    } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const handleSubmitEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setEnquirySubmitted(true);
  };
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fafaf8] text-[#18171d]">
      <header className="sticky top-0 z-20 border-b border-[#e2e0e6] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-336 items-center justify-between gap-4 px-6 lg:px-12">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-[#e2e0e6] bg-white px-3 text-[13px] font-semibold text-[#353241] transition hover:bg-[#f3f2f0]"
            >
              <ArrowLeftIcon size={14} weight="bold" />
              Back to Dashboard
            </Link>
            <div className="hidden items-center gap-2 rounded-full border border-[#e2e0e6] bg-[#fafaf8] px-3 py-1 sm:inline-flex">
              <span className="h-2 w-2 rounded-full bg-[#2e9260]" />
              <span className="text-[12px] font-medium text-[#353241]">
                Live · creators.app/{handle}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Link
              href="/onboarding/website"
              className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-[#e2e0e6] bg-white px-3.5 text-[13px] font-semibold text-[#353241] transition hover:bg-[#f3f2f0]"
            >
              <SlidersHorizontalIcon size={15} />
              Full Customizer
            </Link>
            <Link
              href="/dashboard/bookings"
              className="inline-flex h-9 items-center gap-1.5 rounded-[10px] bg-[#18171d] px-3.5 text-[13px] font-semibold text-white transition hover:bg-[#2d2c34]"
            >
              <CalendarCheckIcon size={15} />
              Manage Bookings
            </Link>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-336 px-6 py-8 lg:px-12">
        <div className="flex flex-col gap-1">
          <span className="text-[12px] font-medium tracking-[0.04em] text-[#6c6c77]">
            CREATOR WEBSITE · RETURNING ACCOUNT
          </span>
          <h1 className="text-[28px] leading-9 font-bold tracking-[-0.02em] text-[#353241]">
            {fullName}&apos;s live landing page
          </h1>
          <p className="text-[14px] leading-5 text-[#5f5f69]">
            Preview how fans and brands experience your page at{" "}
            <span className="font-semibold text-[#18171d]">
              creators.app/{handle}
            </span>{" "}
            and update your look anytime.
          </p>
        </div>
        <div className="mt-7 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.56fr)_minmax(300px,1fr)] min-[1440px]:grid-cols-[800px_1fr]">
          <StorefrontPreview
            username={handle}
            accent={profile.websiteAccent}
            font={profile.websiteFont}
            displayName={fullName}
            avatarUrl={profile.avatarUrl}
            onEnquiryClick={() => {
              setEnquirySubmitted(false);
              setEnquiryOpen(true);
            }}
          />
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl border border-[#e2e0e6] bg-white p-6">
              <div className="flex items-center gap-3.5">
                {profile.avatarUrl ? (
                  <Image
                    src={profile.avatarUrl}
                    alt={fullName}
                    width={48}
                    height={48}
                    unoptimized
                    className="h-12 w-12 shrink-0 rounded-full border border-[#e2e0e6] object-cover"
                  />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#18171d] text-[16px] font-semibold text-white">
                    {firstName.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h2 className="truncate text-[17px] font-bold text-[#353241]">
                      {fullName}
                    </h2>
                    <span className="rounded-full bg-[#eafaf0] px-2 py-0.5 text-[11px] font-semibold text-[#2e9260]">
                      Published
                    </span>
                  </div>
                  <p className="truncate text-[13px] text-[#5f5f69]">
                    creators.app/{handle}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-[#e2e0e6] bg-[#fafaf8] px-3.5 py-2.5">
                <div className="flex min-w-0 items-center gap-2">
                  <GlobeIcon size={16} className="shrink-0 text-[#5f5f69]" />
                  <span className="truncate text-[13px] font-semibold text-[#18171d]">
                    {bookingLink}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-[#e2e0e6] bg-white px-3 text-[12px] font-semibold text-[#18171d] transition hover:bg-[#f3f2f0]"
                >
                  {copied ? (
                    <>
                      <CheckIcon
                        size={13}
                        weight="bold"
                        className="text-[#2e9260]"
                      />
                      Copied
                    </>
                  ) : (
                    <>
                      <CopyIcon size={13} />
                      Copy Link
                    </>
                  )}
                </button>
              </div>
            </div>
            <div className="rounded-2xl border border-[#e2e0e6] bg-white p-6">
              <h3 className="text-[16px] font-bold text-[#353241]">
                Quick appearance
              </h3>
              <p className="mt-1 text-[13px] text-[#5f5f69]">
                Switch your brand accent and font directly on your live page.
              </p>
              <div className="mt-4">
                <span className="text-[12px] font-medium text-[#5f5f69]">
                  Accent color
                </span>
                <div className="mt-2.5 flex items-center gap-3">
                  {(Object.keys(WEBSITE_ACCENTS) as WebsiteAccentKey[]).map(
                    (key) => {
                      const item = WEBSITE_ACCENTS[key];
                      const active = profile.websiteAccent === key;
                      const dotColor =
                        key === "charcoal" ? "#000100" : item.hex;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() =>
                            setProfile((prev) => ({
                              ...prev,
                              websiteAccent: key,
                            }))
                          }
                          className="flex flex-col items-center gap-1"
                        >
                          <span
                            className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
                              active
                                ? "border-2 border-[#18171d]"
                                : "border border-transparent hover:border-[#e2e0e6]"
                            }`}
                          >
                            <span
                              className="h-7.5 w-7.5 rounded-full"
                              style={{ backgroundColor: dotColor }}
                            />
                          </span>
                          <span className="text-[11px] text-[#6c6c77]">
                            {item.label}
                          </span>
                        </button>
                      );
                    },
                  )}
                </div>
              </div>
              <div className="mt-5">
                <span className="text-[12px] font-medium text-[#5f5f69]">
                  Typography
                </span>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {WEBSITE_FONTS.map((f) => {
                    const active = profile.websiteFont === f.key;
                    return (
                      <button
                        key={f.key}
                        type="button"
                        onClick={() =>
                          setProfile((prev) => ({
                            ...prev,
                            websiteFont: f.key,
                          }))
                        }
                        className={`flex h-10.5 items-center gap-2.5 rounded-[10px] bg-[#f1f0ec] px-3 text-left transition ${
                          active
                            ? "border-[1.5px] border-[#18171d]"
                            : "border border-[#e2e0e6] hover:border-[#c9c6c1]"
                        }`}
                      >
                        <span
                          className="text-[16px] text-[#353241]"
                          style={{ fontFamily: f.cssVar }}
                        >
                          Aa
                        </span>
                        <span className="text-[12px] font-medium text-[#353241]">
                          {f.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-[#e2e0e6] bg-white p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-[16px] font-bold text-[#353241]">
                  1:1 Bookings on your page
                </h3>
                <span className="text-[12px] font-medium text-[#5f5f69]">
                  {openDaysCount} days open
                </span>
              </div>
              <p className="mt-1 text-[13px] text-[#5f5f69]">
                Timezone: {timezone} · {upcomingCalls.length} upcoming scheduled
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-[#e2e0e6] bg-[#fafaf8] p-3">
                  <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#353241]">
                    <VideoCameraIcon size={14} />
                    Video · 30 min
                  </div>
                  <p className="mt-1.5 text-[15px] font-bold text-[#18171d]">
                    ₹1,500
                  </p>
                </div>
                <div className="rounded-xl border border-[#e2e0e6] bg-[#fafaf8] p-3">
                  <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#353241]">
                    <PhoneIcon size={14} />
                    Voice · 15 min
                  </div>
                  <p className="mt-1.5 text-[15px] font-bold text-[#18171d]">
                    ₹800
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setEnquirySubmitted(false);
                    setEnquiryOpen(true);
                  }}
                  className="flex h-10 flex-1 items-center justify-center rounded-xl text-[13px] font-semibold text-white transition hover:opacity-90"
                  style={{ backgroundColor: activeAccent.hex }}
                >
                  Preview Fan Enquiry
                </button>
                <Link
                  href="/dashboard/bookings/availability"
                  className="flex h-10 flex-1 items-center justify-center rounded-xl border border-[#e2e0e6] bg-white text-[13px] font-semibold text-[#353241] transition hover:bg-[#f3f2f0]"
                >
                  Edit Hours &amp; Pricing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      {enquiryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#18171d]/40 p-4">
          <div className="w-full max-w-115 rounded-2xl border border-[#e2e0e6] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <p
                  className="text-[12px] font-semibold"
                  style={{ color: activeAccent.hex }}
                >
                  creators.app/{handle}
                </p>
                <h3 className="mt-0.5 text-[18px] font-semibold text-[#18171d]">
                  Send Enquiry to {fullName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEnquiryOpen(false)}
                className="rounded-lg p-1 text-[#5f5f69] hover:bg-[#f3f2f0]"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>
            {enquirySubmitted ? (
              <div className="mt-4 rounded-xl border border-[#e2e0e6] bg-[#fafaf8] p-4">
                <p className="text-[14px] font-semibold text-[#2e9260]">
                  Enquiry received!
                </p>
                <p className="mt-1 text-[13px] text-[#5f5f69]">
                  Fans and brands receive an instant confirmation and appear in
                  your Bookings dashboard for approval.
                </p>
                <button
                  type="button"
                  onClick={() => setEnquiryOpen(false)}
                  className="mt-4 flex h-10 w-full items-center justify-center rounded-xl bg-[#18171d] text-[13px] font-semibold text-white"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitEnquiry} className="mt-4 space-y-3">
                <div>
                  <label className="text-[12px] font-medium text-[#5f5f69]">
                    Your name
                  </label>
                  <input
                    type="text"
                    required
                    value={enquiryName}
                    onChange={(e) => setEnquiryName(e.target.value)}
                    placeholder="e.g. Kabir Singh"
                    className="mt-1 h-11 w-full rounded-xl border border-[#e2e0e6] bg-white px-3.5 text-[14px] text-[#18171d] outline-none focus:border-[#18171d]"
                  />
                </div>
                <div>
                  <label className="text-[12px] font-medium text-[#5f5f69]">
                    Call topic or collab note
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={enquiryTopic}
                    onChange={(e) => setEnquiryTopic(e.target.value)}
                    placeholder={`What would you like to discuss with ${firstName}?`}
                    className="mt-1 w-full rounded-xl border border-[#e2e0e6] bg-white p-3 text-[14px] text-[#18171d] outline-none focus:border-[#18171d]"
                  />
                </div>
                <button
                  type="submit"
                  className="flex h-11 w-full items-center justify-center rounded-xl text-[14px] font-semibold text-white transition hover:opacity-90"
                  style={{ backgroundColor: activeAccent.hex }}
                >
                  Send Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
