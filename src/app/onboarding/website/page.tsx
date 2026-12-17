"use client";
import React from "react";
import { useRouter } from "next/navigation";
import {
  CreditCardIcon,
  ImageIcon,
  LinkSimpleIcon,
} from "@phosphor-icons/react";
import { useAppStore } from "@/store/app-store";
import {
  WEBSITE_ACCENTS,
  WEBSITE_FONTS,
  WebsiteAccentKey,
} from "@/data/mock-data";
import { StorefrontPreview } from "@/components/onboarding/StorefrontPreview";
export default function WebsiteCustomizePage() {
  const router = useRouter();
  const { profile, setProfile, markOnboardingComplete } = useAppStore();
  const handleFinish = () => {
    markOnboardingComplete(false);
    router.push("/dashboard/bookings");
  };
  return (
    <div className="min-h-screen overflow-x-hidden bg-white px-5 py-7 text-[#18171d] lg:px-8 xl:px-10">
      <div className="mx-auto max-w-336">
        <div className="text-center">
          <h1 className="text-[28px] leading-8.5 font-bold tracking-[-0.02em] text-[#353241] sm:text-[30px] sm:leading-9">
            Here&apos;s your website
          </h1>
          <p className="mt-1 text-[14px] leading-5 text-[#5f5f69] sm:text-[15px]">
            Preview and customize the look — you can always change this later.
          </p>
        </div>
        <div className="mt-7 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.56fr)_minmax(300px,1fr)] min-[1440px]:grid-cols-[800px_512px]">
          <div className="flex min-w-0 flex-col">
            <StorefrontPreview
              username={profile.username}
              accent={profile.websiteAccent}
              font={profile.websiteFont}
              displayName={`${profile.firstName} ${profile.lastName}`.trim()}
              avatarUrl={profile.avatarUrl}
            />
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleFinish}
                className="flex h-14 w-full items-center justify-center whitespace-nowrap rounded-xl bg-[#592eff] px-6 text-[15px] font-medium text-white transition hover:bg-[#3f1fd1] sm:w-auto sm:min-w-70"
              >
                Complete Building the Website
              </button>
              <button
                type="button"
                onClick={() => {
                  markOnboardingComplete(false);
                  router.push("/dashboard");
                }}
                className="flex h-14 w-full items-center justify-center whitespace-nowrap rounded-xl border border-[#e2e0e6] bg-[#fafaf8] px-6 text-[15px] text-[#353241] transition hover:bg-[#f3f2f0] sm:w-52"
              >
                Skip to Dashboard
              </button>
            </div>
          </div>
          <div className="flex min-w-0 flex-col gap-3.25">
            <div className="rounded-2xl border border-[#e2e0e6] bg-white p-7.25">
              <h2 className="text-[20px] leading-6 font-bold text-[#353241]">
                Make it yours
              </h2>
              <p className="mt-4 text-[13px] leading-4 text-[#5f5f69]">
                Pick a look for your site. You can change this anytime.
              </p>
              <div className="mt-6">
                <label className="text-[13px] font-medium text-[#5f5f69]">
                  Color
                </label>
                <div className="mt-4 flex items-center gap-4">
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
                          className="flex w-12 flex-col items-center gap-1.5"
                        >
                          <span
                            className={`flex h-12 w-12 items-center justify-center rounded-full transition ${
                              active
                                ? "border-2 border-[#17171c]"
                                : "border border-transparent hover:border-[#e2e0e6]"
                            }`}
                          >
                            <span
                              className="h-9 w-9 rounded-full"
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
              <div className="mt-6">
                <label className="text-[13px] font-medium text-[#5f5f69]">
                  Font
                </label>
                <div className="mt-4 flex flex-col gap-2.5">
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
                        className={`flex h-11.25 w-full items-center gap-3 rounded-[10px] bg-[#f1f0ec] px-4 text-left transition ${
                          active
                            ? "border-[1.5px] border-[#17171c]"
                            : "border border-[#e2e0e6] hover:border-[#c9c6c1]"
                        }`}
                      >
                        <span
                          className="text-[18px] text-[#353241]"
                          style={{ fontFamily: f.cssVar }}
                        >
                          Aa
                        </span>
                        <span className="text-[13px] text-[#353241]">
                          {f.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-6 rounded-2xl border border-[#e2e0e6] bg-white p-7.25">
              <div className="flex items-center gap-3">
                <ImageIcon size={19} className="shrink-0 text-[#5f5f69]" />
                <span className="text-[16px] leading-4.75 text-[#5f5f69]">
                  Post exclusive content for your subscribers
                </span>
              </div>
              <div className="flex items-center gap-3">
                <CreditCardIcon size={19} className="shrink-0 text-[#5f5f69]" />
                <span className="text-[16px] leading-4.75 text-[#5f5f69]">
                  Sell memberships &amp; one-off unlocks
                </span>
              </div>
              <div className="flex items-center gap-3">
                <LinkSimpleIcon size={19} className="shrink-0 text-[#5f5f69]" />
                <span className="text-[16px] leading-4.75 text-[#5f5f69]">
                  Replace every other bio link with this one
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
