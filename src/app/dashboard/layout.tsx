"use client";
import React, { useState } from "react";
import { ListIcon } from "@phosphor-icons/react";
import { useAppStore } from "@/store/app-store";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { FloatingBookingPill } from "@/components/dashboard/FloatingBookingPill";
import { GlobalCallAlertModal } from "@/components/bookings/GlobalCallAlertModal";
import { useRouter } from "next/navigation";
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { discardAvailabilityChanges, saveAvailability } = useAppStore();
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#18171d] lg:flex-row">
      <div className="flex h-14 items-center justify-between border-b border-[#f0eeeb] bg-[#f5f6f9] px-4 lg:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#18171d] text-[12px] font-bold text-white">
            C
          </div>
          <span className="text-[15px] font-semibold text-[#353241]">
            Creators.app
          </span>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e2e0e6] bg-white text-[#18171d]"
          aria-label="Open navigation"
        >
          <ListIcon size={18} />
        </button>
      </div>
      <Sidebar
        onBlockedNavigate={(href) => setPendingHref(href)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />
      <main className="min-w-0 flex-1 overflow-x-hidden px-5 pt-4 pb-4 lg:px-8 lg:pt-5">
        <div className="mx-auto max-w-275">{children}</div>
      </main>
      <FloatingBookingPill />
      <GlobalCallAlertModal />
      {pendingHref && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#18171d]/45 p-4">
          <div className="w-full max-w-110 rounded-[18px] bg-white p-6 shadow-2xl">
            <h3 className="text-[18px] font-semibold text-[#18171d]">
              Save changes to availability?
            </h3>
            <p className="mt-1.5 text-[14px] leading-5 text-[#5f5f69]">
              You changed your weekly hours. If you leave now, these changes
              won’t be saved.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  const target = pendingHref;
                  discardAvailabilityChanges();
                  setPendingHref(null);
                  router.push(target);
                }}
                className="h-10.5 flex-1 rounded-[10px] border border-[#e2e0e6] bg-white px-4 text-[14px] font-semibold text-[#18171d] hover:bg-[#fafaf8]"
              >
                Discard
              </button>
              <button
                type="button"
                onClick={async () => {
                  const target = pendingHref;
                  await saveAvailability();
                  setPendingHref(null);
                  router.push(target);
                }}
                className="h-10 flex-1 rounded-[10px] bg-[#18171d] px-4 text-[14px] font-semibold text-white hover:bg-[#2d2c34]"
              >
                Save and leave
              </button>
            </div>
            <button
              type="button"
              onClick={() => setPendingHref(null)}
              className="mt-3.5 block w-full text-center text-[13px] font-semibold text-[#353241] hover:underline"
            >
              Keep editing
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
