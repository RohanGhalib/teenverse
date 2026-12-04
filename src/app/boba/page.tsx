"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import confetti from "canvas-confetti";
import Footer from "@/components/Footer";
import {
  Calendar,
  MapPin,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Menu,
  X,
  MessageSquare,
  ArrowUpRight,
  Laptop,
  Code2,
  Users,
  Loader2,
  Ticket,
  Download,
  RotateCcw,
} from "lucide-react";

const InstagramIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const BobaPearl = ({ className = "w-5 h-5" }: { className?: string }) => (
  <span
    aria-hidden="true"
    className={`inline-block rounded-full bg-[#2B1202] border-2 border-[#160800] relative shadow-md ${className}`}
  >
    <span className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full bg-[#9E6538]/90" />
  </span>
);

const SparkleStar = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M16 2C16 10.5 21.5 16 30 16C21.5 16 16 21.5 16 30C16 21.5 10.5 16 2 16C10.5 16 16 10.5 16 2Z"
      fill="#FFE4B8"
      stroke="#4A2304"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
  </svg>
);

const HtmlShield = ({ className = "w-14 h-16" }: { className?: string }) => (
  <svg viewBox="0 0 64 72" fill="none" aria-hidden="true" className={className}>
    <path
      d="M6 4H58L53.2 59.5L32 66L10.8 59.5L6 4Z"
      fill="#E44D26"
      stroke="#3B1D04"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <path d="M32 9V60.5L49 55.5L53 9H32Z" fill="#F16529" />
    <path
      d="M19 19H45L44.2 27H27.5L28.2 35H43.5L42 50L32 53L22 50L21.3 42H29.3L29.7 45.5L32 46.2L34.3 45.5L34.8 39.5H21L19 19Z"
      fill="#FFFFFF"
    />
  </svg>
);

const CssShield = ({ className = "w-14 h-16" }: { className?: string }) => (
  <svg viewBox="0 0 64 72" fill="none" aria-hidden="true" className={className}>
    <path
      d="M6 4H58L53.2 59.5L32 66L10.8 59.5L6 4Z"
      fill="#264DE4"
      stroke="#3B1D04"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <path d="M32 9V60.5L49 55.5L53 9H32Z" fill="#2965F1" />
    <path
      d="M19 19H45L43.5 35H28.5L29.2 41H42.8L41.5 50L32 53L22.5 50L21.8 42.5H29.8L30.1 45.5L32 46.2L34 45.5L34.5 39.5H21.2L20.5 31H36.5L37 26.5H19.7L19 19Z"
      fill="#FFFFFF"
    />
  </svg>
);

const BobaCupMascot = ({ className = "w-24 h-28" }: { className?: string }) => (
  <svg viewBox="0 0 120 140" fill="none" aria-hidden="true" className={className}>
    {/* Straw */}
    <path
      d="M68 6L52 112"
      stroke="#2563EB"
      strokeWidth="12"
      strokeLinecap="round"
    />
    <path
      d="M68 6L52 112"
      stroke="#3B1D04"
      strokeWidth="15"
      strokeLinecap="round"
      style={{ mixBlendMode: "multiply", opacity: 0.15 }}
    />
    {/* Dome Lid */}
    <path
      d="M22 48C22 28 38 18 60 18C82 18 98 28 98 48H22Z"
      fill="#BAE6FD"
       fillOpacity="0.88"
      stroke="#3B1D04"
      strokeWidth="4"
    />
    {/* Rim */}
    <rect
      x="16"
      y="46"
      width="88"
      height="10"
      rx="5"
      fill="#E0F2FE"
      stroke="#3B1D04"
      strokeWidth="4"
    />
    {/* Cup Body */}
    <path
      d="M24 56H96L86 126C85.4 130 82 133 78 133H42C38 133 34.6 130 34 126L24 56Z"
      fill="#E0F2FE"
      stroke="#3B1D04"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    {/* Milk Tea Liquid */}
    <path
      d="M27.5 72C40 68 50 75 62 72C74 69 83 73 92.5 71L84.5 125C84 128 81.5 130 78 130H42C38.5 130 36 128 35.5 125L27.5 72Z"
      fill="#D99B5E"
      stroke="#3B1D04"
      strokeWidth="3"
    />
    {/* Straw inside tea */}
    <path d="M62 22L50 105" stroke="#3B82F6" strokeWidth="9" strokeLinecap="round" />
    {/* Cute Kawaii Face on Cup */}
    <circle cx="46" cy="92" r="4" fill="#3B1D04" />
    <circle cx="74" cy="92" r="4" fill="#3B1D04" />
    <path
      d="M55 95C57 99 63 99 65 95"
      stroke="#3B1D04"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <ellipse cx="39" cy="97" rx="4" ry="2.5" fill="#F472B6" fillOpacity="0.65" />
    <ellipse cx="81" cy="97" rx="4" ry="2.5" fill="#F472B6" fillOpacity="0.65" />
    {/* Tapioca Pearls at Bottom */}
    <circle cx="43" cy="119" r="5.5" fill="#2B1202" />
    <circle cx="56" cy="121" r="5.5" fill="#2B1202" />
    <circle cx="69" cy="118" r="5.5" fill="#2B1202" />
    <circle cx="78" cy="122" r="4.5" fill="#2B1202" />
    <circle cx="49" cy="110" r="4.5" fill="#2B1202" />
    <circle cx="64" cy="109" r="5" fill="#2B1202" />
  </svg>
);

interface TicketData {
  registrationRef: string;
  accountId: string;
  alreadyRegistered: boolean;
  emailSent: boolean;
  attendee: {
    fullName: string;
    email: string;
    age: number;
    instituteName: string;
    venue: string;
    date: string;
  };
}

export default function BobaWorkshopPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const posterDialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const ticketRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    age: "",
    instituteName: "",
    educationLevel: "Matriculation (Class 9 / 10)",
    city: "Bahawalpur",
    laptopConfirmed: false,
    githubHandle: "",
    notes: "",
    confirmTeen: false,
    websiteUrl: "", // Honeypot
  });

  const [ageOverLimit, setAgeOverLimit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [ticket, setTicket] = useState<TicketData | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sync :user-invalid + fallback + aria-invalid + aria-describedby + single polite live region
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid =
      typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");
    const dirtyState = new WeakMap<Element, { hasInteracted: boolean; hasBlurred: boolean }>();
    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    let announceTimer: ReturnType<typeof setTimeout> | undefined;
    let announcedField: Element | null = null;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const spokenText = (node: Node) => {
      const copy = node.cloneNode(true) as HTMLElement;
      copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
      copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
        n.replaceWith(`${n.getAttribute("aria-label")}: `);
      });
      return (copy.textContent || "").replace(/\s+/g, " ").trim();
    };

    const announceError = (
      el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    ) => {
      const errorId = el.dataset.error;
      const errorEl = errorId ? document.getElementById(errorId) : null;
      const announcer = announcerRef.current;
      if (!errorEl || !announcer) return;

      const labelText = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : "";
      clearTimeout(announceTimer);
      announcer.textContent = "";
      announcedField = el;
      announceTimer = setTimeout(() => {
        if (announcerRef.current) {
          announcerRef.current.textContent = labelText + spokenText(errorEl);
        }
      }, 500);
    };

    const syncField = (target: EventTarget | null, announce = false) => {
      if (
        !(
          target instanceof HTMLInputElement ||
          target instanceof HTMLSelectElement ||
          target instanceof HTMLTextAreaElement
        )
      ) {
        return;
      }

      let isUserInvalid = false;
      if (supportsUserInvalid) {
        isUserInvalid = target.matches(":user-invalid");
      } else {
        const st = dirtyState.get(target);
        if (st && st.hasInteracted && st.hasBlurred) {
          isUserInvalid = !target.validity.valid;
          target.classList.toggle("user-invalid-fallback", isUserInvalid);
          target.classList.toggle("user-valid-fallback", !isUserInvalid);
        }
      }

      if (isUserInvalid) {
        if (announce && !announced.has(target)) {
          announceError(target);
          announced.add(target);
        }
        target.setAttribute("aria-invalid", "true");
        linkError(target, true);
        flagged.add(target);
      } else if (flagged.has(target) || target.getAttribute("aria-invalid") !== "true") {
        target.setAttribute("aria-invalid", "false");
        linkError(target, false);
        flagged.delete(target);
        announced.delete(target);
        if (announcedField === target && announcerRef.current) {
          clearTimeout(announceTimer);
          announcerRef.current.textContent = "";
        }
      }
    };

    // Initialize all fields to aria-invalid="false"
    form
      .querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
        "input, select, textarea"
      )
      .forEach((el) => {
        el.setAttribute("aria-invalid", "false");
      });

    const onBlur = (e: Event) => {
      const t = e.target as Element;
      const st = dirtyState.get(t) || { hasInteracted: false, hasBlurred: false };
      st.hasBlurred = true;
      dirtyState.set(t, st);
      syncField(e.target, true);
    };

    const onInput = (e: Event) => {
      const t = e.target as Element;
      const st = dirtyState.get(t) || { hasInteracted: false, hasBlurred: false };
      st.hasInteracted = true;
      dirtyState.set(t, st);
      // Clear custom validity on edit so native pattern/required re-evaluates cleanly
      if (
        e.target instanceof HTMLInputElement &&
        e.target.name !== "age"
      ) {
        e.target.setCustomValidity("");
      }
      syncField(e.target, false);
    };

    const onChange = (e: Event) => {
      const t = e.target as Element;
      const st = dirtyState.get(t) || { hasInteracted: true, hasBlurred: true };
      st.hasInteracted = true;
      dirtyState.set(t, st);
      syncField(e.target, true);
    };

    const onInvalid = (e: Event) => {
      const t = e.target as Element;
      dirtyState.set(t, { hasInteracted: true, hasBlurred: true });
      announced.add(t);
      syncField(e.target, false);
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onChange, true);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onChange, true);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, [ticket]);

  const handleAgeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^\d]/g, "").slice(0, 2);
    setFormData((prev) => ({ ...prev, age: raw }));

    const num = Number(raw);
    if (!raw) {
      setAgeOverLimit(false);
      e.target.setCustomValidity("");
    } else if (num > 18) {
      setAgeOverLimit(true);
      e.target.setCustomValidity(
        "Boba Drops is strictly for teenagers aged 18 or below."
      );
    } else if (num < 8) {
      setAgeOverLimit(false);
      e.target.setCustomValidity("Please enter an age between 8 and 18.");
    } else {
      setAgeOverLimit(false);
      e.target.setCustomValidity("");
    }
  };

  const launchBobaConfetti = () => {
    confetti({
      particleCount: 140,
      spread: 85,
      origin: { y: 0.55 },
      colors: ["#FDDEAF", "#3B1D04", "#CCFF00", "#EC3750", "#264DE4", "#E44D26"],
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    const numericAge = Number(formData.age);
    if (numericAge > 18) {
      setAgeOverLimit(true);
      document.getElementById("boba-age")?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/boba", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          age: numericAge,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.ageRestriction) {
          setAgeOverLimit(true);
        }
        setSubmitError(data.error || "Could not complete registration. Please try again.");
        return;
      }

      setTicket(data);
      launchBobaConfetti();
      setTimeout(() => {
        ticketRef.current?.focus();
      }, 100);
    } catch {
      setSubmitError("Network error while submitting. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen boba-craft-grid text-[#FFF8EE] flex flex-col selection:bg-[#CCFF00] selection:text-[#042113]">
      {/* Polite single ARIA live region for post-interaction validation errors */}
      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

      {/* Top Teenverse × Boba Drops Announcement Ribbon */}
      <div className="bg-[#CCFF00] text-[#042113] py-2 px-3 text-xs sm:text-sm font-extrabold text-center border-b-2 border-[#042113] flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 tracking-wide z-50 relative">
        <span className="bg-[#EC3750] text-white text-[9px] sm:text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-full font-black border border-[#042113] shrink-0">
          🧋 FREE TEEN WORKSHOP
        </span>
        <span className="font-bold">
          Boba Drops HTML &amp; CSS Workshop • Sunday, 6/12/2026 (12:00 PM – 3:00 PM) @ Rohi eSkills Cafe
        </span>
        <a
          href="https://boba.hackclub.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:opacity-80 inline-flex items-center gap-0.5 font-black shrink-0"
        >
          boba.hackclub.com <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Official Teenverse Header with Hack Club Bahawalpur Co-Branding */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 border-b-4 border-[#042113] ${
          scrolled
            ? "bg-[#062916]/95 backdrop-blur-md py-2.5 shadow-2xl"
            : "bg-[#082D19] py-3.5 shadow-lg"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Teenverse Logo + Hack Club Bahawalpur Pennant */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 group transition-transform duration-200 hover:scale-105"
            >
              <div className="relative w-28 h-8 sm:w-36 sm:h-10 flex items-center">
                <Image
                  src="/logo.png"
                  alt="TEENVERSE Logo"
                  fill
                  className="object-contain drop-shadow-[2px_3px_0px_#042113]"
                  priority
                />
              </div>
              <span className="hidden lg:inline-block bg-[#155A38] text-[#CCFF00] text-[9px] font-mono font-bold px-2 py-0.5 rounded border border-[#CCFF00]/40 -rotate-3">
                PAKISTAN
              </span>
            </Link>

            <span className="text-[#CCFF00] font-black text-sm sm:text-base select-none" aria-hidden="true">
              ×
            </span>

            {/* Hack Club Bahawalpur Pennant Sticker */}
            <a
              href="https://boba.hackclub.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-col items-start bg-[#EC3750] hover:bg-[#d82c44] text-white px-2.5 py-1 rounded-lg border-2 border-[#042113] shadow-[2px_2px_0px_#000] transition-transform hover:scale-105 leading-none"
            >
              <span className="text-[9px] sm:text-[10px] font-black tracking-wider uppercase">
                HACK CLUB
              </span>
              <span className="text-[8px] sm:text-[9px] font-mono font-bold text-[#FFE4B8]">
                Bahawalpur
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Workshop navigation"
            className="hidden md:flex items-center gap-6 font-extrabold text-sm tracking-wide text-emerald-100"
          >
            <Link href="/" className="hover:text-[#CCFF00] transition-colors">
              Teenverse Home
            </Link>
            <a href="#about-boba" className="hover:text-[#CCFF00] transition-colors">
              How It Works
            </a>
            <a href="#poster" className="hover:text-[#CCFF00] transition-colors">
              Poster
            </a>
            <Link href="/cockpit" className="hover:text-[#CCFF00] transition-colors">
              Cockpit
            </Link>
          </nav>

          {/* Social & CTA Actions */}
          <div className="flex items-center gap-2">
            <a
              href="https://instagram.com/teenversepk"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:inline-flex bg-gradient-to-r from-[#E1306C] to-[#F77737] text-white hover:opacity-90 text-xs font-black px-3 py-2 rounded-xl items-center gap-1.5 border border-[#042113] shadow-[2px_2px_0px_#000] transition-transform hover:scale-105"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
              <span>Instagram</span>
            </a>

            <a
              href="https://discord.gg/V4bfGJJj7e"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex bg-[#5865F2] text-white hover:bg-[#4752C4] text-xs font-black px-3 py-2 rounded-xl items-center gap-1.5 border border-[#042113] shadow-[2px_2px_0px_#000] transition-transform hover:scale-105"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-white" />
              <span>Discord</span>
            </a>

            <a
              href="#register"
              className="bg-[#FDDEAF] hover:bg-[#FFE8C8] text-[#3B1D04] text-xs sm:text-sm px-3.5 py-2 sm:px-4 sm:py-2 rounded-xl border-2 border-[#042113] shadow-[3px_3px_0px_#042113] font-black uppercase tracking-wider transition-transform hover:-translate-y-0.5"
            >
              Register Free 🧋
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-[#0D482B] text-[#CCFF00] border border-[#166B42] cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-controls="boba-mobile-menu"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div
            id="boba-mobile-menu"
            className="md:hidden bg-[#062916] border-t-2 border-[#166B42] px-6 py-5 space-y-3 text-center font-extrabold text-sm mt-2.5"
          >
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-emerald-100 hover:text-[#CCFF00] py-1.5"
            >
              ← Back to Teenverse Home
            </Link>
            <a
              href="#about-boba"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-emerald-100 hover:text-[#CCFF00] py-1.5"
            >
              How Boba Drops Works
            </a>
            <a
              href="#poster"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-emerald-100 hover:text-[#CCFF00] py-1.5"
            >
              View Official Poster
            </a>
            <a
              href="#register"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full bg-[#FDDEAF] text-[#3B1D04] py-3 rounded-xl font-black uppercase tracking-wider border-2 border-[#042113]"
            >
              🧋 Jump to Registration Form
            </a>
          </div>
        )}
      </header>

      {/* ==================== HERO BANNER (POSTER AESTHETIC) ==================== */}
      <section className="relative overflow-hidden pt-8 pb-6 sm:pt-12 sm:pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center relative">
          {/* Top Co-Host Pill */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 bg-[#3B1D04] text-[#FFE4B8] border-2 border-[#FFE4B8]/60 px-4 py-1.5 rounded-full text-xs font-mono font-bold shadow-[3px_3px_0px_#241002] mb-5">
            <span>🧋 HACK CLUB BAHAWALPUR × TEENVERSE</span>
            <span className="text-[#CCFF00]">•</span>
            <span>IN-PERSON HANDS-ON WORKSHOP</span>
          </div>

          {/* Center Boba Mascot + HTML5 / CSS3 Shields + Puffy "boba drops" Title */}
          <div className="relative flex flex-col items-center justify-center">
            <div className="mb-[-14px] sm:mb-[-18px] z-10 drop-shadow-[0_6px_0_rgba(59,29,4,0.35)]">
              <BobaCupMascot className="w-24 h-28 sm:w-28 sm:h-32" />
            </div>

            <div className="relative inline-flex items-center justify-center gap-2 sm:gap-5 px-2">
              {/* Left HTML5 Shield & Sparkles */}
              <div className="hidden xs:flex sm:flex flex-col items-center gap-1 -rotate-12 shrink-0">
                <HtmlShield className="w-12 h-14 sm:w-16 sm:h-20 drop-shadow-[4px_4px_0px_#3B1D04]" />
                <SparkleStar className="w-6 h-6 sm:w-8 sm:h-8 -mr-4" />
              </div>

              {/* Puffy Bubble Lettering */}
              <div className="relative py-1">
                <h1 className="boba-bubble-title text-6xl sm:text-8xl md:text-[6.5rem] font-bold lowercase leading-[0.88] tracking-tight select-none">
                  <span className="block relative">
                    boba
                    <BobaPearl className="w-4 h-4 sm:w-6 sm:h-6 absolute -left-4 bottom-2" />
                    <BobaPearl className="w-4 h-4 sm:w-5 sm:h-5 absolute left-[45%] -bottom-1" />
                    <BobaPearl className="w-4 h-4 sm:w-6 sm:h-6 absolute -right-4 top-5" />
                  </span>
                  <span className="block relative mt-1">
                    drops
                    <BobaPearl className="w-4 h-4 sm:w-6 sm:h-6 absolute right-[18%] -bottom-2" />
                  </span>
                </h1>
              </div>

              {/* Right CSS3 Shield & Sparkles */}
              <div className="hidden xs:flex sm:flex flex-col items-center gap-1 rotate-12 shrink-0">
                <CssShield className="w-12 h-14 sm:w-16 sm:h-20 drop-shadow-[4px_4px_0px_#3B1D04]" />
                <SparkleStar className="w-6 h-6 sm:w-8 sm:h-8 -ml-4" />
              </div>
            </div>
          </div>

          {/* Cream Ribbon Subtitle from Poster */}
          <div className="mt-6 inline-block boba-tan-pill px-5 sm:px-8 py-2.5 sm:py-3 rounded-2xl rotate-[-0.5deg]">
            <p className="font-boba text-base sm:text-xl md:text-2xl font-bold text-[#4A2304]">
              A Website building workshop using HTML &amp; CSS :)
            </p>
          </div>

          {/* Quick Fact Sticker Cards matching bottom of Poster */}
          <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto text-left">
            <div className="boba-tan-pill rounded-2xl p-3.5 sm:p-4 flex items-start gap-3">
              <div className="p-2 rounded-xl bg-[#3B1D04] text-[#FFE4B8] shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-mono font-extrabold uppercase text-[#6E3C07] block">
                  Date &amp; Time
                </span>
                <span className="font-boba font-bold text-sm sm:text-base text-[#3B1D04] block leading-tight">
                  Sun, 6/12/2026
                </span>
                <span className="text-xs font-black text-[#B76211]">12:00 PM – 3:00 PM</span>
              </div>
            </div>

            <div className="boba-tan-pill rounded-2xl p-3.5 sm:p-4 flex items-start gap-3">
              <div className="p-2 rounded-xl bg-[#3B1D04] text-[#FFE4B8] shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-mono font-extrabold uppercase text-[#6E3C07] block">
                  Venue
                </span>
                <span className="font-boba font-bold text-sm sm:text-base text-[#3B1D04] block leading-tight">
                  Rohi eSkills Cafe
                </span>
                <span className="text-xs font-bold text-[#5A2D06]">Bahawalpur</span>
              </div>
            </div>

            <div className="boba-tan-pill rounded-2xl p-3.5 sm:p-4 flex items-start gap-3">
              <div className="p-2 rounded-xl bg-[#3B1D04] text-[#FFE4B8] shrink-0 font-boba font-bold text-lg leading-none w-9 h-9 flex items-center justify-center">
                t
              </div>
              <div>
                <span className="text-[11px] font-mono font-extrabold uppercase text-[#6E3C07] block">
                  Age Limit
                </span>
                <span className="font-boba font-bold text-sm sm:text-base text-[#3B1D04] block leading-tight">
                  18 or Below
                </span>
                <span className="text-xs font-black text-[#EC3750] uppercase">
                  TEENS ONLY!
                </span>
              </div>
            </div>

            <div className="boba-tan-pill rounded-2xl p-3.5 sm:p-4 flex items-start gap-3">
              <div className="p-2 rounded-xl bg-[#3B1D04] text-[#CCFF00] shrink-0">
                <Laptop className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-mono font-extrabold uppercase text-[#6E3C07] block">
                  Perks &amp; Gear
                </span>
                <span className="font-boba font-bold text-sm sm:text-base text-[#3B1D04] block leading-tight">
                  Free + Boba 🧋
                </span>
                <span className="text-xs font-black text-[#EC3750]">Laptop Compulsory!</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== MAIN CONTENT: POSTER + REGISTRATION FORM ==================== */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-4 pb-20 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Official Poster + About Boba Drops */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            {/* Official Workshop Poster Card */}
            <section
              id="poster"
              aria-labelledby="poster-heading"
              className="boba-cream-card rounded-3xl p-4 sm:p-5 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h2
                  id="poster-heading"
                  className="font-boba text-lg sm:text-xl font-bold text-[#3B1D04] flex items-center gap-2"
                >
                  <Sparkles className="w-5 h-5 text-[#B76211]" />
                  <span>Official Workshop Poster</span>
                </h2>
                <span className="bg-[#042113] text-[#CCFF00] text-[10px] font-mono font-black px-2.5 py-1 rounded-full uppercase">
                  teenverse.org/boba
                </span>
              </div>

              <button
                type="button"
                onClick={() => posterDialogRef.current?.showModal()}
                className="block w-full rounded-2xl overflow-hidden border-3 border-[#3B1D04] shadow-[4px_4px_0px_#3B1D04] group relative cursor-pointer focus:outline-none"
                aria-label="Open Boba Drops workshop poster in full size"
              >
                <Image
                  src="/boba-poster.jpg"
                  alt="Boba Drops — A Website building workshop using HTML & CSS by Hack Club Bahawalpur and Teenverse. Free Entry + Refreshments. Sunday 6/12/2026 at Rohi eSkills Cafe. Age 18 or Below, Teens Only."
                  width={768}
                  height={1024}
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  priority
                />
                <span className="absolute bottom-3 right-3 bg-[#3B1D04]/90 text-[#FFE4B8] text-xs font-mono font-bold px-3 py-1.5 rounded-xl border border-[#FFE4B8]/40 opacity-95 group-hover:bg-[#042113] group-hover:text-[#CCFF00] transition-colors">
                  🔍 Click to Enlarge
                </span>
              </button>

              <div className="flex items-center justify-between gap-2 pt-1 text-xs font-bold text-[#5A2D06]">
                <span>Share with your school/college friends!</span>
                <a
                  href="/boba-poster.jpg"
                  download="Teenverse-HackClub-Boba-Drops-Poster.jpg"
                  className="inline-flex items-center gap-1.5 bg-[#FDDEAF] hover:bg-[#f9cf90] text-[#3B1D04] px-3 py-1.5 rounded-xl border-2 border-[#3B1D04] font-extrabold transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Save Poster</span>
                </a>
              </div>
            </section>

            {/* How Boba Drops Works Card */}
            <section
              id="about-boba"
              aria-labelledby="about-boba-heading"
              className="boba-cream-card rounded-3xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2
                  id="about-boba-heading"
                  className="font-boba text-xl font-bold text-[#3B1D04]"
                >
                  What happens at Boba Drops? 🧋
                </h2>
                <a
                  href="https://boba.hackclub.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono font-extrabold text-[#B76211] underline inline-flex items-center gap-1 hover:text-[#3B1D04]"
                >
                  <span>boba.hackclub.com</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <ul className="space-y-3 text-sm text-[#4A2304]">
                <li className="flex items-start gap-3 bg-[#FDDEAF]/70 p-3 rounded-2xl border-2 border-[#3B1D04]/25">
                  <Code2 className="w-5 h-5 text-[#E44D26] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-extrabold text-[#3B1D04]">
                      1. Learn HTML &amp; CSS from Scratch
                    </strong>
                    <span>
                      Never written a single line of code? Awesome! Our teen mentors walk you step-by-step through building your own personal site.
                    </span>
                  </div>
                </li>

                <li className="flex items-start gap-3 bg-[#FDDEAF]/70 p-3 rounded-2xl border-2 border-[#3B1D04]/25">
                  <Laptop className="w-5 h-5 text-[#264DE4] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-extrabold text-[#3B1D04]">
                      2. Publish Live on the Internet
                    </strong>
                    <span>
                      Host your website live on GitHub Pages with your own shareable link that anyone in the world can visit.
                    </span>
                  </div>
                </li>

                <li className="flex items-start gap-3 bg-[#FDDEAF]/70 p-3 rounded-2xl border-2 border-[#3B1D04]/25">
                  <Users className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-extrabold text-[#3B1D04]">
                      3. Free Entry + Refreshments &amp; Boba!
                    </strong>
                    <span>
                      Ship your site, hang out with Bahawalpur&apos;s coolest teen builders at Rohi eSkills Cafe, and enjoy free refreshments!
                    </span>
                  </div>
                </li>
              </ul>
            </section>
          </div>

          {/* RIGHT COLUMN: Registration Form / Confirmed Ticket */}
          <section
            id="register"
            aria-labelledby="register-heading"
            className="lg:col-span-7 boba-cream-card rounded-3xl p-5 sm:p-8 md:p-9 relative"
          >
            {/* Decorative Corner Boba Pearls */}
            <div className="hidden sm:flex items-center gap-1.5 absolute top-5 right-6" aria-hidden="true">
              <BobaPearl className="w-4 h-4" />
              <BobaPearl className="w-5 h-5" />
              <BobaPearl className="w-3.5 h-3.5" />
            </div>

            {!ticket ? (
              <>
                <div className="border-b-2 border-[#3B1D04]/20 pb-5 mb-6 space-y-2">
                  <div className="inline-flex items-center gap-1.5 bg-[#EC3750] text-white text-[11px] font-mono font-black px-3 py-1 rounded-full uppercase tracking-wider border-2 border-[#3B1D04]">
                    <Ticket className="w-3.5 h-3.5" />
                    <span>LIMITED SEATS • FREE REGISTRATION</span>
                  </div>
                  <h2
                    id="register-heading"
                    className="font-boba text-2xl sm:text-4xl font-bold text-[#3B1D04] leading-tight"
                  >
                    Grab Your Seat for Boba Drops!
                  </h2>
                  <p className="text-sm text-[#5A2D06] font-medium leading-relaxed">
                    Fill out the form below to reserve your spot for{" "}
                    <strong className="text-[#3B1D04]">Sunday, 6/12/2026 (12:00 PM – 3:00 PM)</strong> at{" "}
                    <strong className="text-[#3B1D04]">Rohi eSkills Cafe, Bahawalpur</strong>.{" "}
                    <span className="inline-block bg-[#FFF0F2] text-[#C91C32] font-extrabold px-2 py-0.5 rounded border border-[#EC3750]/50">
                      💻 Own laptop + charger is compulsory!
                    </span>
                  </p>
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="mb-6 p-4 rounded-2xl bg-[#FFF0F2] border-2 border-[#C91C32] text-[#7F1D1D] text-sm font-bold flex items-start gap-3"
                  >
                    <AlertCircle className="w-5 h-5 text-[#C91C32] shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <form
                  ref={formRef}
                  action="/api/boba"
                  method="POST"
                  onSubmit={handleSubmit}
                  className="boba-form space-y-6"
                >
                  {/* Honeypot anti-spam field hidden from assistive tech */}
                  <div className="visually-hidden" aria-hidden="true">
                    <label htmlFor="boba-website-hp">Leave this field empty</label>
                    <input
                      type="text"
                      id="boba-website-hp"
                      name="websiteUrl"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.websiteUrl}
                      onChange={(e) =>
                        setFormData({ ...formData, websiteUrl: e.target.value })
                      }
                    />
                  </div>

                  {/* 1. Full Name (Single name input per modern autofill guidance) */}
                  <div className="boba-field flex flex-col gap-1">
                    <label
                      htmlFor="boba-full-name"
                      className="text-sm font-extrabold text-[#3B1D04]"
                    >
                      Full Name <span aria-hidden="true" className="text-[#C91C32]">*</span>
                    </label>
                    <span id="boba-name-hint" className="text-xs text-[#6E3C07]">
                      Your full name for your workshop badge &amp; certificate.
                    </span>
                    <input
                      type="text"
                      id="boba-full-name"
                      name="fullName"
                      autoComplete="name"
                      required
                      minLength={2}
                      maxLength={100}
                      enterKeyHint="next"
                      aria-describedby="boba-name-hint"
                      data-error="boba-name-error"
                      placeholder="e.g. Ayesha Tariq"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full bg-white border-2 border-[#3B1D04] rounded-xl px-4 py-3 text-[#3B1D04] placeholder-[#9C7A5B] font-semibold transition-colors"
                    />
                    <div
                      id="boba-name-error"
                      className="boba-error-msg items-center gap-1.5 text-xs font-bold text-[#C91C32] mt-1"
                    >
                      <span role="img" aria-label="Error">❌</span>
                      <span>Please enter your full name (at least 2 characters).</span>
                    </div>
                  </div>

                  {/* 2. Email & WhatsApp/Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="boba-field flex flex-col gap-1">
                      <label
                        htmlFor="boba-email"
                        className="text-sm font-extrabold text-[#3B1D04]"
                      >
                        Email Address <span aria-hidden="true" className="text-[#C91C32]">*</span>
                      </label>
                      <span id="boba-email-hint" className="text-xs text-[#6E3C07]">
                        We&apos;ll send your entry pass here (you@example.com).
                      </span>
                      <input
                        type="email"
                        id="boba-email"
                        name="email"
                        autoComplete="email"
                        spellCheck={false}
                        required
                        enterKeyHint="next"
                        aria-describedby="boba-email-hint"
                        data-error="boba-email-error"
                        placeholder="you@gmail.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full bg-white border-2 border-[#3B1D04] rounded-xl px-4 py-3 text-[#3B1D04] placeholder-[#9C7A5B] font-semibold transition-colors"
                      />
                      <div
                        id="boba-email-error"
                        className="boba-error-msg items-center gap-1.5 text-xs font-bold text-[#C91C32] mt-1"
                      >
                        <span role="img" aria-label="Error">❌</span>
                        <span>Enter a valid email address in the format you@example.com.</span>
                      </div>
                    </div>

                    <div className="boba-field flex flex-col gap-1">
                      <label
                        htmlFor="boba-phone"
                        className="text-sm font-extrabold text-[#3B1D04]"
                      >
                        WhatsApp / Phone Number{" "}
                        <span aria-hidden="true" className="text-[#C91C32]">*</span>
                      </label>
                      <span id="boba-phone-hint" className="text-xs text-[#6E3C07]">
                        For venue map pin &amp; Sunday reminder.
                      </span>
                      <input
                        type="tel"
                        id="boba-phone"
                        name="phone"
                        autoComplete="tel"
                        inputMode="tel"
                        required
                        minLength={10}
                        maxLength={20}
                        enterKeyHint="next"
                        aria-describedby="boba-phone-hint"
                        data-error="boba-phone-error"
                        placeholder="0300 1234567"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full bg-white border-2 border-[#3B1D04] rounded-xl px-4 py-3 text-[#3B1D04] placeholder-[#9C7A5B] font-semibold transition-colors"
                      />
                      <div
                        id="boba-phone-error"
                        className="boba-error-msg items-center gap-1.5 text-xs font-bold text-[#C91C32] mt-1"
                      >
                        <span role="img" aria-label="Error">❌</span>
                        <span>Enter an active WhatsApp or mobile number (e.g. 0300 1234567).</span>
                      </div>
                    </div>
                  </div>

                  {/* 3. Age & City */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="boba-field flex flex-col gap-1">
                      <label
                        htmlFor="boba-age"
                        className="text-sm font-extrabold text-[#3B1D04]"
                      >
                        Your Age <span aria-hidden="true" className="text-[#C91C32]">*</span>
                      </label>
                      <span id="boba-age-hint" className="text-xs text-[#6E3C07]">
                        Must be <strong>18 or below</strong> (Teens Only!).
                      </span>
                      <input
                        type="text"
                        id="boba-age"
                        name="age"
                        inputMode="numeric"
                        pattern="^(1[0-8]|[89])$"
                        required
                        enterKeyHint="next"
                        aria-describedby="boba-age-hint"
                        data-error="boba-age-error"
                        placeholder="e.g. 16"
                        value={formData.age}
                        onChange={handleAgeChange}
                        className="w-full bg-white border-2 border-[#3B1D04] rounded-xl px-4 py-3 text-[#3B1D04] placeholder-[#9C7A5B] font-semibold transition-colors"
                      />
                      <div
                        id="boba-age-error"
                        className="boba-error-msg items-center gap-1.5 text-xs font-bold text-[#C91C32] mt-1"
                      >
                        <span role="img" aria-label="Error">❌</span>
                        <span>Enter a teen age of 18 or below (between 8 and 18).</span>
                      </div>
                    </div>

                    <div className="boba-field flex flex-col gap-1">
                      <label
                        htmlFor="boba-city"
                        className="text-sm font-extrabold text-[#3B1D04]"
                      >
                        City / Area <span aria-hidden="true" className="text-[#C91C32]">*</span>
                      </label>
                      <span id="boba-city-hint" className="text-xs text-[#6E3C07]">
                        In-person at Rohi eSkills Cafe, Bahawalpur.
                      </span>
                      <input
                        type="text"
                        id="boba-city"
                        name="city"
                        autoComplete="address-level2"
                        required
                        enterKeyHint="next"
                        aria-describedby="boba-city-hint"
                        data-error="boba-city-error"
                        placeholder="Bahawalpur"
                        value={formData.city}
                        onChange={(e) =>
                          setFormData({ ...formData, city: e.target.value })
                        }
                        className="w-full bg-white border-2 border-[#3B1D04] rounded-xl px-4 py-3 text-[#3B1D04] placeholder-[#9C7A5B] font-semibold transition-colors"
                      />
                      <div
                        id="boba-city-error"
                        className="boba-error-msg items-center gap-1.5 text-xs font-bold text-[#C91C32] mt-1"
                      >
                        <span role="img" aria-label="Error">❌</span>
                        <span>Please enter your city or neighborhood.</span>
                      </div>
                    </div>
                  </div>

                  {/* Age > 18 Teens Only Callout */}
                  {ageOverLimit && (
                    <div
                      role="alert"
                      className="bg-[#FFF0F2] border-2 border-[#EC3750] rounded-2xl p-4 space-y-1.5 text-[#7F1D1D]"
                    >
                      <div className="flex items-center gap-2 font-black text-xs uppercase tracking-wider text-[#EC3750]">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>Teens Only Workshop (Age 18 or Below)</span>
                      </div>
                      <p className="text-xs leading-relaxed font-medium">
                        Hack Club&apos;s <strong>Boba Drops</strong> program is funded exclusively for teenagers aged{" "}
                        <strong>18 or below</strong>. If you&apos;re an adult educator, mentor, or supporter who wants to help Teenverse host more workshops in Bahawalpur, reach out to us on Instagram{" "}
                        <a
                          href="https://instagram.com/teenversepk"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline font-extrabold"
                        >
                          @teenversepk
                        </a>
                        !
                      </p>
                    </div>
                  )}

                  {/* 4. School / College & Class / Grade */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="boba-field flex flex-col gap-1">
                      <label
                        htmlFor="boba-institute"
                        className="text-sm font-extrabold text-[#3B1D04]"
                      >
                        School / College Name{" "}
                        <span aria-hidden="true" className="text-[#C91C32]">*</span>
                      </label>
                      <span id="boba-institute-hint" className="text-xs text-[#6E3C07]">
                        e.g. Sadiq Public, APS, Punjab College, etc.
                      </span>
                      <input
                        type="text"
                        id="boba-institute"
                        name="instituteName"
                        autoComplete="organization"
                        required
                        enterKeyHint="next"
                        aria-describedby="boba-institute-hint"
                        data-error="boba-institute-error"
                        placeholder="Your School or College"
                        value={formData.instituteName}
                        onChange={(e) =>
                          setFormData({ ...formData, instituteName: e.target.value })
                        }
                        className="w-full bg-white border-2 border-[#3B1D04] rounded-xl px-4 py-3 text-[#3B1D04] placeholder-[#9C7A5B] font-semibold transition-colors"
                      />
                      <div
                        id="boba-institute-error"
                        className="boba-error-msg items-center gap-1.5 text-xs font-bold text-[#C91C32] mt-1"
                      >
                        <span role="img" aria-label="Error">❌</span>
                        <span>Please enter your school, college, or homeschool name.</span>
                      </div>
                    </div>

                    <div className="boba-field flex flex-col gap-1">
                      <label
                        htmlFor="boba-grade"
                        className="text-sm font-extrabold text-[#3B1D04]"
                      >
                        Class / Grade Level{" "}
                        <span aria-hidden="true" className="text-[#C91C32]">*</span>
                      </label>
                      <span id="boba-grade-hint" className="text-xs text-[#6E3C07]">
                        Select your current academic stage.
                      </span>
                      <select
                        id="boba-grade"
                        name="educationLevel"
                        required
                        aria-describedby="boba-grade-hint"
                        value={formData.educationLevel}
                        onChange={(e) =>
                          setFormData({ ...formData, educationLevel: e.target.value })
                        }
                        className="w-full bg-white border-2 border-[#3B1D04] rounded-xl px-4 py-3 text-[#3B1D04] font-semibold cursor-pointer"
                      >
                        <option value="Middle School (Class 6 - 8)">
                          Middle School (Class 6 – 8)
                        </option>
                        <option value="Matriculation (Class 9 / 10)">
                          Matriculation (Class 9 / 10)
                        </option>
                        <option value="O Levels / IGCSE">O Levels / IGCSE</option>
                        <option value="Intermediate (FSc / ICS / FA 11-12)">
                          Intermediate (FSc / ICS / FA 11–12)
                        </option>
                        <option value="A Levels (AS / A2)">A Levels (AS / A2)</option>
                        <option value="Gap Year / Homeschooled / Other">
                          Gap Year / Homeschooled / Other
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* 5. Compulsory Laptop Notice & Confirmation */}
                  <div className="boba-field bg-[#FFF0F2] border-2 border-[#EC3750] rounded-2xl p-4 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-black uppercase tracking-wider text-[#C91C32]">
                      <Laptop className="w-4 h-4 shrink-0" />
                      <span>Important: Laptop + Charger is Compulsory!</span>
                    </div>
                    <p className="text-xs text-[#7F1D1D] leading-relaxed font-medium">
                      There are <strong>no computers in Rohi eSkills Cafe</strong>. Every attendee must bring their own laptop and charger for the <strong>12:00 PM – 3:00 PM</strong> hands-on workshop (no coding experience needed — we teach everything from scratch!).
                    </p>
                    <div className="flex items-start gap-3 bg-white p-3 rounded-xl border border-[#EC3750]/40">
                      <input
                        type="checkbox"
                        id="boba-laptop-confirmed"
                        name="laptopConfirmed"
                        required
                        data-error="boba-laptop-error"
                        checked={formData.laptopConfirmed}
                        onChange={(e) =>
                          setFormData({ ...formData, laptopConfirmed: e.target.checked })
                        }
                        className="w-5 h-5 mt-0.5 accent-[#042113] shrink-0 cursor-pointer"
                      />
                      <label
                        htmlFor="boba-laptop-confirmed"
                        className="text-xs sm:text-sm font-extrabold text-[#3B1D04] leading-snug cursor-pointer"
                      >
                        💻 Yes, I will bring my own charged laptop + charger on Sunday!{" "}
                        <span aria-hidden="true" className="text-[#C91C32]">*</span>
                      </label>
                    </div>
                    <div
                      id="boba-laptop-error"
                      className="boba-error-msg items-center gap-1.5 text-xs font-bold text-[#C91C32]"
                    >
                      <span role="img" aria-label="Error">❌</span>
                      <span>Bringing your own laptop is compulsory since there are no computers at the cafe.</span>
                    </div>
                  </div>

                  {/* 6. Optional GitHub Username & Notes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="boba-field flex flex-col gap-1">
                      <label
                        htmlFor="boba-github"
                        className="text-sm font-extrabold text-[#3B1D04]"
                      >
                        GitHub Username{" "}
                        <span className="text-xs font-normal text-[#6E3C07]">(Optional)</span>
                      </label>
                      <span id="boba-github-hint" className="text-xs text-[#6E3C07]">
                        Don&apos;t have one? We&apos;ll make one together!
                      </span>
                      <input
                        type="text"
                        id="boba-github"
                        name="githubHandle"
                        autoComplete="off"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="next"
                        aria-describedby="boba-github-hint"
                        placeholder="e.g. ayesha-codes"
                        value={formData.githubHandle}
                        onChange={(e) =>
                          setFormData({ ...formData, githubHandle: e.target.value })
                        }
                        className="w-full bg-white border-2 border-[#3B1D04] rounded-xl px-4 py-3 text-[#3B1D04] placeholder-[#9C7A5B] font-semibold"
                      />
                    </div>

                    <div className="boba-field flex flex-col gap-1">
                      <label
                        htmlFor="boba-notes"
                        className="text-sm font-extrabold text-[#3B1D04]"
                      >
                        Questions / Refreshment Notes{" "}
                        <span className="text-xs font-normal text-[#6E3C07]">(Optional)</span>
                      </label>
                      <span id="boba-notes-hint" className="text-xs text-[#6E3C07]">
                        Any allergies, friend group, or questions?
                      </span>
                      <textarea
                        id="boba-notes"
                        name="notes"
                        rows={2}
                        enterKeyHint="done"
                        aria-describedby="boba-notes-hint"
                        placeholder="Coming with 2 classmates / excited to build!"
                        value={formData.notes}
                        onChange={(e) =>
                          setFormData({ ...formData, notes: e.target.value })
                        }
                        className="w-full bg-white border-2 border-[#3B1D04] rounded-xl px-4 py-2.5 text-[#3B1D04] placeholder-[#9C7A5B] font-semibold resize-y"
                      />
                    </div>
                  </div>

                  {/* 7. Eligibility & Code of Conduct Checkbox (input followed inline by label) */}
                  <div className="boba-field bg-[#FDDEAF] border-2 border-[#3B1D04] rounded-2xl p-4">
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="boba-confirm-teen"
                        name="confirmTeen"
                        required
                        data-error="boba-confirm-error"
                        checked={formData.confirmTeen}
                        onChange={(e) =>
                          setFormData({ ...formData, confirmTeen: e.target.checked })
                        }
                        className="w-5 h-5 mt-0.5 accent-[#042113] shrink-0 cursor-pointer"
                      />
                      <label
                        htmlFor="boba-confirm-teen"
                        className="text-xs sm:text-sm font-bold text-[#3B1D04] leading-relaxed cursor-pointer"
                      >
                        I confirm that I am <strong>18 years old or younger</strong>, have parent/guardian permission to attend in person at{" "}
                        <strong>Rohi eSkills Cafe, Bahawalpur</strong> on{" "}
                        <strong>Sunday, 6/12/2026 (12:00 PM – 3:00 PM)</strong>, and will be kind &amp; respectful to fellow teen builders!{" "}
                        <span aria-hidden="true" className="text-[#C91C32]">*</span>
                      </label>
                    </div>
                    <div
                      id="boba-confirm-error"
                      className="boba-error-msg items-center gap-1.5 text-xs font-bold text-[#C91C32] mt-2"
                    >
                      <span role="img" aria-label="Error">❌</span>
                      <span>Please check this box to confirm teen eligibility and Sunday 12–3 PM attendance.</span>
                    </div>
                  </div>

                  {/* Submit Action Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full boba-submit-btn py-4 px-6 rounded-2xl font-boba text-lg sm:text-xl font-bold flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin text-[#CCFF00]" />
                        <span>Brewing Your Boba Workshop Pass...</span>
                      </>
                    ) : (
                      <>
                        <span>🧋 Reserve My Free Boba Workshop Spot</span>
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-[#6E3C07] font-mono">
                    100% Free Entry + Refreshments • Hosted by{" "}
                    <strong className="text-[#3B1D04]">Teenverse Pakistan</strong> &amp;{" "}
                    <strong className="text-[#3B1D04]">Hack Club Bahawalpur</strong>
                  </p>
                </form>
              </>
            ) : (
              /* ==================== CONFIRMED WORKSHOP PASS VIEW ==================== */
              <div
                ref={ticketRef}
                tabIndex={-1}
                role="status"
                className="space-y-6 py-2 focus:outline-none"
              >
                <div className="text-center space-y-2">
                  <div className="inline-flex items-center gap-2 bg-[#042113] text-[#CCFF00] text-xs font-mono font-black px-4 py-1.5 rounded-full border-2 border-[#3B1D04]">
                    <CheckCircle2 className="w-4 h-4 text-[#CCFF00]" />
                    <span>
                      {ticket.alreadyRegistered
                        ? "REGISTRATION UPDATED!"
                        : "SPOT RESERVED SUCCESSFULLY!"}
                    </span>
                  </div>

                  <h2 className="font-boba text-3xl sm:text-4xl font-bold text-[#3B1D04]">
                    See you at Boba Drops, {ticket.attendee.fullName.split(" ")[0]}! 🧋🎉
                  </h2>
                  <p className="text-sm text-[#5A2D06] max-w-lg mx-auto">
                    {ticket.alreadyRegistered
                      ? "You were already on the guest list — we updated your workshop preferences! Here is your official entry pass:"
                      : "Screenshot or save your workshop pass below for quick check-in at Rohi eSkills Cafe on Sunday!"}
                  </p>
                </div>

                {/* Perforated Boba Ticket Card */}
                <div className="bg-[#FDDEAF] border-3 border-[#3B1D04] rounded-3xl overflow-hidden shadow-[6px_6px_0px_#3B1D04]">
                  <div className="bg-[#042113] text-[#FFF8EE] px-5 py-4 flex flex-wrap items-center justify-between gap-3 border-b-3 border-dashed border-[#CCFF00]">
                    <div className="flex items-center gap-2.5">
                      <div className="relative w-28 h-8">
                        <Image
                          src="/logo.png"
                          alt="Teenverse"
                          fill
                          className="object-contain"
                        />
                      </div>
                      <span className="text-[#CCFF00] font-black">×</span>
                      <span className="bg-[#EC3750] text-white text-[10px] font-mono font-black px-2 py-0.5 rounded">
                        HACK CLUB BWP
                      </span>
                    </div>
                    <span className="bg-[#CCFF00] text-[#042113] text-xs font-mono font-black px-3 py-1 rounded-lg">
                      {ticket.registrationRef}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-mono text-[#3B1D04]">
                    <div>
                      <span className="text-[11px] uppercase text-[#6E3C07] font-bold block">
                        Attendee
                      </span>
                      <strong className="text-base font-sans font-extrabold">
                        {ticket.attendee.fullName} (Age {ticket.attendee.age})
                      </strong>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase text-[#6E3C07] font-bold block">
                        Ticket Reference
                      </span>
                      <strong className="text-base text-[#B76211] font-black">
                        {ticket.registrationRef}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase text-[#6E3C07] font-bold block">
                        Date &amp; Timing
                      </span>
                      <strong>Sun, 6/12/2026 • 12:00 PM – 3:00 PM</strong>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase text-[#6E3C07] font-bold block">
                        Venue
                      </span>
                      <strong>Rohi eSkills Cafe, Bahawalpur</strong>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase text-[#6E3C07] font-bold block">
                        School / College
                      </span>
                      <strong>{ticket.attendee.instituteName}</strong>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase text-[#6E3C07] font-bold block">
                        Equipment Required
                      </span>
                      <strong className="text-[#C91C32]">💻 Own Laptop + Charger</strong>
                    </div>
                  </div>

                  <div className="bg-white/75 border-t-2 border-[#3B1D04]/20 px-5 py-3 text-xs text-[#5A2D06] flex flex-wrap items-center justify-between gap-2">
                    <span>
                      {ticket.emailSent
                        ? `✉️ Official ticket emailed to ${ticket.attendee.email}`
                        : `⏳ Ticket queued — will be emailed to ${ticket.attendee.email} after 5:00 AM PKT!`}
                    </span>
                    <span className="font-mono font-bold text-[#15803D]">
                      FREE ENTRY + REFRESHMENTS
                    </span>
                  </div>
                </div>

                {/* Next Steps Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <a
                    href="https://discord.gg/V4bfGJJj7e"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#5865F2] hover:bg-[#4752C4] text-white font-extrabold text-xs sm:text-sm py-3.5 px-4 rounded-2xl border-2 border-[#3B1D04] shadow-[4px_4px_0px_#3B1D04] flex items-center justify-center gap-2 uppercase tracking-wider"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    <span>Join Discord for Timing Updates</span>
                  </a>

                  <a
                    href="https://instagram.com/teenversepk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gradient-to-r from-[#E1306C] to-[#F77737] hover:opacity-95 text-white font-extrabold text-xs sm:text-sm py-3.5 px-4 rounded-2xl border-2 border-[#3B1D04] shadow-[4px_4px_0px_#3B1D04] flex items-center justify-center gap-2 uppercase tracking-wider"
                  >
                    <InstagramIcon className="w-4 h-4" />
                    <span>Follow @teenversepk</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#3B1D04]/20">
                  <a
                    href="https://boba.hackclub.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-extrabold text-[#3B1D04] underline inline-flex items-center gap-1 hover:text-[#B76211]"
                  >
                    <span>Explore boba.hackclub.com</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setTicket(null);
                      setFormData({
                        fullName: "",
                        email: "",
                        phone: "",
                        age: "",
                        instituteName: "",
                        educationLevel: "Matriculation (Class 9 / 10)",
                        city: "Bahawalpur",
                        laptopConfirmed: false,
                        githubHandle: "",
                        notes: "",
                        confirmTeen: false,
                        websiteUrl: "",
                      });
                    }}
                    className="text-xs font-extrabold text-[#5A2D06] hover:text-[#3B1D04] inline-flex items-center gap-1.5 cursor-pointer underline"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Register a classmate / friend</span>
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Poster Bottom URL Strip Homage */}
      <div className="bg-[#FDDEAF] border-t-4 border-[#3B1D04] py-3.5 px-4 text-center">
        <p className="font-boba text-lg sm:text-2xl font-bold text-[#5A2D06] tracking-wide">
          teenverse.org/boba • Hack Club Bahawalpur × Teenverse
        </p>
      </div>

      {/* Official Teenverse Footer */}
      <Footer />

      {/* Native HTML <dialog> Poster Lightbox */}
      <dialog
        ref={posterDialogRef}
        aria-label="Official Boba Drops Workshop Poster"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            posterDialogRef.current?.close();
          }
        }}
        className="backdrop:bg-black/85 backdrop:backdrop-blur-sm bg-transparent p-4 m-auto max-w-lg w-full overflow-visible open:flex items-center justify-center"
      >
        <div className="relative w-full bg-[#FFF3DC] border-4 border-[#3B1D04] rounded-3xl p-3 shadow-2xl">
          <button
            type="button"
            onClick={() => posterDialogRef.current?.close()}
            aria-label="Close poster preview"
            className="absolute -top-3 -right-3 z-10 p-2 rounded-full bg-[#EC3750] text-white border-2 border-[#3B1D04] shadow-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <Image
            src="/boba-poster.jpg"
            alt="Boba Drops Workshop Poster"
            width={768}
            height={1024}
            className="w-full max-h-[82vh] object-contain rounded-2xl"
          />
        </div>
      </dialog>
    </div>
  );
}
