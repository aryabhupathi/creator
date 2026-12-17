"use client";
import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { PlusIcon, UserIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { useAppStore } from "@/store/app-store";
import { PhotoCropModal } from "@/components/onboarding/PhotoCropModal";
import { LandingView } from "@/components/LandingView";
import Image from "next/image";
const TAKEN_USERNAMES = ["taken", "maya", "karina"];
const USERNAME_SUGGESTIONS = ["aanya.kapoor", "aanya_k", "itsaanya"];
export default function ProfileCompletionPage() {
  const router = useRouter();
  const {
    profile,
    setProfile,
    activeAccountKey,
    accounts,
    simulateUploadFail,
    setSimulateUploadFail,
  } = useAppStore();
  const [firstName, setFirstName] = useState(profile.firstName || "");
  const [lastName, setLastName] = useState(profile.lastName || "");
  const [username, setUsername] = useState(profile.username || "");
  const [avatarUrl, setAvatarUrl] = useState(profile.avatarUrl || "");
  const [pendingCropSrc, setPendingCropSrc] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    setFirstName(profile.firstName || "");
    setLastName(profile.lastName || "");
    setUsername(profile.username || "");
    setAvatarUrl(profile.avatarUrl || "");
  }, [activeAccountKey, profile.firstName, profile.lastName, profile.username, profile.avatarUrl]);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("state") === "upload-failed") {
      setFirstName("Aanya");
      setLastName("Kapoor");
      setUsername("aanya");
      setSimulateUploadFail(true);
      setPendingCropSrc("/images/creator-avatar.png");
    }
  }, [setSimulateUploadFail]);
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhotoError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.name.toLowerCase().includes("fail")) {
      setSimulateUploadFail(true);
    }
    if (!["image/png", "image/jpeg", "image/jpg"].includes(file.type)) {
      setPhotoError(
        "This file is too large. Please use a PNG or JPG under 5MB.",
      );
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPhotoError(
        "This file is too large. Please use a PNG or JPG under 5MB.",
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPendingCropSrc(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPhotoError(null);
    setUsernameError(null);
    if (!avatarUrl) {
      setPhotoError("A profile photo is required");
      return;
    }
    const cleanHandle = username
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9._]/g, "");
    if (!cleanHandle) {
      setUsernameError("Please choose a username.");
      return;
    }
    const takenByOther = Object.entries(accounts).some(
      ([k, acc]) =>
        k !== activeAccountKey &&
        acc.profile.username?.toLowerCase() === cleanHandle,
    );
    if (TAKEN_USERNAMES.includes(cleanHandle) || takenByOther) {
      setUsernameError("This username is already taken.");
      return;
    }
    setProfile((prev) => ({
      ...prev,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      username: cleanHandle,
      avatarUrl,
    }));
    router.push("/onboarding/website");
  };
  const isFilled =
    firstName.trim().length > 0 &&
    lastName.trim().length > 0 &&
    username.trim().length > 0;
  return (
    <div className="relative h-screen overflow-hidden">
      <LandingView />
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-white/50 p-4">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-105 rounded-2xl border border-[#e2e0e6] bg-white p-6 shadow-[0_8px_30px_rgba(24,23,29,0.06)] sm:p-8"
        >
          <h1 className="text-center text-[24px] leading-7.5 font-bold tracking-[-0.02em] text-[#353241]">
            Complete your profile
          </h1>
          <p className="mt-1 text-center text-[14px] leading-5 text-[#5f5f69]">
            This is how fans will see you.
          </p>
          <div className="mt-4 flex flex-col items-center">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className={`group relative flex h-18 w-18 items-center justify-center rounded-full bg-[#d9d9d9] transition hover:opacity-90 ${
                photoError ? "border-2 border-[#e5484d]" : ""
              }`}
            >
              {avatarUrl ? (
                <Image
                  src={avatarUrl}
                  alt="Profile avatar"
                  width={90}
                  height={90}
                  unoptimized
                  className="h-full w-full rounded-full object-cover"
                />
              ) : (
                <span className="text-[28px] font-light text-[#808080]">
                  <UserIcon size={32} />
                </span>
              )}
              {!avatarUrl && (
                <span className="absolute right-0 bottom-0 flex h-5.5 w-5.5 items-center justify-center rounded-full bg-[#353241] text-white">
                  <PlusIcon size={12} weight="bold" />
                </span>
              )}
            </button>
            {avatarUrl ? (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-2.5 text-[13px] font-medium text-[#5f5f69] transition hover:text-[#18171d] underline"
              >
                Replace Photo
              </button>
            ) : (
              <></>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg"
              onChange={handleFileChange}
              className="hidden"
            />
            {photoError && (
              <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[12px] font-normal text-[#9c2226]">
                <WarningCircleIcon
                  size={15}
                  weight="fill"
                  className="shrink-0"
                />
                {photoError}
              </p>
            )}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[12.5px] font-medium text-[#5f5f69]">
                First Name
              </label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First name"
                className="h-11.5 w-full rounded-xl border border-[#e2e0e6] bg-white px-3.5 text-[14.5px] text-[#18171d] outline-none transition placeholder:text-[#8a8a96] focus:border-[#592eff]"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[12.5px] font-medium text-[#5f5f69]">
                Last Name
              </label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last name"
                className="h-11.5 w-full rounded-xl border border-[#e2e0e6] bg-white px-3.5 text-[14.5px] text-[#18171d] outline-none transition placeholder:text-[#8a8a96] focus:border-[#592eff]"
              />
            </div>
          </div>
          <div className="mt-3.5 flex flex-col gap-1">
            <label className="text-[12.5px] font-medium text-[#5f5f69]">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (usernameError) setUsernameError(null);
              }}
              placeholder="Choose a username"
              className={`h-11.5 w-full rounded-xl border bg-white px-3.5 text-[14.5px] text-[#18171d] outline-none transition placeholder:text-[#8a8a96] ${
                usernameError
                  ? "border-[1.5px] border-[#db332e]"
                  : "border-[#e2e0e6] focus:border-[#18171d]"
              }`}
            />
            {usernameError ? (
              <div className="mt-1 space-y-2">
                <p className="flex items-center gap-1.5 text-[12px] font-normal text-[#db332e]">
                  <WarningCircleIcon size={14} weight="fill" />
                  {usernameError}
                </p>
                <div className="flex flex-wrap items-center gap-1.5 text-[12px] text-[#73737a]">
                  <span>Try:</span>
                  {USERNAME_SUGGESTIONS.map((sug) => (
                    <button
                      key={sug}
                      type="button"
                      onClick={() => {
                        setUsername(sug);
                        setUsernameError(null);
                      }}
                      className="rounded-full bg-[#f2f2f5] px-2.5 py-1 text-[12px] font-normal text-[#17171c] transition hover:bg-[#e5e5e8]"
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-[12px] text-[#6c6c77] text-center">
                creators.app/{username.trim().toLowerCase() || "username"}
              </p>
            )}
          </div>
          <button
            type="submit"
            className={`mt-4 flex h-11 w-full items-center justify-center rounded-xl text-[14px] font-semibold transition ${
              photoError
                ? "bg-[#8a8a94] text-white"
                : isFilled && avatarUrl
                  ? "bg-[#592eff] text-white hover:bg-[#3f1fd1]"
                  : isFilled
                    ? "bg-[#18171d] text-white hover:bg-[#2d2c34]"
                    : "bg-[#e5e5e8] text-[#8a8a96]"
            }`}
          >
            Continue
          </button>
        </form>
        {pendingCropSrc && (
          <PhotoCropModal
            imageSrc={pendingCropSrc}
            simulateFail={simulateUploadFail}
            onCancel={() => {
              setSimulateUploadFail(false);
              setPendingCropSrc(null);
            }}
            onSave={(cropped) => {
              setAvatarUrl(cropped);
              setPhotoError(null);
              setSimulateUploadFail(false);
              setPendingCropSrc(null);
            }}
          />
        )}
      </div>
    </div>
  );
}
