"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import {
  BookOpenIcon,
  CalendarIcon,
  CaretDownIcon,
  ChartBarIcon,
  ChatCircleDotsIcon,
  HandshakeIcon,
  HouseIcon,
  ImagesIcon,
  LightningIcon,
  WalletIcon,
  X,
} from "@phosphor-icons/react";
import { useAppStore } from "@/store/app-store";
interface SidebarProps {
  onBlockedNavigate?: (href: string) => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}
export function Sidebar({
  onBlockedNavigate,
  mobileOpen = false,
  onCloseMobile,
}: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    profile,
    isAvailabilityDirty,
    hasCompletedBookingsSetup,
    logoutAccount,
  } = useAppStore();
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (
      pathname.includes("/availability") &&
      isAvailabilityDirty &&
      href !== pathname &&
      onBlockedNavigate
    ) {
      e.preventDefault();
      onBlockedNavigate(href);
      return;
    }
    onCloseMobile?.();
  };
  const navGroups: {
    label: string;
    items: {
      name: string;
      href: string;
      icon: React.ElementType;
      activeMatch?: string;
      badge?: string;
    }[];
  }[] = [
    {
      label: "OVERVIEW",
      items: [
        { name: "Home", href: "/dashboard", icon: HouseIcon },
        {
          name: "Bookings",
          href: "/dashboard/bookings",
          icon: CalendarIcon,
          activeMatch: "/dashboard/bookings",
        },
        {
          name: "Messages",
          href: "/dashboard?tab=messages",
          icon: ChatCircleDotsIcon,
        },
        {
          name: "Analytics",
          href: "/dashboard?tab=analytics",
          icon: ChartBarIcon,
        },
      ],
    },
    {
      label: "MAIN",
      items: [
        {
          name: "Brands & Work",
          href: "/dashboard?tab=brands",
          icon: HandshakeIcon,
          badge: hasCompletedBookingsSetup ? "3" : undefined,
        },
        {
          name: "DM Automation",
          href: "/dashboard?tab=dm",
          icon: LightningIcon,
        },
        {
          name: "Scheduling Posts",
          href: "/dashboard?tab=schedule",
          icon: ImagesIcon,
        },
      ],
    },
    {
      label: "MORE",
      items: [
        {
          name: "Wallet & Earnings",
          href: "/dashboard?tab=wallet",
          icon: WalletIcon,
        },
        {
          name: "Learn & Earn",
          href: "/dashboard?tab=learn",
          icon: BookOpenIcon,
        },
      ],
    },
  ];
  const firstName = profile.firstName?.trim() || "";
  const lastName = profile.lastName?.trim() || "";
  const ownerName =
    `${firstName} ${lastName}`.trim() ||
    profile.email ||
    profile.phone ||
    "Aanya Kapoor";
  const ownerEmail = profile.email || profile.phone || "aanya@example.com";
  const ownerInitials = firstName
    ? `${firstName.charAt(0)}${lastName ? lastName.charAt(0) : ""}`.toUpperCase()
    : ownerEmail.charAt(0).toUpperCase();
  const siteHandle = profile.username || "aanya";
  const siteInitials = ownerInitials;
  const sidebarContent = (
    <aside className="flex h-full w-66.5 shrink-0 flex-col justify-between overflow-y-auto border-r border-[#f0eeeb] bg-[#f5f6f9] px-4.5 py-3.5 lg:sticky lg:top-0 lg:h-screen">
      <div>
        <div className="flex items-center justify-between">
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            className="flex items-center gap-2"
          >
            <div className="h-5.5 w-5.5 rounded-md bg-[#18171d]" />
            <span className="text-[15px] leading-5.5 font-semibold text-[#353241]">
              Creators.app
            </span>
          </Link>
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="rounded-lg p-1 text-[#5f5f69] hover:bg-[#e2e0e6] lg:hidden"
              aria-label="Close navigation"
            >
              <X size={16} />
            </button>
          )}
        </div>
        <div className="mt-3 flex flex-col gap-1">
          <span className="text-[11px] font-normal tracking-[0.04em] text-[#6c6c77]">
            YOUR WEBSITE
          </span>
          <button
            type="button"
            onClick={() => {
              onCloseMobile?.();
              router.push("/site");
            }}
            className="flex h-10.5 w-full items-center gap-2.5 rounded-xl border border-[#e2e0e6] bg-white px-2.5 text-left transition hover:border-[#c9c6c1]"
          >
            <div className="flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-full bg-[#2b2b2b] text-[11px] font-semibold text-white">
              {siteInitials}
            </div>
            <span className="min-w-0 flex-1 truncate text-[12.5px] font-medium text-[#353241]">
              creators.app/{siteHandle}
            </span>
            <CaretDownIcon size={13} className="shrink-0 text-[#5f5f69]" />
          </button>
        </div>
        <nav className="mt-3 flex flex-col gap-2.5">
          {navGroups.map((group) => (
            <div key={group.label} className="flex flex-col gap-0.5">
              <span className="px-2 pb-0.5 text-[11px] font-normal tracking-[0.04em] text-[#6c6c77]">
                {group.label}
              </span>
              {group.items.map((item) => {
                const Icon = item.icon;
                const isBookings = item.name === "Bookings";
                const isHome = item.name === "Home";
                const isActive = isBookings
                  ? pathname.startsWith("/dashboard/bookings")
                  : isHome
                    ? pathname === "/dashboard"
                    : false;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`flex h-7.75 items-center justify-between rounded-lg px-2 text-[13.5px] transition ${
                      isActive
                        ? "border border-[#e2e0e6] bg-white font-medium text-[#353241]"
                        : "font-normal text-[#353241] hover:bg-[#eceef3]"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon
                        size={15}
                        weight={isActive ? "fill" : "regular"}
                        className="text-[#353241]"
                      />
                      {item.name}
                    </span>
                    {item.badge && (
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#e5484d] text-[11px] font-normal text-white">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
      </div>
      <div className="relative mt-auto pt-2">
        {accountMenuOpen && (
          <div className="absolute right-0 bottom-14 left-0 z-30 rounded-xl border border-[#e2e0e6] bg-white p-1.5 shadow-lg">
            <button
              type="button"
              onClick={() => {
                setAccountMenuOpen(false);
                logoutAccount();
                onCloseMobile?.();
                router.push("/auth");
              }}
              className="flex h-9 w-full items-center rounded-lg px-3 text-left text-[13px] font-medium text-[#d94848] transition hover:bg-[#fff5f5]"
            >
              Sign out / Switch account
            </button>
          </div>
        )}
        <button
          type="button"
          onClick={() => setAccountMenuOpen((o) => !o)}
          className="flex h-12.5 w-full items-center gap-2.5 rounded-xl border border-[#e2e0e6] bg-white px-2.5 text-left transition hover:border-[#c9c6c1]"
        >
          {profile.avatarUrl ? (
            <Image
              src={profile.avatarUrl}
              alt={ownerName}
              width={28}
              height={28}
              unoptimized
              className="h-7 w-7 shrink-0 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2b2b2b] text-[11px] font-semibold text-white">
              {ownerInitials}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] leading-tight font-semibold text-[#353241]">
              {ownerName}
            </p>
            <p className="truncate text-[11px] text-[#6c6c77]">{ownerEmail}</p>
          </div>
          <CaretDownIcon size={13} className="shrink-0 text-[#5f5f69]" />
        </button>
      </div>
    </aside>
  );
  return (
    <>
      <div className="hidden lg:block">{sidebarContent}</div>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="relative z-10 h-full">{sidebarContent}</div>
          <div className="flex-1 bg-[#18171d]/40" onClick={onCloseMobile} />
        </div>
      )}
    </>
  );
}
