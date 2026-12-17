"use client";
import Link from "next/link";
import Image from "next/image";
import {
  CalendarCheckIcon,
  CheckCircleIcon,
  ClockIcon,
  SealCheckIcon,
  TrendUpIcon,
  VideoCameraIcon,
} from "@phosphor-icons/react";
export function LandingView() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-[#18171d]">
      <header className="h-16.25 w-full border-b border-[#f0eeeb] bg-white">
        <div className="mx-auto flex h-full max-w-360 items-center justify-between px-6">
          <div className="flex items-center gap-10">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#18171d] text-[13px] font-bold text-white">
                C
              </div>
              <span className="text-[16px] font-semibold tracking-[-0.01em] text-[#18171d]">
                Creators.app
              </span>
            </Link>
            <nav className="hidden items-center gap-7 text-[14px] font-medium text-[#5f5f69] md:flex">
              <Link href="/site" className="transition hover:text-[#18171d]">
                Creator Pages
              </Link>
              <Link
                href="/dashboard/bookings"
                className="transition hover:text-[#18171d]"
              >
                1:1 Bookings
              </Link>
              <Link
                href="/dashboard/bookings/availability"
                className="transition hover:text-[#18171d]"
              >
                Availability
              </Link>
              <Link
                href="/dashboard"
                className="transition hover:text-[#18171d]"
              >
                Dashboard
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-5">
            <Link
              href="/auth"
              className="text-[14px] font-medium text-[#18171d] transition hover:opacity-75"
            >
              Sign In
            </Link>
            <Link
              href="/auth?mode=signup"
              className="inline-flex h-9 items-center justify-center rounded-lg bg-[#18171d] px-4 text-[14px] font-medium text-white transition hover:bg-[#2d2c34]"
            >
              Join as a Creator
            </Link>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-360 px-6 pt-16 pb-20 lg:pt-20">
        <div className="mx-auto flex max-w-200 flex-col items-center text-center">
          <span className="inline-flex items-center rounded-full border border-[#e2e0e6] bg-white px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-[#5f5f69]">
            FOR CREATORS, COACHES &amp; EXPERTS
          </span>
          <h1 className="mt-5 text-[38px] leading-[1.15] font-bold tracking-tight text-[#18171d] sm:text-[48px]">
            Your creator website and paid 1:1 bookings in one place
          </h1>
          <p className="mt-5 max-w-150 text-[17px] leading-[1.45] font-normal text-[#5f5f69]">
            Launch a clean link-in-bio storefront, accept paid video and voice
            call requests from fans and brands, and control your weekly schedule
            without the back-and-forth.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/auth"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-[#18171d] px-6 text-[14px] font-semibold text-white transition hover:bg-[#2d2c34]"
            >
              Get Started
            </Link>
            <Link
              href="/dashboard/bookings"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[#e2e0e6] bg-white px-6 text-[14px] font-semibold text-[#353241] transition hover:bg-[#f3f2f0]"
            >
              Learn More
            </Link>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-260 overflow-hidden rounded-2xl border border-[#e2e0e6] bg-white shadow-[0_12px_36px_rgba(24,23,29,0.06)]">
          <div className="flex h-10.5 items-center justify-between border-b border-[#e2e0e6] bg-[#f1f0ec] px-4">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#d1d1d1]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#d1d1d1]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#d1d1d1]" />
            </div>
            <div className="rounded-full bg-white px-4 py-1 text-[12px] font-medium text-[#5f5f69]">
              creators.app/aanya
            </div>
            <span className="hidden items-center gap-1.5 text-[11px] font-semibold text-[#2e9260] sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2e9260]" />
              Accepting Bookings
            </span>
          </div>
          <div className="grid grid-cols-1 gap-5 bg-[#fafaf8] p-6 lg:grid-cols-[260px_1fr_270px]">
            <div className="flex flex-col items-center rounded-2xl border border-[#e2e0e6] bg-white p-5 text-center">
              <div className="h-18 w-18 overflow-hidden rounded-full border border-[#e2e0e6]">
                <Image
                  src="/images/creator-avatar.png"
                  alt="Aanya Kapoor"
                  width={72}
                  height={72}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-3 flex items-center gap-1.5">
                <span className="text-[15px] font-semibold text-[#18171d]">
                  Aanya Kapoor
                </span>
                <SealCheckIcon
                  size={15}
                  weight="fill"
                  className="text-[#592eff]"
                />
              </div>
              <span className="text-[12px] text-[#6c6c77]">
                creators.app/aanya
              </span>
              <p className="mt-2.5 text-[12.5px] leading-4.5 text-[#5f5f69]">
                Product designer &amp; creator mentor. Sharing portfolio
                reviews, career guidance, and 1:1 studio sessions.
              </p>
              <div className="mt-4 w-full rounded-xl bg-[#592eff] py-2 text-[12.5px] font-semibold text-white">
                Book a 1:1 Call
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="grid h-44 grid-cols-2 gap-3 overflow-hidden rounded-2xl border border-[#e2e0e6] bg-white p-3">
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src="/images/maya-post-1.jpg"
                    alt="Creator workspace"
                    width={320}
                    height={180}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src="/images/maya-post-2.jpg"
                    alt="Studio session"
                    width={320}
                    height={180}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#e2e0e6] bg-white px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e5deeb] text-[13px] font-semibold text-[#353241]">
                    P
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-[#18171d]">
                      Priya Sharma requested a Video Call
                    </p>
                    <p className="flex items-center gap-1.5 text-[12px] text-[#5f5f69]">
                      <VideoCameraIcon size={13} />
                      30 min · Thu 4:00 PM · ₹1,500
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#eafaf0] px-2.5 py-1 text-[11px] font-semibold text-[#2e9260]">
                  <CheckCircleIcon size={13} weight="fill" />
                  Confirmed
                </span>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-2xl border border-[#e2e0e6] bg-white p-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-[#353241]">
                    This Week
                  </span>
                  <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#2e9260]">
                    <TrendUpIcon size={13} weight="bold" />
                    +18%
                  </span>
                </div>
                <p className="mt-2 text-[26px] font-bold tracking-[-0.02em] text-[#18171d]">
                  ₹24,800
                </p>
                <p className="text-[12px] text-[#6c6c77]">
                  From 9 fan &amp; brand sessions
                </p>
              </div>
              <div className="mt-4 space-y-2.5 border-t border-[#f0eeeb] pt-4 text-[12px] text-[#5f5f69]">
                <div className="flex items-center gap-2">
                  <CalendarCheckIcon size={15} className="text-[#353241]" />
                  <span>Mon – Fri · 10:00 AM – 6:00 PM</span>
                </div>
                <div className="flex items-center gap-2">
                  <ClockIcon size={15} className="text-[#353241]" />
                  <span>Auto buffers &amp; calendar sync</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
