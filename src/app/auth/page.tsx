"use client";
import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeftIcon,
  DeviceMobileIcon,
  EnvelopeSimpleIcon,
  EyeIcon,
  EyeSlashIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { useAppStore } from "@/store/app-store";
import { LandingView } from "@/components/LandingView";
type AuthStep =
  | "entry-email"
  | "entry-phone"
  | "existing-password"
  | "new-password"
  | "recovery-request"
  | "recovery-sent"
  | "recovery-reset"
  | "otp";
function isValidEmail(val: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
}
function isStrongPassword(val: string) {
  return (
    val.length >= 8 &&
    /[a-zA-Z]/.test(val) &&
    /[0-9]/.test(val) &&
    /[^a-zA-Z0-9]/.test(val)
  );
}
export default function AuthPage() {
  const router = useRouter();
  const {
    findAccountByEmail,
    registerAccount,
    loginWithPassword,
    loginOrRegisterByPhone,
    resetAccountPassword,
  } = useAppStore();
  const [step, setStep] = useState<AuthStep>("entry-email");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [error, setError] = useState<string | null>(null);
  const [resetNotice, setResetNotice] = useState(false);
  const [resendSeconds, setResendSeconds] = useState(30);
  const [showDemoOtpToast, setShowDemoOtpToast] = useState(false);
  const [showDemoResetToast, setShowDemoResetToast] = useState(false);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  useEffect(() => {
    if (step !== "otp") return;
    if (resendSeconds <= 0) return;
    const t = setInterval(
      () => setResendSeconds((s) => Math.max(0, s - 1)),
      1000,
    );
    return () => clearInterval(t);
  }, [step, resendSeconds]);
  const handleContinueEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    const normalized = email.trim().toLowerCase();
    setEmail(normalized);
    if (findAccountByEmail(normalized)) {
      setPassword("");
      setResetNotice(false);
      setShowPassword(false);
      setStep("existing-password");
    } else {
      setPassword("");
      setResetNotice(false);
      setShowPassword(false);
      setStep("new-password");
    }
  };
  const handleContinuePhone = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setOtp(["", "", "", "", "", ""]);
    setResendSeconds(30);
    setShowDemoOtpToast(false);
    setStep("otp");
  };
  const handleExistingPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = loginWithPassword(displayEmail, password);
    if (!res.ok || !res.account) {
      setError("Incorrect password. Try again or reset it.");
      return;
    }
    if (res.account.onboardingComplete) {
      router.push("/dashboard");
    } else {
      router.push("/onboarding/profile");
    }
  };
  const handleNewPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!isStrongPassword(password)) {
      setError(
        "Password must be 8+ characters and include a letter, a number, and a symbol.",
      );
      return;
    }
    registerAccount({ email: displayEmail, password });
    router.push("/onboarding/profile");
  };
  const handleResetPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!isStrongPassword(password)) {
      setError(
        "Password must be 8+ characters and include a letter, a number, and a symbol.",
      );
      return;
    }
    resetAccountPassword(displayEmail, password);
    setPassword("");
    setShowPassword(false);
    setShowDemoResetToast(false);
    setResetNotice(true);
    setStep("existing-password");
  };
  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const code = otp.join("");
    if (code.length < 6 || code === "000000") {
      setError("That code didn't match. Try again.");
      return;
    }
    const { account, isNew } = loginOrRegisterByPhone(displayPhone);
    if (!isNew && account.onboardingComplete) {
      router.push("/dashboard");
    } else {
      router.push("/onboarding/profile");
    }
  };
  const handleOtpChange = (idx: number, val: string) => {
    const clean = val.replace(/\D/g, "");
    if (!clean) {
      const next = [...otp];
      next[idx] = "";
      setOtp(next);
      return;
    }
    if (clean.length > 1) {
      const chars = clean.slice(0, 6).split("");
      const next = [...otp];
      chars.forEach((c, i) => {
        if (idx + i < 6) next[idx + i] = c;
      });
      setOtp(next);
      const focusIdx = Math.min(5, idx + chars.length);
      otpRefs.current[focusIdx]?.focus();
      return;
    }
    const next = [...otp];
    next[idx] = clean;
    setOtp(next);
    setError(null);
    if (idx < 5) {
      otpRefs.current[idx + 1]?.focus();
    }
  };
  const handleOtpKeyDown = (
    idx: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !otp[idx] && idx > 0) {
      otpRefs.current[idx - 1]?.focus();
    }
  };
  const handleSocialLogin = () => {
    const res = loginWithPassword("aanya@example.com", "Aanya@123");
    if (res.ok && res.account?.onboardingComplete) {
      router.push("/dashboard");
    } else {
      router.push("/onboarding/profile");
    }
  };
  const displayEmail = email.trim() || "aanya@example.com";
  const displayPhone = phone.trim()
    ? phone.trim().startsWith("+")
      ? phone.trim()
      : `+91 ${phone.trim()}`
    : "+91 98765 43210";
  const isEntryStep = step === "entry-email" || step === "entry-phone";
  return (
    <div className="relative h-screen overflow-hidden">
      <LandingView />
      <div
        onClick={(e) => {
          if (e.target === e.currentTarget) router.push("/");
        }}
        className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden p-4 ${
          isEntryStep ? "bg-white/80" : "bg-white/50"
        }`}
      >
        <div className="w-full max-w-115 overflow-hidden rounded-3xl border border-[#e2e0e6] bg-white shadow-[0_8px_30px_rgba(24,23,29,0.06)]">
          <div className="flex flex-col px-7 pt-6 pb-5 sm:px-9 sm:pt-7 sm:pb-6">
            {isEntryStep ? (
              <div className="mx-auto mb-4 flex h-13 w-13 items-center justify-center rounded-full bg-[#18171d] text-[21px] font-bold text-white shadow-xs">
                C
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  setResetNotice(false);
                  if (step === "recovery-reset") setStep("recovery-sent");
                  else if (step === "recovery-sent")
                    setStep("recovery-request");
                  else if (step === "recovery-request")
                    setStep("existing-password");
                  else if (step === "otp") setStep("entry-phone");
                  else setStep("entry-email");
                }}
                className="mb-4 inline-flex w-fit items-center gap-1.5 text-[#353241] transition hover:text-[#18171d]"
                aria-label="Back"
              >
                <ArrowLeftIcon size={16} weight="bold" />
              </button>
            )}
            {step === "entry-email" && (
              <form onSubmit={handleContinueEmail} className="w-full">
                <div className="mb-4 flex flex-col gap-0.5 text-center">
                  <h1 className="text-[18px] leading-6 font-semibold tracking-[-0.01em] text-[#353241]">
                    Welcome to Creators.app
                  </h1>
                  <p className="text-[14px] leading-5 text-[#5f5f69]">
                    Please sign in or sign up below.
                  </p>
                </div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-[14px] font-semibold text-[#353241]">
                    Email
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setError(null);
                      setStep("entry-phone");
                    }}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#5f5f69] transition hover:text-[#18171d]"
                  >
                    <DeviceMobileIcon size={15} />
                    Use Mobile Number
                  </button>
                </div>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="you@email.com"
                  className={`h-11.5 w-full rounded-xl border bg-white px-3.5 text-[15px] text-[#18171d] outline-none transition placeholder:text-[#8a8a96] ${
                    error
                      ? "border-[1.5px] border-[#db332e] focus:border-[#db332e]"
                      : "border-[#e2e0e6] focus:border-[#18171d]"
                  }`}
                />
                {error && (
                  <p className="mt-2 flex items-center gap-1.5 text-[12.5px] font-medium text-[#db332e]">
                    <WarningCircleIcon size={14} weight="fill" />
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  className={`mt-4 flex h-11 w-full items-center justify-center rounded-xl text-[14px] font-semibold transition ${
                    email.trim().length > 0
                      ? "bg-[#18171d] text-white hover:bg-[#2d2c34]"
                      : "bg-[#e5e5e8] text-[#8a8a96] hover:bg-[#d8d5cf]"
                  }`}
                >
                  Continue with Email
                </button>
              </form>
            )}
            {step === "entry-phone" && (
              <form onSubmit={handleContinuePhone} className="w-full">
                <div className="mb-4 flex flex-col gap-0.5 text-center">
                  <h1 className="text-[18px] leading-6 font-semibold tracking-[-0.01em] text-[#353241]">
                    Welcome to Creators.app
                  </h1>
                  <p className="text-[14px] leading-5 text-[#5f5f69]">
                    Please sign in or sign up below.
                  </p>
                </div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-[14px] font-semibold text-[#353241]">
                    Mobile number
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setError(null);
                      setStep("entry-email");
                    }}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#5f5f69] transition hover:text-[#5f4cc0]"
                  >
                    <EnvelopeSimpleIcon size={15} />
                    Use Email
                  </button>
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="+91 00000 00000"
                  className={`h-11.5 w-full rounded-xl border bg-white px-3.5 text-[15px] text-[#18171d] outline-none transition placeholder:text-[#8a8a96] ${
                    error
                      ? "border-[1.5px] border-[#db332e] focus:border-[#db332e]"
                      : "border-[#e2e0e6] focus:border-[#18171d]"
                  }`}
                />
                {error && (
                  <p className="mt-2 flex items-center gap-1.5 text-[12.5px] font-medium text-[#db332e]">
                    <WarningCircleIcon size={14} weight="fill" />
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  className={`mt-4 flex h-11 w-full items-center justify-center rounded-xl text-[14px] font-semibold transition ${
                    phone.trim().length > 0
                      ? "bg-[#18171d] text-white hover:bg-[#2d2c34]"
                      : "bg-[#e5e5e8] text-[#8a8a96]"
                  }`}
                >
                  Send Code
                </button>
              </form>
            )}
            {step === "existing-password" && (
              <form onSubmit={handleExistingPassword} className="w-full">
                <div className="mb-4 flex h-11.5 items-center justify-between rounded-lg bg-[#f1f0ec] px-3.5">
                  <span className="text-[14px] text-[#353241]">
                    {displayEmail}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setError(null);
                      setStep("entry-email");
                    }}
                    className="text-[14px] font-semibold text-[#18171d] hover:underline"
                  >
                    Edit
                  </button>
                </div>
                <div className="mb-4 flex flex-col gap-0.5 text-left">
                  <h1 className="text-[17px] leading-6 font-medium text-[#353241]">
                    Enter your password
                  </h1>
                  <p className="text-[14px] leading-5 text-[#5f5f69]">
                    Welcome back! Enter your password to continue.
                  </p>
                </div>
                {resetNotice && (
                  <p className="mt-2 rounded-lg bg-[#eafaf0] px-3 py-2 text-[12.5px] font-medium text-[#2e9260]">
                    Password updated! Enter your new password to log in.
                  </p>
                )}
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Enter your password"
                    autoFocus
                    className={`h-11.5 w-full rounded-xl border bg-white pr-11 pl-3.5 text-[15px] text-[#18171d] outline-none transition placeholder:text-[#8a8a96] ${
                      error
                        ? "border-[1.5px] border-[#db332e]"
                        : "border-[#e2e0e6] focus:border-[#18171d]"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute top-1/2 right-3.5 -translate-y-1/2 text-[#5f5f69] hover:text-[#18171d]"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeSlashIcon size={18} />
                    ) : (
                      <EyeIcon size={18} />
                    )}
                  </button>
                </div>
                {error && (
                  <p className="mt-2 flex items-center gap-1.5 text-[12.5px] font-medium text-[#db332e]">
                    <WarningCircleIcon size={14} weight="fill" />
                    {error}
                  </p>
                )}
                <div className="mt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setError(null);
                      setStep("recovery-request");
                    }}
                    className="text-[14px] font-semibold text-[#18171d] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <button
                  type="submit"
                  className={`mt-4 flex h-11 w-full items-center justify-center rounded-xl text-[14px] font-semibold transition ${
                    password.length > 0
                      ? "bg-[#18171d] text-white hover:bg-[#2d2c34]"
                      : "bg-[#e5e5e8] text-[#8a8a96]"
                  }`}
                >
                  Log In
                </button>
              </form>
            )}
            {step === "new-password" && (
              <form onSubmit={handleNewPassword} className="w-full">
                <div className="mb-4 flex h-11.5 items-center justify-between rounded-lg bg-[#f1f0ec] px-3.5">
                  <span className="text-[14px] text-[#353241]">
                    {displayEmail}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setError(null);
                      setStep("entry-email");
                    }}
                    className="text-[14px] font-semibold text-[#18171d] hover:underline"
                  >
                    Edit
                  </button>
                </div>
                <div className="mb-4 flex flex-col gap-0.5 text-left">
                  <h1 className="text-[17px] leading-6 font-medium text-[#353241]">
                    Create a password
                  </h1>
                  <p className="text-[14px] leading-5 text-[#5f5f69]">
                    You&apos;re creating a new Creators.app account.
                  </p>
                </div>
                {resetNotice && (
                  <p className="mt-2 rounded-lg bg-[#eafaf0] px-3 py-2 text-[12.5px] font-medium text-[#2e9260]">
                    Password updated! Enter your new password to log in.
                  </p>
                )}
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Create a password"
                    autoFocus
                    className={`h-11.5 w-full rounded-xl border bg-white pr-11 pl-3.5 text-[15px] text-[#18171d] outline-none transition placeholder:text-[#8a8a96] ${
                      error
                        ? "border-[1.5px] border-[#db332e]"
                        : "border-[#e2e0e6] focus:border-[#18171d]"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute top-1/2 right-3.5 -translate-y-1/2 text-[#5f5f69] hover:text-[#18171d]"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeSlashIcon size={18} />
                    ) : (
                      <EyeIcon size={18} />
                    )}
                  </button>
                </div>
                {error ? (
                  <p className="mt-2 flex items-center gap-1.5 text-[12.5px] font-medium text-[#db332e]">
                    <WarningCircleIcon size={14} weight="fill" />
                    {error}
                  </p>
                ) : (
                  <p className="mt-2 text-[12px] text-[#6c6c77]">
                    Use 8+ characters with a mix of letters, numbers &amp;
                    symbols.
                  </p>
                )}
                <button
                  type="submit"
                  className={`mt-4 flex h-11 w-full items-center justify-center rounded-xl text-[14px] font-semibold transition ${
                    password.length > 0
                      ? "bg-[#18171d] text-white hover:bg-[#2d2c34]"
                      : "bg-[#e5e5e8] text-[#8a8a96]"
                  }`}
                >
                  Create Account
                </button>
              </form>
            )}
            {step === "recovery-request" && (
              <div className="w-full">
                <div className="mb-4 flex h-11.5 items-center justify-between rounded-lg bg-[#f1f0ec] px-3.5">
                  <span className="text-[14px] text-[#353241]">
                    {displayEmail}
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep("entry-email")}
                    className="text-[14px] font-semibold text-[#18171d] hover:underline"
                  >
                    Edit
                  </button>
                </div>
                <div className="mb-4 flex flex-col gap-0.5 text-left">
                  <h1 className="text-[17px] leading-6 font-medium text-[#353241]">
                    Reset your password
                  </h1>
                  <p className="text-[14px] leading-5 text-[#5f5f69]">
                    We&apos;ll send a reset link to the email above.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowDemoResetToast(true);
                    setStep("recovery-sent");
                  }}
                  className="flex h-11 w-full items-center justify-center rounded-xl bg-[#18171d] text-[14px] font-semibold text-white transition hover:bg-[#2d2c34]"
                >
                  Send Reset Link
                </button>
              </div>
            )}
            {step === "recovery-sent" && (
              <div className="w-full">
                <div className="mb-4 flex h-11.5 items-center justify-between rounded-lg bg-[#f1f0ec] px-3.5">
                  <span className="text-[14px] text-[#353241]">
                    {displayEmail}
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep("entry-email")}
                    className="text-[14px] font-semibold text-[#18171d] hover:underline"
                  >
                    Edit
                  </button>
                </div>
                <div className="mb-4 flex flex-col gap-0.5 text-left">
                  <h1 className="text-[17px] leading-6 font-medium text-[#353241]">
                    Check your inbox
                  </h1>
                  <p className="text-[14px] leading-5 text-[#5f5f69]">
                    We&apos;ve sent a password reset link to {displayEmail}.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowDemoResetToast(false);
                    setStep("existing-password");
                  }}
                  className="flex h-11 w-full items-center justify-center rounded-xl bg-[#18171d] text-[14px] font-semibold text-white transition hover:bg-[#2d2c34]"
                >
                  Back to Log In
                </button>
                <div className="mt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep("recovery-request")}
                    className="text-[13px] font-normal text-[#6c6c77] hover:text-[#18171d] hover:underline"
                  >
                    Didn&apos;t get it? Resend link
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setError(null);
                      setPassword("");
                      setShowPassword(false);
                      setShowDemoResetToast(false);
                      setStep("recovery-reset");
                    }}
                    className="text-[12.5px] font-semibold text-[#592eff] hover:underline"
                  >
                    Open demo reset link
                  </button>
                </div>
              </div>
            )}
            {step === "recovery-reset" && (
              <form onSubmit={handleResetPasswordSubmit} className="w-full">
                <div className="mb-4 flex h-11.5 items-center justify-between rounded-lg bg-[#f1f0ec] px-3.5">
                  <span className="text-[14px] text-[#353241]">
                    {displayEmail}
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep("entry-email")}
                    className="text-[14px] font-semibold text-[#18171d] hover:underline"
                  >
                    Edit
                  </button>
                </div>
                <div className="mb-4 flex flex-col gap-0.5 text-left">
                  <h1 className="text-[17px] leading-6 font-medium text-[#353241]">
                    Set a new password
                  </h1>
                  <p className="text-[14px] leading-5 text-[#5f5f69]">
                    Choose a strong password for your account.
                  </p>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Enter new password"
                    autoFocus
                    className={`h-11.5 w-full rounded-xl border bg-white pr-11 pl-3.5 text-[15px] text-[#18171d] outline-none transition placeholder:text-[#8a8a96] ${
                      error
                        ? "border-[1.5px] border-[#db332e]"
                        : "border-[#e2e0e6] focus:border-[#18171d]"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute top-1/2 right-3.5 -translate-y-1/2 text-[#5f5f69] hover:text-[#18171d]"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeSlashIcon size={18} />
                    ) : (
                      <EyeIcon size={18} />
                    )}
                  </button>
                </div>
                {error ? (
                  <p className="mt-2 flex items-center gap-1.5 text-[12.5px] font-medium text-[#db332e]">
                    <WarningCircleIcon size={14} weight="fill" />
                    {error}
                  </p>
                ) : (
                  <p className="mt-2 text-[12px] text-[#6c6c77]">
                    Use 8+ characters with a mix of letters, numbers &amp;
                    symbols.
                  </p>
                )}
                <button
                  type="submit"
                  className={`mt-4 flex h-11 w-full items-center justify-center rounded-xl text-[14px] font-semibold transition ${
                    password.length > 0
                      ? "bg-[#18171d] text-white hover:bg-[#2d2c34]"
                      : "bg-[#e5e5e8] text-[#8a8a96]"
                  }`}
                >
                  Update Password
                </button>
              </form>
            )}
            {step === "otp" && (
              <form onSubmit={handleOtpSubmit} className="w-full">
                <div className="mb-4 flex flex-col gap-0.5 text-left">
                  <h1 className="text-[17px] leading-6 font-medium text-[#353241]">
                    Enter verification code
                  </h1>
                  <p className="text-[14px] leading-5 text-[#5f5f69]">
                    We sent a 6-digit code to {displayPhone}.
                  </p>
                </div>
                <div className="flex justify-between gap-2">
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        otpRefs.current[idx] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      className={`h-14 w-14 rounded-lg border text-center text-[20px] font-semibold text-[#18171d] outline-none transition ${
                        error
                          ? "border-[1.5px] border-[#db332e]"
                          : "border-[#e2e0e6] focus:border-[#17171c]"
                      }`}
                    />
                  ))}
                </div>
                {error && (
                  <p className="mt-3 flex items-center gap-1.5 text-[13px] font-medium text-[#db332e]">
                    <WarningCircleIcon size={15} weight="fill" />
                    {error}
                  </p>
                )}
                <div className="mt-4 flex items-center gap-1.5 text-[12px]">
                  <span className="text-[#5f5f69]">
                    Didn&apos;t get a code?
                  </span>
                  {resendSeconds > 0 ? (
                    <span className="font-medium text-[#353241]">
                      Resend in 00:{String(resendSeconds).padStart(2, "0")}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setResendSeconds(30);
                        setShowDemoOtpToast(true);
                      }}
                      className="font-semibold text-[#592eff] hover:text-[#3f1fd1]"
                    >
                      Resend code
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  className={`mt-6 flex h-12 w-full items-center justify-center rounded-xl text-[15px] font-semibold transition ${
                    otp.join("").length === 6
                      ? "bg-[#18171d] text-white hover:bg-[#2d2c34]"
                      : "bg-[#e5e5e8] text-[#8a8a96]"
                  }`}
                >
                  Verify
                </button>
              </form>
            )}
          </div>
          {step === "entry-email" && (
            <>
              <div className="h-px w-full bg-[#f0eeeb]" />
              <div className="flex flex-col gap-2.5 px-7 py-4.5 sm:px-9 sm:py-5">
                <button
                  type="button"
                  onClick={handleSocialLogin}
                  className="flex h-10 w-full items-center justify-center gap-2.5 rounded-xl border border-[#e2e0e6] bg-[#fafaf8] text-[14px] font-semibold text-[#353241] transition hover:bg-[#f3f2f0]"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Sign in with Google
                </button>
                <button
                  type="button"
                  onClick={handleSocialLogin}
                  className="flex h-10 w-full items-center justify-center gap-2.5 rounded-xl border border-[#e2e0e6] bg-[#fafaf8] text-[14px] font-semibold text-[#353241] transition hover:bg-[#f3f2f0]"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                  </svg>
                  Sign in with Apple
                </button>
              </div>
            </>
          )}
        </div>
        {step === "otp" && showDemoOtpToast && (
          <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-[#e2e0e6] bg-[#18171d] px-4 py-2 text-[12px] font-medium text-white shadow-lg">
            <span>
              Demo SMS OTP: <strong className="font-semibold">482916</strong>
            </span>
            <button
              type="button"
              onClick={() => setShowDemoOtpToast(false)}
              className="text-white/70 hover:text-white"
              aria-label="Dismiss"
            >
              ×
            </button>
          </div>
        )}
        {step === "recovery-sent" && showDemoResetToast && (
          <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full border border-[#e2e0e6] bg-[#18171d] px-4 py-2 text-[12px] font-medium text-white shadow-lg">
            <span>Demo mode (local): no email sent</span>
            <button
              type="button"
              onClick={() => {
                setError(null);
                setPassword("");
                setShowPassword(false);
                setShowDemoResetToast(false);
                setStep("recovery-reset");
              }}
              className="rounded-full bg-white px-2.5 py-0.5 text-[11.5px] font-semibold text-[#18171d] transition hover:bg-[#f3f2f0]"
            >
              Reset password now
            </button>
            <button
              type="button"
              onClick={() => setShowDemoResetToast(false)}
              className="text-white/70 hover:text-white"
              aria-label="Dismiss"
            >
              ×
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
