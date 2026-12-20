"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Compass,
  Crown,
  Dumbbell,
  Flame,
  Globe2,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Send,
  Shield,
  ShieldAlert,
  Sparkles,
  Swords,
  Trophy,
  UserCheck,
  Users,
  Wind,
  X,
  Zap,
} from "lucide-react";
import { HeroGraphic } from "./HeroGraphic";
import { HeroBackground } from "./HeroBackground";
import { AnimatedCounter } from "./AnimatedCounter";
import { NtfLogo } from "./NtfLogo";
import PhotoSlider from "./PhotoSlider";
import {
  ANNUAL_EVENTS_TIERS,
  DISCIPLINES,
  LEADERSHIP_PROFILES,
  NTF_CONTACT,
  WHY_LEARN_PILLARS,
  type DisciplineDetail,
} from "@/lib/constants";

export interface PublicCompetition {
  id: string;
  title: string;
  level: string;
  date: string;
  location: string;
  description: string;
  categories: string;
  status: string;
  _count: {
    registrations: number;
  };
}

interface LandingPageClientProps {
  competitions: PublicCompetition[];
}

function getDisciplineIcon(id: string) {
  switch (id) {
    case "martial-arts":
      return <Flame className="w-7 h-7" />;
    case "stick-fighting":
      return <Zap className="w-7 h-7" />;
    case "self-defense":
      return <ShieldAlert className="w-7 h-7" />;
    case "sword-fighting":
      return <Swords className="w-7 h-7" />;
    case "nunchaku-techniques":
      return <Sparkles className="w-7 h-7" />;
    case "yoga":
      return <Wind className="w-7 h-7" />;
    default:
      return <Shield className="w-7 h-7" />;
  }
}

function getWhyIcon(id: string) {
  switch (id) {
    case "respect":
      return <HeartHandshake className="w-6 h-6" />;
    case "self-defence":
      return <Shield className="w-6 h-6" />;
    case "mental-discipline":
      return <Compass className="w-6 h-6" />;
    case "skill":
      return <Dumbbell className="w-6 h-6" />;
    case "academics":
      return <GraduationCap className="w-6 h-6" />;
    default:
      return <Award className="w-6 h-6" />;
  }
}

export function LandingPageClient({ competitions }: LandingPageClientProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroParallaxY = useTransform(scrollYProgress, [0, 1], [0, 85]);

  const [selectedDiscipline, setSelectedDiscipline] =
    useState<DisciplineDetail | null>(null);
  const [activeWhyId, setActiveWhyId] = useState<string>(WHY_LEARN_PILLARS[0].id);
  const [selectedEventLevel, setSelectedEventLevel] = useState<string>("All");

  // Inquiry form state
  const [inquiryForm, setInquiryForm] = useState({
    organizationName: "",
    contactPerson: "",
    phone: "",
    email: "",
    programType: "Apartment",
    preferredSchedule: "",
    message: "",
  });
  const [inquiryStatus, setInquiryStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [inquiryFeedback, setInquiryFeedback] = useState("");

  async function handleInquirySubmit(e: React.FormEvent) {
    e.preventDefault();
    setInquiryStatus("submitting");
    setInquiryFeedback("");

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiryForm),
      });
      const data = await res.json();
      if (!res.ok) {
        setInquiryStatus("error");
        setInquiryFeedback(data.error || "Unable to submit inquiry.");
        return;
      }
      setInquiryStatus("success");
      setInquiryFeedback(
        "Thank you! Your training proposal request has been sent to NTF instructors."
      );
      setInquiryForm({
        organizationName: "",
        contactPerson: "",
        phone: "",
        email: "",
        programType: "Apartment",
        preferredSchedule: "",
        message: "",
      });
    } catch {
      setInquiryStatus("error");
      setInquiryFeedback("Network error while submitting. Please try again.");
    }
  }

  const filteredCompetitions =
    selectedEventLevel === "All"
      ? competitions
      : competitions.filter((c) => c.level === selectedEventLevel);

  return (
    <div className="flex-1 overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section
        ref={heroRef}
        className="relative bg-[#111827] text-white overflow-hidden pt-12 pb-20 lg:py-24"
      >
        {/* Dynamic animated teal-charcoal gradient mesh, crimson rising sun, embers, Hangul watermark & 45% contrast overlay */}
        <HeroBackground />

        {/* Animated Taekwon-Do Sine-Wave & Kinetic Kick Arcs in Hero Background */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 520"
          className="absolute inset-x-0 bottom-0 w-full h-72 opacity-20 pointer-events-none z-[2]"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M0,360 C240,260 480,460 720,340 C960,220 1200,420 1440,300"
            fill="none"
            stroke="#2A9D8F"
            strokeWidth="2.5"
            initial={{ pathLength: 0.2, opacity: 0.3 }}
            animate={{
              d: [
                "M0,360 C240,260 480,460 720,340 C960,220 1200,420 1440,300",
                "M0,320 C240,420 480,240 720,360 C960,440 1200,260 1440,340",
                "M0,360 C240,260 480,460 720,340 C960,220 1200,420 1440,300",
              ],
              pathLength: 1,
              opacity: 0.7,
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M0,410 C320,310 560,490 880,360 C1120,260 1280,450 1440,360"
            fill="none"
            stroke="#D62839"
            strokeWidth="2"
            animate={{
              d: [
                "M0,410 C320,310 560,490 880,360 C1120,260 1280,450 1440,360",
                "M0,370 C320,460 560,300 880,400 C1120,470 1280,310 1440,410",
                "M0,410 C320,310 560,490 880,360 C1120,260 1280,450 1440,360",
              ],
            }}
            transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 backdrop-blur-sm">
                <NtfLogo size={26} />
                <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-amber-300">
                  Official ITF India Member Organization
                </span>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[0.95] uppercase">
                <span className="block text-white">NATIONAL</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#2A9D8F] via-white to-[#E63946]">
                  TAEKWON-DO
                </span>
                <span className="block text-white">FEDERATION</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl border-l-4 border-[#D62839] pl-4">
                {NTF_CONTACT.affiliation}
              </p>

              <p className="text-sm sm:text-base text-gray-400 max-w-xl">
                Over 35 years of authentic martial arts instruction across
                Bangalore, Karnataka, Dindigul, and international stages—building
                discipline, self-defence mastery, and champions of peace.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#D62839] hover:bg-[#E63946] text-white font-bold text-base shadow-lg shadow-[#D62839]/35 transition-all hover:-translate-y-0.5"
                >
                  Join / Register Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#1A6B5C] hover:bg-[#2A9D8F] text-white font-bold text-base shadow-lg shadow-[#1A6B5C]/30 transition-all hover:-translate-y-0.5"
                >
                  Member Login
                  <ChevronRight className="w-5 h-5" />
                </Link>
              </div>

              {/* Hero quick trust badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-lg">
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#2A9D8F]">
                    6,000+
                  </div>
                  <div className="text-xs text-gray-400">Students Trained</div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#D4AF37]">
                    35+
                  </div>
                  <div className="text-xs text-gray-400">Active Black Belts</div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#E63946]">
                    1955
                  </div>
                  <div className="text-xs text-gray-400">ITF Heritage</div>
                </div>
              </div>
            </motion.div>

            {/* Parallax Hero Rising Sun & High-Kick Silhouette */}
            <motion.div
              style={{ y: heroParallaxY }}
              className="lg:col-span-5"
            >
              <HeroGraphic />
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE ITF BELT PROGRESSION STRIP */}
      <div className="bg-[#0B1120] border-y border-white/10 py-4 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-gray-400">
            ITF Belt Path:
          </span>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {[
              { name: "White", meaning: "Innocence", cls: "bg-white text-gray-900 border-gray-300" },
              { name: "Yellow", meaning: "Earth & Roots", cls: "bg-amber-400 text-gray-900 border-amber-500" },
              { name: "Green", meaning: "Growth", cls: "bg-[#1A6B5C] text-white border-[#2A9D8F]" },
              { name: "Blue", meaning: "Heaven & Reach", cls: "bg-blue-600 text-white border-blue-400" },
              { name: "Red", meaning: "Danger & Control", cls: "bg-[#D62839] text-white border-[#E63946]" },
              { name: "Black Dan", meaning: "Maturity & Mastery", cls: "bg-[#111827] text-[#D4AF37] border-[#D4AF37]" },
            ].map((belt) => (
              <motion.div
                key={belt.name}
                whileHover={{ scale: 1.08, y: -2 }}
                className={`px-3 py-1 rounded-full border text-[11px] font-bold tracking-wider uppercase cursor-default transition-shadow hover:shadow-md ${belt.cls}`}
                title={`${belt.name} Belt — ${belt.meaning}`}
              >
                {belt.name} <span className="opacity-75 font-medium hidden sm:inline">• {belt.meaning}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <PhotoSlider />

      {/* 2. TRAINING DISCIPLINES (INTERACTIVE GRID) */}
      <section id="disciplines" className="py-20 bg-white bg-light-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#1A6B5C]/10 text-[#1A6B5C] text-xs font-bold uppercase tracking-widest mb-3">
              Comprehensive Curriculum
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#111827] uppercase tracking-tight">
              6 Core Training Disciplines
            </h2>
            <p className="mt-3 text-gray-600 text-base sm:text-lg">
              Click any discipline card to explore syllabus highlights, skill
              levels, and weapons & wellness pathways.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DISCIPLINES.map((item, idx) => {
              const accentRing =
                item.accent === "crimson"
                  ? "group-hover:border-[#D62839] hover:shadow-[#D62839]/15"
                  : item.accent === "gold"
                  ? "group-hover:border-[#D4AF37] hover:shadow-[#D4AF37]/15"
                  : "group-hover:border-[#1A6B5C] hover:shadow-[#1A6B5C]/15";

              const iconBg =
                item.accent === "crimson"
                  ? "bg-[#D62839]/10 text-[#D62839] group-hover:bg-[#D62839] group-hover:text-white"
                  : item.accent === "gold"
                  ? "bg-amber-500/15 text-amber-700 group-hover:bg-[#D4AF37] group-hover:text-[#111827]"
                  : "bg-[#1A6B5C]/10 text-[#1A6B5C] group-hover:bg-[#1A6B5C] group-hover:text-white";

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedDiscipline(item)}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -6 }}
                  className={`group text-left bg-white rounded-2xl p-7 border-2 border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between ${accentRing}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div
                        className={`w-14 h-14 rounded-xl flex items-center justify-center transition-colors duration-300 ${iconBg}`}
                      >
                        {getDisciplineIcon(item.id)}
                      </div>
                      <span
                        className="text-sm font-bold text-gray-400 group-hover:text-gray-700 transition-colors"
                        style={{ fontFamily: "var(--font-kr), sans-serif" }}
                      >
                        {item.korean}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-extrabold text-[#111827] uppercase tracking-wide mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1A6B5C] mb-3">
                      {item.tagline}
                    </p>
                    <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                    <span className="text-gray-500">{item.level}</span>
                    <span className="text-[#D62839] inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Explore Details <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Discipline Detail Modal */}
      <AnimatePresence>
        {selectedDiscipline && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDiscipline(null)}
            className="fixed inset-0 z-50 bg-[#111827]/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-gray-200"
            >
              <div className="bg-[#111827] text-white p-6 flex items-start justify-between gap-4">
                <div>
                  <span
                    className="text-xs font-bold uppercase tracking-widest text-[#2A9D8F]"
                    style={{ fontFamily: "var(--font-kr), sans-serif" }}
                  >
                    {selectedDiscipline.korean} • {selectedDiscipline.level}
                  </span>
                  <h3 className="font-display text-3xl font-extrabold uppercase mt-1">
                    {selectedDiscipline.title}
                  </h3>
                  <p className="text-sm text-gray-300 mt-1">
                    {selectedDiscipline.tagline}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedDiscipline(null)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  {selectedDiscipline.summary}
                </p>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
                    Curriculum Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedDiscipline.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2.5 text-sm text-gray-800 font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#1A6B5C] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-end gap-3">
                  <button
                    onClick={() => setSelectedDiscipline(null)}
                    className="px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-100 cursor-pointer"
                  >
                    Close
                  </button>
                  <Link
                    href={`/register?discipline=${encodeURIComponent(
                      selectedDiscipline.title
                    )}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D62839] hover:bg-[#E63946] text-white text-sm font-bold shadow-md transition-colors"
                  >
                    Enroll in {selectedDiscipline.title}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. ABOUT US, HISTORY, MISSION & ITF STUDENT OATH */}
      <section
        id="about"
        className="py-20 bg-[#111827] text-white relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-dojang-grid opacity-70 pointer-events-none" />
        {/* Animated Korean Hangul & Sine-Wave Watermark Backdrop */}
        <motion.div
          aria-hidden="true"
          animate={{ x: [-20, 20, -20], opacity: [0.03, 0.06, 0.03] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        >
          <span
            className="text-[12rem] sm:text-[18rem] font-black text-white whitespace-nowrap"
            style={{ fontFamily: "var(--font-kr), sans-serif" }}
          >
            태권도
          </span>
        </motion.div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Animated Stat Counters */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                label: "Students Trained Across Bangalore",
                value: 6000,
                suffix: "+",
                color: "text-[#2A9D8F]",
                icon: <Users className="w-5 h-5 text-[#2A9D8F]" />,
              },
              {
                label: "Active Black Belt Instructors",
                value: 35,
                suffix: "+",
                color: "text-[#D4AF37]",
                icon: <Award className="w-5 h-5 text-[#D4AF37]" />,
              },
              {
                label: "Years of Self-Defence Legacy",
                value: 35,
                suffix: "+",
                color: "text-[#E63946]",
                icon: <Flame className="w-5 h-5 text-[#E63946]" />,
              },
              {
                label: "Taekwon-Do Founded in Korea",
                value: 1955,
                suffix: "",
                formatLocale: false,
                color: "text-white",
                icon: <BookOpen className="w-5 h-5 text-amber-300" />,
              },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.45 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  {stat.icon}
                  <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">
                    NTF Record
                  </span>
                </div>
                <div
                  className={`font-display text-4xl sm:text-5xl font-extrabold ${stat.color}`}
                >
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    formatLocale={stat.formatLocale ?? true}
                  />
                </div>
                <p className="mt-2 text-xs sm:text-sm text-gray-300 font-medium">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* About + History + Mission Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 space-y-6 bg-white/5 border border-white/10 rounded-2xl p-8"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-[#2A9D8F]/20 text-[#2A9D8F] text-xs font-bold uppercase tracking-widest">
                About Us & History
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight">
                35 Years Empowering Communities Through Authentic ITF Taekwon-Do
              </h2>
              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                The National Taekwon-Do Federation started{" "}
                <strong className="text-white">35 years ago</strong> with senior
                instructors committed to teaching practical self-defence across{" "}
                <strong className="text-white">Karnataka and globally</strong>.
                With over{" "}
                <strong className="text-[#2A9D8F]">
                  6,000+ students trained across Bangalore
                </strong>{" "}
                and <strong className="text-[#D4AF37]">35 active Black Belts</strong>{" "}
                mentoring daily classes, our athletes proudly represent the
                federation in National and International championships.
              </p>

              <div className="p-5 rounded-xl bg-gradient-to-r from-[#1A6B5C]/30 to-transparent border-l-4 border-[#D4AF37]">
                <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-widest mb-1">
                  <Crown className="w-4 h-4" />
                  Historical Milestone • 1955
                </div>
                <p className="text-sm text-gray-200 leading-relaxed">
                  Rooted in the historic founding of Taekwon-Do in{" "}
                  <strong className="text-white">Korea in 1955</strong> by
                  Gen. Choi Hong Hi, NTF preserves the original scientific
                  curriculum and moral discipline of the International
                  Taekwon-Do Federation.
                </p>
              </div>
            </motion.div>

            {/* Mission & Philosophy (ITF Student Oath) */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 flex flex-col justify-between gap-6"
            >
              <div className="bg-gradient-to-br from-[#1A6B5C] to-[#124B41] rounded-2xl p-8 shadow-xl border border-white/10">
                <span className="inline-block px-3 py-1 rounded-full bg-black/25 text-amber-300 text-xs font-bold uppercase tracking-widest mb-3">
                  Our Mission Statement
                </span>
                <blockquote className="text-lg sm:text-xl font-medium text-white leading-relaxed">
                  &ldquo;To teach the martial art of Taekwon-Do regardless of
                  race, religion, caste, creed, or politics, following ethical
                  standards and applying democratic principles in the hope of
                  building a more peaceful, united world.&rdquo;
                </blockquote>
              </div>

              <div className="bg-gradient-to-br from-[#D62839] to-[#9B1B27] rounded-2xl p-8 shadow-xl border border-white/10">
                <span className="inline-block px-3 py-1 rounded-full bg-black/25 text-white text-xs font-bold uppercase tracking-widest mb-4">
                  Philosophy • ITF Student Oath
                </span>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 bg-black/20 rounded-xl p-4 border border-white/10">
                    <Shield className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                    <p className="font-display text-xl sm:text-2xl font-bold tracking-wide text-white">
                      &ldquo;I shall be a Champion of freedom and justice.&rdquo;
                    </p>
                  </div>
                  <div className="flex items-start gap-3 bg-black/20 rounded-xl p-4 border border-white/10">
                    <Globe2 className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                    <p className="font-display text-xl sm:text-2xl font-bold tracking-wide text-white">
                      &ldquo;I shall build a more peaceful world.&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. LEADERSHIP / LINEAGE SECTION */}
      <section id="leadership" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#D62839]/10 text-[#D62839] text-xs font-bold uppercase tracking-widest mb-3">
              Authentic ITF Lineage
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#111827] uppercase tracking-tight">
              Federation Leadership & Heritage
            </h2>
            <p className="mt-3 text-gray-600 text-base sm:text-lg">
              Direct lineage from the Founder of Taekwon-Do to the leadership
              guiding NTF India today.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {LEADERSHIP_PROFILES.map((leader, idx) => {
              const topStripe =
                leader.accent === "gold"
                  ? "from-[#D4AF37] to-amber-500"
                  : leader.accent === "crimson"
                  ? "from-[#D62839] to-[#E63946]"
                  : "from-[#1A6B5C] to-[#2A9D8F]";

              const badgeStyle =
                leader.accent === "gold"
                  ? "bg-amber-500/15 text-amber-800 border-amber-400/40"
                  : leader.accent === "crimson"
                  ? "bg-[#D62839]/10 text-[#D62839] border-[#D62839]/25"
                  : "bg-[#1A6B5C]/10 text-[#1A6B5C] border-[#1A6B5C]/25";

              return (
                <motion.div
                  key={leader.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.12, duration: 0.45 }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-gray-200 transition-all flex flex-col"
                >
                  <div className={`h-2.5 bg-gradient-to-r ${topStripe}`} />
                  <div className="p-7 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="w-14 h-14 rounded-2xl bg-[#111827] text-white flex items-center justify-center font-display text-2xl font-extrabold border-2 border-[#D4AF37]">
                        {leader.name
                          .split(" ")
                          .slice(0, 2)
                          .map((w) => w[0])
                          .join("")}
                      </div>
                      <span
                        className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${badgeStyle}`}
                      >
                        {leader.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-extrabold text-[#111827] uppercase tracking-wide">
                      {leader.name}
                    </h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mt-0.5">
                      {leader.years}
                    </p>
                    <p className="text-sm font-bold text-[#1A6B5C] mt-2 mb-4">
                      {leader.role}
                    </p>
                    <p className="text-sm text-gray-600 leading-relaxed flex-1">
                      {leader.bio}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHY LEARN TAEKWON-DO? (INTERACTIVE FEATURE CARDS) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          >
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#1A6B5C]/10 text-[#1A6B5C] text-xs font-bold uppercase tracking-widest mb-3">
                Character & Performance
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#111827] uppercase tracking-tight">
                Why Learn Taekwon-Do?
              </h2>
            </div>
            <p className="text-gray-600 max-w-md text-sm sm:text-base">
              More than kicks and strikes—Taekwon-Do transforms focus, academic
              discipline, and personal confidence for every age group.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {WHY_LEARN_PILLARS.map((pillar, idx) => {
              const isActive = activeWhyId === pillar.id;
              return (
                <motion.button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveWhyId(pillar.id)}
                  onMouseEnter={() => setActiveWhyId(pillar.id)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  className={`text-left rounded-2xl p-6 border-2 transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    isActive
                      ? "bg-[#111827] text-white border-[#D4AF37] shadow-xl -translate-y-1"
                      : "bg-gray-50 text-gray-900 border-gray-200 hover:border-[#1A6B5C]/50"
                  }`}
                >
                  <div>
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                        isActive
                          ? "bg-[#D62839] text-white"
                          : "bg-[#1A6B5C]/10 text-[#1A6B5C]"
                      }`}
                    >
                      {getWhyIcon(pillar.id)}
                    </div>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-widest ${
                        isActive ? "text-[#D4AF37]" : "text-[#1A6B5C]"
                      }`}
                    >
                      {pillar.stat}
                    </span>
                    <h3 className="font-display text-xl font-extrabold uppercase mt-1 mb-2">
                      {pillar.title}
                    </h3>
                    <p
                      className={`text-xs font-semibold mb-2 ${
                        isActive ? "text-gray-300" : "text-gray-500"
                      }`}
                    >
                      {pillar.subtitle}
                    </p>
                    <p
                      className={`text-sm leading-relaxed ${
                        isActive ? "text-gray-200" : "text-gray-600"
                      }`}
                    >
                      {pillar.description}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. ANNUAL EVENTS & CHAMPIONSHIPS */}
      <section
        id="events"
        className="py-20 bg-gradient-to-b from-gray-50 to-white border-t border-gray-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#D62839]/10 text-[#D62839] text-xs font-bold uppercase tracking-widest mb-3">
                Championship Pathway
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#111827] uppercase tracking-tight">
                Annual Events & Championships
              </h2>
              <p className="mt-2 text-gray-600 max-w-2xl">
                Progress from local Seminars and District meets to State, South
                Zone, National, and International ITF Championships.
              </p>
            </div>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D62839] hover:bg-[#E63946] text-white font-bold text-sm shadow-lg shadow-[#D62839]/25 transition-all shrink-0 self-start lg:self-auto"
            >
              <Trophy className="w-4 h-4" />
              Register for Competition
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 6 Event Tiers Interactive Filter */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {ANNUAL_EVENTS_TIERS.map((tier, idx) => {
              const selected = selectedEventLevel === tier.level;
              return (
                <motion.button
                  key={tier.level}
                  type="button"
                  onClick={() =>
                    setSelectedEventLevel(selected ? "All" : tier.level)
                  }
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  className={`text-left rounded-2xl p-6 border-2 transition-all cursor-pointer ${
                    selected
                      ? "bg-[#1A6B5C] text-white border-[#111827] shadow-lg"
                      : "bg-white text-gray-900 border-gray-200 hover:border-[#1A6B5C]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${
                        selected
                          ? "bg-white/20 text-white"
                          : "bg-[#1A6B5C]/10 text-[#1A6B5C]"
                      }`}
                    >
                      {tier.frequency}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        selected ? "text-amber-300" : "text-[#D62839]"
                      }`}
                    >
                      {tier.highlight}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-extrabold uppercase tracking-wide mb-2">
                    {tier.level}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      selected ? "text-gray-100" : "text-gray-600"
                    }`}
                  >
                    {tier.description}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Live Upcoming Federation Competitions */}
          <div className="bg-[#111827] rounded-3xl p-6 sm:p-8 text-white">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase">
                  Upcoming Open Championships ({filteredCompetitions.length})
                </h3>
                <p className="text-xs sm:text-sm text-gray-400">
                  {selectedEventLevel === "All"
                    ? "Showing all upcoming NTF calendar events. Click any tier above to filter."
                    : `Filtered by: ${selectedEventLevel}`}
                </p>
              </div>
              {selectedEventLevel !== "All" && (
                <button
                  type="button"
                  onClick={() => setSelectedEventLevel("All")}
                  className="text-xs font-bold uppercase tracking-wider px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                >
                  Show All Levels
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredCompetitions.slice(0, 6).map((comp) => {
                let cats: string[] = [];
                try {
                  cats = JSON.parse(comp.categories);
                } catch {
                  cats = [];
                }
                return (
                  <div
                    key={comp.id}
                    className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col justify-between hover:border-[#2A9D8F] transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="px-2.5 py-1 rounded-md bg-[#D62839]/20 text-[#E63946] text-[11px] font-bold uppercase tracking-wider">
                          {comp.level}
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-[#2A9D8F]/20 text-[#2A9D8F] text-[11px] font-bold uppercase">
                          {comp.status}
                        </span>
                      </div>
                      <h4 className="font-display text-xl font-bold tracking-wide text-white mb-2">
                        {comp.title}
                      </h4>
                      <div className="space-y-1.5 text-xs text-gray-300 mb-3">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                          <span>{comp.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-[#2A9D8F]" />
                          <span>{comp.location}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {cats.slice(0, 4).map((cat) => (
                          <span
                            key={cat}
                            className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-gray-200"
                          >
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      href={`/dashboard?competition=${comp.id}`}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#1A6B5C] hover:bg-[#2A9D8F] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      Register for Competition
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. TRAINING PROGRAMS / PROPOSAL INQUIRY */}
      <section id="programs" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Program Availability Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-5 space-y-6"
            >
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#1A6B5C]/10 text-[#1A6B5C] text-xs font-bold uppercase tracking-widest">
                Bring NTF To Your Campus
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#111827] uppercase tracking-tight">
                Training Programs & Institutional Proposals
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Our certified Black Belt instructors conduct structured,
                discipline-rich classes tailored for campuses, communities, and
                private learners.
              </p>

              <div className="space-y-3">
                {[
                  {
                    icon: <Building2 className="w-5 h-5 text-[#1A6B5C]" />,
                    title: "Apartments & Residential Complexes",
                    desc: "Convenient evening & weekend clubhouse batches for children, teens, and adults.",
                  },
                  {
                    icon: <GraduationCap className="w-5 h-5 text-[#D62839]" />,
                    title: "Schools & Educational Institutions",
                    desc: "Structured PE integration, after-school clubs, and inter-school championship prep.",
                  },
                  {
                    icon: <UserCheck className="w-5 h-5 text-[#D4AF37]" />,
                    title: "Personal Classes (Male & Female)",
                    desc: "Dedicated one-on-one coaching with male or female Black Belt instructors.",
                  },
                ].map((prog) => (
                  <div
                    key={prog.title}
                    className="flex items-start gap-3.5 p-4 rounded-xl bg-gray-50 border border-gray-200"
                  >
                    <div className="p-2.5 rounded-lg bg-white shadow-sm shrink-0">
                      {prog.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-sm">
                        {prog.title}
                      </h3>
                      <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">
                        {prog.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Proposal Inquiry Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7 bg-gray-50 rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm"
            >
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111827] uppercase mb-1">
                Invite NTF Instructors / Request Proposal
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Submit your apartment, school, institution, or personal class
                details and our team will respond with a training proposal.
              </p>

              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      School / Apartment / Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={inquiryForm.organizationName}
                      onChange={(e) =>
                        setInquiryForm({
                          ...inquiryForm,
                          organizationName: e.target.value,
                        })
                      }
                      placeholder="e.g., Prestige Lakeside / Greenwood High"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Contact Person *
                    </label>
                    <input
                      type="text"
                      required
                      value={inquiryForm.contactPerson}
                      onChange={(e) =>
                        setInquiryForm({
                          ...inquiryForm,
                          contactPerson: e.target.value,
                        })
                      }
                      placeholder="Your full name"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={inquiryForm.phone}
                      onChange={(e) =>
                        setInquiryForm({ ...inquiryForm, phone: e.target.value })
                      }
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={inquiryForm.email}
                      onChange={(e) =>
                        setInquiryForm({ ...inquiryForm, email: e.target.value })
                      }
                      placeholder="contact@organization.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Program Type *
                    </label>
                    <select
                      value={inquiryForm.programType}
                      onChange={(e) =>
                        setInquiryForm({
                          ...inquiryForm,
                          programType: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
                    >
                      <option value="Apartment">Apartment</option>
                      <option value="School">School</option>
                      <option value="Institution">Institution</option>
                      <option value="Residential Complex">
                        Residential Complex
                      </option>
                      <option value="Personal Class (Male)">
                        Personal Class (Male)
                      </option>
                      <option value="Personal Class (Female)">
                        Personal Class (Female)
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Preferred Schedule / Days
                    </label>
                    <input
                      type="text"
                      value={inquiryForm.preferredSchedule}
                      onChange={(e) =>
                        setInquiryForm({
                          ...inquiryForm,
                          preferredSchedule: e.target.value,
                        })
                      }
                      placeholder="e.g., Mon/Wed/Fri 5:30 PM"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Message / Expected Participants
                  </label>
                  <textarea
                    rows={3}
                    value={inquiryForm.message}
                    onChange={(e) =>
                      setInquiryForm({ ...inquiryForm, message: e.target.value })
                    }
                    placeholder="Share approximate batch size, age group, or location..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
                  />
                </div>

                {inquiryStatus === "success" && (
                  <div className="p-3.5 rounded-xl bg-[#1A6B5C]/10 border border-[#1A6B5C]/30 text-[#1A6B5C] text-sm font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>{inquiryFeedback}</span>
                  </div>
                )}

                {inquiryStatus === "error" && (
                  <div className="p-3.5 rounded-xl bg-[#D62839]/10 border border-[#D62839]/30 text-[#D62839] text-sm font-semibold">
                    {inquiryFeedback}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={inquiryStatus === "submitting"}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#111827] hover:bg-[#1A6B5C] text-white font-bold text-sm uppercase tracking-wider transition-colors disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {inquiryStatus === "submitting"
                    ? "Submitting Proposal..."
                    : "Submit Class Inquiry"}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
