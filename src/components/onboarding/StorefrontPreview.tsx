"use client";
import React, { useState } from "react";
import {
  CaretDownIcon,
  LightningIcon,
  LockIcon,
  PaperPlaneTiltIcon,
  PlayIcon,
  PushPinIcon,
  SealCheckIcon,
} from "@phosphor-icons/react";
import {
  MAYA_HIGHLIGHTS,
  WEBSITE_ACCENTS,
  WEBSITE_FONTS,
  WebsiteAccentKey,
  WebsiteFontKey,
} from "@/data/mock-data";
import Image from "next/image";
interface StorefrontPreviewProps {
  username: string;
  accent: WebsiteAccentKey;
  font: WebsiteFontKey;
  displayName?: string;
  avatarUrl?: string;
  bio?: string;
  onEnquiryClick?: () => void;
  className?: string;
}
const WAVEFORM_HEIGHTS = [
  4, 11, 15, 14, 7, 8, 14, 15, 11, 4, 11, 15, 14, 7, 8, 14, 15, 11, 4, 11, 15,
  14, 7, 8, 14, 15, 11, 4, 12, 15, 13, 7, 8, 14,
];
export function StorefrontPreview({
  username,
  accent,
  font,
  displayName,
  avatarUrl,
  bio,
  onEnquiryClick,
  className,
}: StorefrontPreviewProps) {
  const [activeTab, setActiveTab] = useState<"All" | "Members Only" | "Public">(
    "All",
  );
  const [votedPoll, setVotedPoll] = useState<"HIIT" | "Yoga Flow" | null>(null);
  const accentConfig = WEBSITE_ACCENTS[accent];
  const fontConfig =
    WEBSITE_FONTS.find((f) => f.key === font) || WEBSITE_FONTS[0];
  const hiitPct = votedPoll === "Yoga Flow" ? 58 : 62;
  const yogaPct = 100 - hiitPct;
  const resolvedName = displayName?.trim() || "Maya Chen";
  const resolvedHandle = username.trim() || "aanya";
  const resolvedAvatar = avatarUrl?.trim() || "/images/maya-hero.jpg";
  const resolvedBio =
    bio?.trim() ||
    "Yoga teacher & wellness coach · slow living advocate. Sharing what’s helping me build a life that feels good, one mindful step at a time";
  return (
    <div
      className={`w-full max-w-200 overflow-hidden rounded-2xl border border-[#e2e0e6] bg-white shadow-[0_8px_24px_rgba(24,23,29,0.05)] ${className || ""}`}
      style={{ fontFamily: fontConfig.cssVar }}
    >
      <div className="flex h-11 items-center gap-3 border-b border-[#e2e0e6] bg-[#f1f0ec] px-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#d1d1d1]" />
          <span className="h-2 w-2 rounded-full bg-[#d1d1d1]" />
          <span className="h-2 w-2 rounded-full bg-[#d1d1d1]" />
        </div>
        <div className="flex h-6.25 items-center rounded-full bg-white px-3.5 text-[12px] text-[#6c6c77]">
          creators.app/{username || "aanya"}
        </div>
      </div>
      <div className="custom-scrollbar h-130 overflow-y-auto bg-white xl:h-145 min-[1440px]:h-179.75">
        <div className="sticky top-0 z-10 flex h-10 items-center justify-between border-b border-[#e2e0e6] bg-white/95 px-5.5 backdrop-blur-sm">
          <div className="flex h-full items-center gap-5 text-[10px] font-semibold">
            <span className="relative flex h-full items-center text-[#353241]">
              Home
              <span className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#353241]" />
            </span>
            <span className="text-[#5f5f69]">Exclusive</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="text-[10px] font-semibold text-[#353241]">
              Log In
            </span>
            <span
              className="inline-flex h-6 items-center justify-center rounded-md px-3 text-[10px] font-semibold text-white"
              style={{ backgroundColor: accentConfig.hex }}
            >
              Join
            </span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#fafaf8] text-[#353241]">
              <PaperPlaneTiltIcon size={11} />
            </span>
          </div>
        </div>
        <div className="mx-auto grid max-w-181.5 grid-cols-1 gap-3 px-3 py-4 md:grid-cols-[185px_minmax(0,1fr)_150px] xl:gap-3.5 xl:py-5 xl:grid-cols-[200px_minmax(0,1fr)_160px]">
          <div className="flex flex-col gap-3.5">
            <div className="overflow-hidden rounded-[13px] bg-[#f1f0ec] pb-3">
              <div className="relative h-50 w-full overflow-hidden">
                <Image
                  src={resolvedAvatar}
                  alt={resolvedName}
                  width={211}
                  height={200}
                  unoptimized
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-[#f1f0ec] to-transparent" />
              </div>
              <div className="-mt-7 relative z-10 flex flex-col items-center px-3 text-center">
                <div className="h-13.5 w-13.5 overflow-hidden rounded-full border-2 border-white shadow-xs">
                  <Image
                    src={resolvedAvatar}
                    alt={resolvedName}
                    width={54}
                    height={54}
                    unoptimized
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-1.5 flex items-center gap-1">
                  <span className="text-[12px] font-semibold text-[#18171d]">
                    {resolvedName}
                  </span>
                  <SealCheckIcon
                    size={12}
                    weight="fill"
                    style={{ color: accentConfig.hex }}
                  />
                </div>
                <p className="mt-1.5 text-left text-[9px] leading-3.25 text-[#5f5f69]">
                  {resolvedBio}{" "}
                  <span className="font-semibold text-[#18171d]">see more</span>
                </p>
                <div className="mt-3 grid w-full grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={onEnquiryClick}
                    className="flex h-6.75 items-center justify-center rounded-md text-[9.5px] font-semibold text-white transition hover:opacity-90"
                    style={{ backgroundColor: accentConfig.hex }}
                  >
                    Send Enquiry
                  </button>
                  <button
                    type="button"
                    className="flex h-6.75 items-center justify-center gap-1 rounded-md border border-[#e2e0e6] bg-white text-[9.5px] font-semibold text-[#353241]"
                  >
                    Connect
                    <CaretDownIcon size={9} />
                  </button>
                </div>
              </div>
            </div>
            <div className="rounded-[9px] bg-[#f1f0ec] p-2.5">
              <p className="text-[10px] font-semibold text-[#353241]">
                Highlights
              </p>
              <div className="mt-2 grid grid-cols-6 gap-1">
                {MAYA_HIGHLIGHTS.map((item) => (
                  <div key={item} className="flex flex-col items-center gap-1">
                    <div className="h-7 w-7 overflow-hidden rounded-full border border-white">
                      <Image
                        src="/images/maya-highlight.jpg"
                        alt={item}
                        width={28}
                        height={28}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span className="truncate text-[8px] text-[#5f5f69]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center gap-1.5">
              {(["All", "Members Only", "Public"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`h-5.25 rounded-full px-2.5 text-[9px] font-semibold transition ${
                    activeTab === tab
                      ? "bg-[#353241] text-white"
                      : "border border-[#e2e0e6] bg-white text-[#5f5f69]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <span className="text-[9px] font-semibold text-[#353241]">
              Recent
            </span>
            <div className="flex flex-col gap-1.5 border-b border-[#f0eeeb] pb-3">
              <div className="flex items-center gap-2 text-[8px] text-[#6c6c77]">
                <span className="inline-flex items-center gap-1 font-medium text-[#353241]">
                  <PushPinIcon size={9} weight="fill" />
                  Pinned
                </span>
                <span>1h ago</span>
              </div>
              <div className="grid h-42.5 grid-cols-[1.4fr_1fr] gap-1 overflow-hidden rounded-[9px]">
                <Image
                  src="/images/maya-post-1.jpg"
                  alt="Market haul"
                  width={300}
                  height={170}
                  className="h-full w-full object-cover"
                />
                <div className="grid grid-cols-2 grid-rows-2 gap-1">
                  <Image
                    src="/images/maya-highlight.jpg"
                    alt=""
                    width={120}
                    height={85}
                    className="h-full w-full object-cover"
                  />
                  <Image
                    src="/images/maya-post-2.jpg"
                    alt=""
                    width={120}
                    height={85}
                    className="h-full w-full object-cover"
                  />
                  <Image
                    src="/images/maya-hero.jpg"
                    alt=""
                    width={120}
                    height={85}
                    className="h-full w-full object-cover"
                  />
                  <div className="relative h-full w-full">
                    <Image
                      src="/images/maya-post-1.jpg"
                      alt=""
                      width={120}
                      height={85}
                      className="h-full w-full object-cover brightness-75"
                    />
                    <span className="absolute inset-0 flex items-center justify-center text-[10px] font-semibold text-white">
                      +3
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-[9.5px] font-medium text-[#353241]">
                Sunday market haul + what’s in my studio bag this week
              </p>
            </div>
            <div className="flex flex-col gap-1 border-b border-[#f0eeeb] pb-3">
              <span className="text-[8px] text-[#6c6c77]">2h ago</span>
              <p className="text-[9.5px] leading-[13.5px] font-medium text-[#353241]">
                Three things I wish someone told me before my first year of
                teaching yoga: your body will not look like your students’
                bodies, rest is a practice not a reward, and the...
              </p>
              <span className="text-[8px] font-semibold text-[#18171d]">
                see more
              </span>
            </div>
            <div className="flex flex-col gap-1.5 border-b border-[#f0eeeb] pb-3">
              <span className="text-[8px] text-[#6c6c77]">5h ago</span>
              <div className="grid h-41.25 grid-cols-[1.4fr_1fr] gap-1 overflow-hidden rounded-[9px]">
                <Image
                  src="/images/maya-post-2.jpg"
                  alt="Studio shoot"
                  width={300}
                  height={165}
                  className="h-full w-full object-cover"
                />
                <div className="grid grid-rows-2 gap-1">
                  <Image
                    src="/images/maya-hero.jpg"
                    alt=""
                    width={160}
                    height={82}
                    className="h-full w-full object-cover"
                  />
                  <Image
                    src="/images/maya-highlight.jpg"
                    alt=""
                    width={160}
                    height={82}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <p className="text-[9.5px] font-medium text-[#353241]">
                Studio shoot
              </p>
            </div>
            <div className="flex flex-col gap-1.5 border-b border-[#f0eeeb] pb-3">
              <span className="text-[8px] text-[#6c6c77]">18h ago</span>
              <div className="flex justify-center">
                <div className="relative h-52.5 w-31 overflow-hidden rounded-[9px] bg-[#242429]">
                  <Image
                    src="/images/maya-hero.jpg"
                    alt="Reel"
                    width={124}
                    height={210}
                    className="h-full w-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#18171d]">
                      <PlayIcon size={11} weight="fill" />
                    </span>
                  </div>
                  <span className="absolute right-1.5 bottom-1.5 rounded bg-black/70 px-1 py-0.5 text-[8px] font-semibold text-white">
                    0:48
                  </span>
                </div>
              </div>
              <p className="text-[9.5px] font-medium text-[#353241]">
                Quick tip: reset your breath before a hard set
              </p>
            </div>
            <div className="flex flex-col gap-1 border-b border-[#f0eeeb] pb-3">
              <div className="flex items-center justify-between">
                <span className="text-[8px] text-[#6c6c77]">20h ago</span>
                <span className="rounded bg-[#e6ecff] px-1.5 py-0.5 text-[7.5px] font-semibold text-[#3056d3]">
                  New Post
                </span>
              </div>
              <p className="text-[9.5px] font-medium text-[#353241]">
                “Zone 2 cardio this week — who’s in?”
              </p>
            </div>
            <div className="flex flex-col gap-1.5 border-b border-[#f0eeeb] pb-3">
              <div className="flex items-center justify-between">
                <span className="text-[8px] text-[#6c6c77]">2 days ago</span>
                <span className="rounded bg-[#fce9e9] px-1.5 py-0.5 text-[7.5px] font-semibold text-[#c93535]">
                  PPV
                </span>
              </div>
              <div className="relative flex h-38.75 w-full flex-col items-center justify-center overflow-hidden rounded-[9px] bg-[#18171d] text-white">
                <span className="absolute top-2 left-2 rounded bg-black/70 px-1.5 py-0.5 text-[7.5px] font-semibold">
                  16:9
                </span>
                <LockIcon size={14} className="mb-1.5 text-white/90" />
                <span className="rounded-md bg-white px-2.5 py-1 text-[8.5px] font-semibold text-[#18171d]">
                  Unlock · ₹99
                </span>
                <span className="absolute right-2 bottom-2 rounded bg-black/70 px-1.5 py-0.5 text-[7.5px] font-semibold">
                  0:32
                </span>
              </div>
              <p className="text-[9.5px] font-medium text-[#353241]">
                Full studio walkthrough + gear list (members bonus cut)
              </p>
            </div>
            <div className="flex flex-col gap-1.5 border-b border-[#f0eeeb] pb-3">
              <span className="text-[8px] text-[#6c6c77]">2d ago</span>
              {(
                [
                  { label: "HIIT", pct: hiitPct },
                  { label: "Yoga Flow", pct: yogaPct },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setVotedPoll(opt.label)}
                  className="relative flex h-5.5 w-full items-center justify-between overflow-hidden rounded-md bg-[#f0eeeb] px-2 text-[8.5px] font-medium text-[#353241]"
                >
                  <span
                    className="absolute inset-y-0 left-0 rounded-md opacity-25 transition-all"
                    style={{
                      width: `${opt.pct}%`,
                      backgroundColor: accentConfig.hex,
                    }}
                  />
                  <span className="relative z-10">{opt.label}</span>
                  <span className="relative z-10 font-semibold text-[#5f5f69]">
                    {opt.pct}%
                  </span>
                </button>
              ))}
              <p className="text-[9.5px] font-medium text-[#353241]">
                Which workout style should I cover next week?
              </p>
            </div>
            <div className="flex flex-col gap-1.5 border-b border-[#f0eeeb] pb-3">
              <div className="flex items-center justify-between">
                <span className="text-[8px] text-[#6c6c77]">4 days ago</span>
                <span className="rounded bg-[#fcf2e0] px-1.5 py-0.5 text-[7.5px] font-semibold text-[#9e6611]">
                  Members
                </span>
              </div>
              <div className="relative h-36.25 overflow-hidden rounded-[9px] bg-[#d0cecb]">
                <Image
                  src="/images/maya-post-2.jpg"
                  alt=""
                  width={320}
                  height={145}
                  className="h-full w-full object-cover blur-[2px] brightness-75"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#18171d]">
                    <LockIcon size={12} />
                  </span>
                </div>
              </div>
              <p className="text-[9.5px] font-medium text-[#353241]">
                Behind the scenes prepping for next month’s workshop
              </p>
            </div>
            <div className="flex flex-col gap-1.5 border-b border-[#f0eeeb] pb-3">
              <span className="text-[8px] text-[#6c6c77]">4d ago</span>
              <div className="flex h-8.25 items-center gap-2 rounded-lg bg-[#f0eeeb] px-2">
                <span className="flex h-5.25 w-5.25 shrink-0 items-center justify-center rounded-full bg-[#353241] text-white">
                  <PlayIcon size={8} weight="fill" />
                </span>
                <div className="flex flex-1 items-center gap-0.5">
                  {WAVEFORM_HEIGHTS.map((h, i) => (
                    <span
                      key={i}
                      className="w-[1.5px] rounded-full bg-[#6c6c77]"
                      style={{ height: `${h}px` }}
                    />
                  ))}
                </div>
                <span className="text-[8px] font-semibold text-[#5f5f69]">
                  1:12
                </span>
              </div>
              <p className="text-[9.5px] font-medium text-[#353241]">
                Voice note: staying consistent when motivation dips
              </p>
            </div>
            <div className="flex flex-col gap-1.5 border-b border-[#f0eeeb] pb-3">
              <span className="text-[8px] text-[#6c6c77]">6d ago</span>
              <Image
                src="/images/maya-post-1.jpg"
                alt="Morning routine flatlay"
                width={320}
                height={145}
                className="h-36.25 w-full rounded-[9px] object-cover"
              />
              <p className="text-[9.5px] font-medium text-[#353241]">
                Morning routine flatlay
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div>
              <div
                className="relative overflow-hidden rounded-[13px] p-3 text-white"
                style={{
                  background: `linear-gradient(135deg, ${accentConfig.hex}, #18171d)`,
                }}
              >
                <div className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[7px] font-bold tracking-[0.04em]">
                  <span className="h-1 w-1 rounded-full bg-white" />
                  UPCOMING EVENT
                </div>
                <h3 className="mt-2 text-[10.5px] leading-[13.5px] font-semibold">
                  Live Q&amp;A: Building a Slow Morning Routine
                </h3>
                <p className="mt-1.5 text-[8.5px] text-white/80">
                  Sun, Aug 24 · 7:00 PM
                </p>
                <button
                  type="button"
                  className="mt-2.5 inline-flex h-5 items-center justify-center rounded-[5px] bg-white px-2.5 text-[8.5px] font-semibold text-[#18171d]"
                >
                  Set Reminder
                </button>
              </div>
              <div className="mt-1.5 flex items-center justify-center gap-1">
                <span className="h-[3.5px] w-2.25 rounded-full bg-[#353241]" />
                <span className="h-[3.5px] w-[3.5px] rounded-full bg-[#e2e0e6]" />
                <span className="h-[3.5px] w-[3.5px] rounded-full bg-[#e2e0e6]" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-semibold text-[#353241]">
                  Subscriptions
                </span>
                <span className="text-[8px] font-semibold text-[#18171d]">
                  View all ›
                </span>
              </div>
              <div className="rounded-[9px] border border-[#e2e0e6] bg-[#f1f0ec] p-3">
                <p className="text-[9.5px] font-semibold text-[#353241]">
                  Community
                </p>
                <p className="mt-0.5 text-[13px] font-bold text-[#18171d]">
                  ₹199
                  <span className="text-[8.5px] font-normal text-[#5f5f69]">
                    /mo
                  </span>
                </p>
                <p className="mt-0.5 text-[8.5px] text-[#5f5f69]">
                  Community posts &amp; Lives
                </p>
                <button
                  type="button"
                  className="mt-2.5 flex h-6.5 w-full items-center justify-center rounded-md text-[9px] font-semibold text-white"
                  style={{ backgroundColor: accentConfig.hex }}
                >
                  Subscribe
                </button>
              </div>
              <div className="rounded-[9px] border border-[#e2e0e6] bg-[#f1f0ec] p-3">
                <p className="text-[9.5px] font-semibold text-[#353241]">
                  Inner Circle
                </p>
                <p className="mt-0.5 text-[13px] font-bold text-[#18171d]">
                  ₹599
                  <span className="text-[8.5px] font-normal text-[#5f5f69]">
                    /mo
                  </span>
                </p>
                <p className="mt-0.5 text-[8.5px] text-[#5f5f69]">
                  Everything + 1:1 access
                </p>
                <button
                  type="button"
                  className="mt-2.5 flex h-6.5 w-full items-center justify-center rounded-md text-[9px] font-semibold text-white"
                  style={{ backgroundColor: accentConfig.hex }}
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-[#e2e0e6] bg-white px-8 py-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[8.5px] font-semibold text-[#5f5f69]">
              <LightningIcon size={10} weight="fill" />
              Powered by Creator-O
            </span>
            <span className="text-[8.5px] font-semibold text-[#353241]">
              2.4K Subscribers
            </span>
          </div>
          <div className="my-3 h-px w-full bg-[#f0eeeb]" />
          <div className="flex items-center justify-between">
            <span className="text-[8px] text-[#6c6c77]">
              © 2026 {resolvedName} · creators.app/{resolvedHandle}
            </span>
            <span className="rounded-md border border-[#e2e0e6] bg-[#f1f0ec] px-2.5 py-1 text-[8px] font-semibold text-[#353241]">
              Create your own website
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
