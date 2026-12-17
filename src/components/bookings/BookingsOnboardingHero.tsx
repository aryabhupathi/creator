"use client";
import React from "react";
import Link from "next/link";
import {
  ArrowUpRightIcon,
  CalendarIcon,
  HandshakeIcon,
} from "@phosphor-icons/react";
export function BookingsOnboardingHero() {
  return (
    <div className="flex flex-col gap-3 pb-2">
      <div>
        <h1 className="text-[24px] leading-7 font-semibold text-[#18171d]">
          Bookings
        </h1>
        <p className="mt-0.5 text-[13.5px] text-[#5f5f69]">
          Get booked for 1:1 calls by fans and brands.
        </p>
      </div>
      <div className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-3xl bg-[#18171d] px-7 py-5 text-white lg:flex-row lg:items-center lg:px-10 lg:py-5.5">
        <div className="relative z-10 flex max-w-135 flex-col gap-2.5">
          <span className="text-[11px] font-semibold tracking-[0.06em] text-[#aaa8b4]">
            BOOKINGS · 1:1 CALLS
          </span>
          <h2 className="max-w-115 text-[26px] leading-8 font-semibold tracking-[-0.02em] text-white sm:text-[30px] sm:leading-9">
            Get paid for your time, and let brands come to you
          </h2>
          <p className="max-w-125 text-[14px] leading-5 text-[#c8c7d0]">
            Fans book paid video or voice calls with you. Brands book calls to
            talk collabs. You set the hours and prices — and approve every
            request.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-0.5">
            <Link
              href="/dashboard/bookings/availability"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-white px-5 text-[13.5px] font-semibold text-[#18171d] transition hover:bg-[#f3f2f0]"
            >
              Set up bookings
              <ArrowUpRightIcon size={14} weight="bold" />
            </Link>
          </div>
          <p className="text-[12px] text-[#9695a0]">
            Takes about 3 minutes. Nothing goes live until you share your link.
          </p>
        </div>
        <div className="relative flex h-50 w-full max-w-80 shrink-0 items-center justify-center self-center">
          <div className="absolute h-84 w-84 rounded-full border-[1.5px] border-white/[0.07]" />
          <div className="absolute h-60 w-60 rounded-full border-[1.5px] border-white/9" />
          <div className="absolute h-36 w-36 rounded-full border-[1.5px] border-white/12" />
          <div className="relative z-10 w-66 rotate-3 rounded-[14px] bg-white p-3.5 text-[#18171d] shadow-xl">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <div className="flex h-7.5 w-7.5 shrink-0 items-center justify-center rounded-full bg-[#f5f6f9] text-[11px] font-semibold text-[#353241]">
                  P
                </div>
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold text-[#18171d]">
                    Priya Sharma
                  </p>
                  <p className="whitespace-nowrap text-[10.5px] text-[#5f5f69]">
                    Video · 30 min · Thu 4:00 PM
                  </p>
                </div>
              </div>
              <span className="shrink-0 text-[12.5px] font-semibold text-[#18171d]">
                ₹1,500
              </span>
            </div>
            <div className="mt-2.5 flex items-center gap-2">
              <span className="flex h-8 flex-1 items-center justify-center rounded-[10px] border border-[#e2e0e6] text-[12px] font-semibold text-[#18171d]">
                Decline
              </span>
              <span className="flex h-8 flex-1 items-center justify-center rounded-[10px] bg-[#18171d] text-[12px] font-semibold text-white">
                Accept
              </span>
            </div>
          </div>
          <div className="absolute right-1 bottom-2 z-20 flex h-6.5 items-center gap-1.5 rounded-full bg-white px-2.5 text-[11px] font-semibold text-[#18171d] shadow-lg">
            <HandshakeIcon size={12} className="text-[#18171d]" />
            Nike wants a collab call
          </div>
        </div>
      </div>
      <div className="overflow-hidden rounded-[20px] border border-[#e2e0e6] bg-white">
        <div className="flex h-9.5 items-center justify-between border-b border-[#e2e0e6] px-6">
          <span className="text-[11px] font-semibold tracking-[0.04em] text-[#5f5f69]">
            GET STARTED · 2 STEPS + OPTIONAL
          </span>
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1">
              <span className="h-1 w-7 rounded-xs bg-[#e2e0e6]" />
              <span className="h-1 w-7 rounded-xs bg-[#e2e0e6]" />
            </div>
            <span className="text-[11.5px] font-medium text-[#5f5f69]">
              0 of 2 done
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1 divide-y divide-[#e2e0e6] md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="flex flex-col justify-between gap-2.5 px-6 py-3.5">
            <div>
              <span className="flex h-6.5 w-6.5 items-center justify-center rounded-lg bg-[#f5f6f9] text-[12px] font-semibold text-[#353241]">
                1
              </span>
              <h3 className="mt-2 text-[15.5px] font-semibold text-[#18171d]">
                Set your hours &amp; prices
              </h3>
              <p className="mt-1 text-[13px] leading-4.5 text-[#5f5f69]">
                Pick when people can book you and what each call costs — all on
                one page.
              </p>
            </div>
            <div>
              <Link
                href="/dashboard/bookings/availability"
                className="inline-flex h-8 items-center justify-center gap-1.5 rounded-[10px] bg-[#18171d] px-3.5 text-[12.5px] font-semibold text-white transition hover:bg-[#2d2c34]"
              >
                <CalendarIcon size={13} />
                Set hours &amp; prices
              </Link>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-2.5 px-6 py-3.5">
            <div>
              <span className="flex h-6.5 w-6.5 items-center justify-center rounded-lg bg-[#f5f6f9] text-[12px] font-semibold text-[#353241]">
                2
              </span>
              <div className="mt-2 flex items-center gap-2">
                <h3 className="text-[15.5px] font-semibold text-[#18171d]">
                  Let AI take brand calls
                </h3>
                <span className="rounded-full bg-[#f5f6f9] px-2.5 py-0.5 text-[11px] font-medium text-[#5f5f69]">
                  Optional
                </span>
              </div>
              <p className="mt-1 text-[13px] leading-4.5 text-[#5f5f69]">
                Your AI agent talks in your voice, finds out budget and
                timeline, and sends you a summary.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
