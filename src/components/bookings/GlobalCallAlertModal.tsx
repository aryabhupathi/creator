"use client";
import React from "react";
import { VideoCameraIcon, X } from "@phosphor-icons/react";
import { useAppStore } from "@/store/app-store";
export function GlobalCallAlertModal() {
  const {
    callTimingMode,
    globalAlertDismissed,
    setGlobalAlertDismissed,
    inCallLobby,
    setInCallLobby,
    setCallTimingMode,
  } = useAppStore();
  const showToast =
    callTimingMode !== "normal" && !globalAlertDismissed && !inCallLobby;
  return (
    <>
      {showToast && (
        <div className="fixed top-6 right-6 z-40 w-90 max-w-[calc(100vw-3rem)] rounded-2xl border border-[#e2e0e6] bg-white p-4.25 shadow-[0_12px_32px_rgba(24,23,29,0.12)]">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f5f6f9] text-[15px] font-semibold text-[#353241]">
              K
            </div>
            <div className="min-w-0 flex-1">
              {callTimingMode === "ten_min_before" ? (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.04em] text-[#5f5f69]">
                  STARTS IN 10 MIN
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.04em] text-[#be2828]">
                  <span className="h-2 w-2 rounded-full bg-[#d94848]" />
                  LIVE NOW
                </span>
              )}
              <h4 className="mt-0.5 text-[15px] leading-5 font-semibold text-[#18171d]">
                {callTimingMode === "ten_min_before"
                  ? "Your call with Kabir is coming up"
                  : "Kabir is waiting — your call has started"}
              </h4>
              <p className="mt-0.5 text-[12px] text-[#5f5f69]">
                Kabir Singh · Video · 30 min
              </p>
            </div>
            <button
              type="button"
              onClick={() => setGlobalAlertDismissed(true)}
              className="text-[#8a8a96] hover:text-[#18171d]"
              aria-label="Close"
            >
              <X size={14} weight="bold" />
            </button>
          </div>
          <div className="mt-3.5 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setGlobalAlertDismissed(true)}
              className="flex h-8.75 flex-1 items-center justify-center rounded-[10px] border border-[#e2e0e6] bg-white text-[13px] font-semibold text-[#18171d] transition hover:bg-[#fafaf8]"
            >
              {callTimingMode === "ten_min_before"
                ? "Remind me in 5 min"
                : "Dismiss"}
            </button>
            <button
              type="button"
              onClick={() => setInCallLobby(true)}
              className={`flex h-8.75 flex-1 items-center justify-center gap-1.5 rounded-[10px] text-[13px] font-semibold text-white transition ${
                callTimingMode === "ten_min_before"
                  ? "bg-[#18171d] hover:bg-[#2d2c34]"
                  : "bg-[#d94848] hover:bg-[#b91a12]"
              }`}
            >
              <VideoCameraIcon size={14} weight="fill" />
              {callTimingMode === "ten_min_before" ? "Open lobby" : "Join now"}
            </button>
          </div>
        </div>
      )}
      {inCallLobby && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#18171d]/55 p-4 backdrop-blur-[2px]">
          <div className="w-full max-w-130 rounded-[20px] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f6f9] px-2.5 py-1 text-[11px] font-semibold text-[#18171d]">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      callTimingMode === "live_now"
                        ? "bg-[#d94848]"
                        : "bg-[#1a9e58]"
                    }`}
                  />
                  {callTimingMode === "live_now"
                    ? "Call Live · Kabir Singh waiting"
                    : "Pre-call Lobby · Opens 10m before"}
                </span>
                <h3 className="mt-2 text-[20px] font-semibold text-[#18171d]">
                  1:1 Video Call with Kabir Singh
                </h3>
                <p className="text-[13px] text-[#5f5f69]">
                  Today · 4:00 – 4:30 PM IST · ₹1,500
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInCallLobby(false)}
                className="rounded-lg p-1 text-[#5f5f69] hover:bg-[#f5f4f7]"
              >
                <X size={16} />
              </button>
            </div>
            <div className="mt-4 flex h-55 flex-col items-center justify-center rounded-[14px] bg-[#18171d] text-white">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2e2d34] text-[22px] font-semibold">
                A
              </div>
              <p className="mt-3 text-[13px] text-[#c8c7d0]">
                Camera &amp; microphone ready
              </p>
            </div>
            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setInCallLobby(false)}
                className="h-10 rounded-[10px] border border-[#e2e0e6] px-4 text-[13px] font-semibold text-[#18171d]"
              >
                Leave Lobby
              </button>
              <button
                type="button"
                onClick={() => {
                  setInCallLobby(false);
                  setCallTimingMode("normal");
                }}
                className="flex h-10 items-center gap-2 rounded-[10px] bg-[#1a9e58] px-5 text-[13px] font-semibold text-white"
              >
                <VideoCameraIcon size={16} weight="fill" />
                Enter Room
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
