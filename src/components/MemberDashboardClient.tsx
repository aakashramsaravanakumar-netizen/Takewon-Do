"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Shield,
  Trophy,
  User,
  X,
  XCircle,
} from "lucide-react";
import {
  COMPETITION_LEVELS,
  EVENT_CATEGORIES,
  WEIGHT_AGE_GROUPS,
} from "@/lib/constants";

export interface MemberUser {
  id: string;
  memberId: string;
  fullName: string;
  email: string;
  role: string;
  dobOrAge: string;
  gender: string;
  phone: string;
  address: string;
  beltRank: string;
  trainingType: string;
  disciplines: string;
  status: string;
}

export interface CompetitionItem {
  id: string;
  title: string;
  level: string;
  date: string;
  location: string;
  description: string;
  categories: string;
  status: string;
}

export interface RegistrationItem {
  id: string;
  eventCategory: string;
  weightAgeGroup: string;
  notes: string | null;
  status: string;
  createdAt: string;
  competition: CompetitionItem;
}

interface MemberDashboardClientProps {
  user: MemberUser;
  initialCompetitions: CompetitionItem[];
  initialRegistrations: RegistrationItem[];
  preselectedCompetitionId?: string;
}

function getBeltBadgeClasses(belt: string) {
  const b = belt.toLowerCase();
  if (b.includes("black") || b.includes("dan"))
    return "bg-[#111827] text-[#D4AF37] border-[#D4AF37]";
  if (b.includes("red"))
    return "bg-[#D62839] text-white border-[#D62839]";
  if (b.includes("blue"))
    return "bg-blue-700 text-white border-blue-800";
  if (b.includes("green"))
    return "bg-[#1A6B5C] text-white border-[#1A6B5C]";
  if (b.includes("yellow"))
    return "bg-amber-400 text-[#111827] border-amber-500";
  return "bg-white text-gray-800 border-gray-300";
}

export function MemberDashboardClient({
  user,
  initialCompetitions,
  initialRegistrations,
  preselectedCompetitionId,
}: MemberDashboardClientProps) {
  const [activeTab, setActiveTab] = useState<"competitions" | "entries">(
    "competitions"
  );
  const [levelFilter, setLevelFilter] = useState<string>("All");
  const [registrations, setRegistrations] =
    useState<RegistrationItem[]>(initialRegistrations);
  const [modalComp, setModalComp] = useState<CompetitionItem | null>(null);
  const [eventCategory, setEventCategory] = useState<string>(
    EVENT_CATEGORIES[0]
  );
  const [weightAgeGroup, setWeightAgeGroup] = useState<string>(
    WEIGHT_AGE_GROUPS[3]
  );
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  let enrolledDisciplines: string[] = [];
  try {
    enrolledDisciplines = JSON.parse(user.disciplines);
  } catch {
    enrolledDisciplines = [];
  }

  useEffect(() => {
    if (preselectedCompetitionId) {
      const target = initialCompetitions.find(
        (c) => c.id === preselectedCompetitionId && c.status === "Open"
      );
      if (target) {
        openRegistrationModal(target);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preselectedCompetitionId]);

  function openRegistrationModal(comp: CompetitionItem) {
    let cats: string[] = [];
    try {
      cats = JSON.parse(comp.categories);
    } catch {
      cats = [];
    }
    setEventCategory(cats[0] || EVENT_CATEGORIES[0]);
    setWeightAgeGroup(WEIGHT_AGE_GROUPS[3]);
    setNotes("");
    setFeedback(null);
    setModalComp(comp);
  }

  async function handleRegisterSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!modalComp) return;
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          competitionId: modalComp.id,
          eventCategory,
          weightAgeGroup,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          text: data.error || "Unable to register for competition.",
        });
        setSubmitting(false);
        return;
      }

      setRegistrations((prev) => [data.registration, ...prev]);
      setSubmitting(false);
      setModalComp(null);
      setActiveTab("entries");
      setFeedback({
        type: "success",
        text: `Successfully registered for ${modalComp.title} (${eventCategory})!`,
      });
    } catch {
      setFeedback({
        type: "error",
        text: "Network error while submitting competition entry.",
      });
      setSubmitting(false);
    }
  }

  const visibleCompetitions =
    levelFilter === "All"
      ? initialCompetitions
      : initialCompetitions.filter((c) => c.level === levelFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Profile Banner */}
      <div className="bg-[#111827] text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-[#2A9D8F]/20 text-[#2A9D8F] text-xs font-bold uppercase tracking-widest border border-[#2A9D8F]/30">
                Member ID: {user.memberId}
              </span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getBeltBadgeClasses(
                  user.beltRank
                )}`}
              >
                {user.beltRank}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 text-gray-200 text-xs font-semibold">
                {user.trainingType}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-wide">
              Welcome, {user.fullName}
            </h1>
            <p className="text-sm text-gray-300">
              {user.email} • {user.phone} • {user.address}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {user.role === "admin" && (
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D4AF37] text-[#111827] font-bold text-xs uppercase tracking-wider hover:bg-amber-300 transition-colors"
              >
                <Shield className="w-4 h-4" />
                Open Admin Panel
              </Link>
            )}
            <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-center">
              <div className="font-display text-2xl font-extrabold text-[#D4AF37]">
                {registrations.length}
              </div>
              <div className="text-[11px] uppercase tracking-wider text-gray-400">
                My Entries
              </div>
            </div>
          </div>
        </div>

        {/* Enrolled Disciplines */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400 mr-2 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-[#2A9D8F]" />
            Enrolled Disciplines:
          </span>
          {enrolledDisciplines.map((d) => (
            <span
              key={d}
              className="px-3 py-1 rounded-lg bg-[#1A6B5C]/40 border border-[#2A9D8F]/40 text-xs font-semibold text-white"
            >
              {d}
            </span>
          ))}
        </div>
      </div>

      {feedback && !modalComp && (
        <div
          className={`p-4 rounded-2xl border text-sm font-semibold flex items-center justify-between gap-3 ${
            feedback.type === "success"
              ? "bg-[#1A6B5C]/10 border-[#1A6B5C]/30 text-[#1A6B5C]"
              : "bg-[#D62839]/10 border-[#D62839]/30 text-[#D62839]"
          }`}
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{feedback.text}</span>
          </div>
          <button
            onClick={() => setFeedback(null)}
            className="text-xs underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("competitions")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
              activeTab === "competitions"
                ? "bg-[#111827] text-white shadow-md"
                : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
            }`}
          >
            <Trophy className="w-4 h-4 text-[#D4AF37]" />
            Upcoming Competitions ({initialCompetitions.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("entries")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
              activeTab === "entries"
                ? "bg-[#111827] text-white shadow-md"
                : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
            }`}
          >
            <Award className="w-4 h-4 text-[#2A9D8F]" />
            My Competition Entries ({registrations.length})
          </button>
        </div>

        {activeTab === "competitions" && (
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
            className="px-4 py-2 rounded-xl border border-gray-300 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
          >
            <option value="All">All Championship Levels</option>
            {COMPETITION_LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* TAB 1: Upcoming Competitions */}
      {activeTab === "competitions" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCompetitions.map((comp) => {
            let cats: string[] = [];
            try {
              cats = JSON.parse(comp.categories);
            } catch {
              cats = [];
            }

            const myEntriesForComp = registrations.filter(
              (r) => r.competition.id === comp.id
            );

            return (
              <motion.div
                key={comp.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-md bg-[#D62839]/10 text-[#D62839] text-xs font-bold uppercase tracking-wider">
                      {comp.level}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase ${
                        comp.status === "Open"
                          ? "bg-[#1A6B5C]/10 text-[#1A6B5C]"
                          : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {comp.status}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-extrabold text-[#111827] leading-tight mb-2">
                    {comp.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                    {comp.description}
                  </p>

                  <div className="space-y-2 text-xs text-gray-700 mb-4 bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#D62839]" />
                      <span className="font-semibold">{comp.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#1A6B5C]" />
                      <span>{comp.location}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {cats.map((c) => (
                      <span
                        key={c}
                        className="px-2.5 py-1 rounded-md bg-gray-100 text-gray-700 text-[11px] font-semibold"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  {myEntriesForComp.length > 0 && (
                    <div className="text-xs font-semibold text-[#1A6B5C] bg-[#1A6B5C]/10 px-3 py-1.5 rounded-lg">
                      Entered:{" "}
                      {myEntriesForComp
                        .map((e) => `${e.eventCategory} (${e.status})`)
                        .join(", ")}
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={comp.status !== "Open"}
                    onClick={() => openRegistrationModal(comp)}
                    className="w-full py-3 rounded-xl bg-[#D62839] hover:bg-[#E63946] disabled:bg-gray-300 text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    {comp.status === "Open"
                      ? "Register for Competition"
                      : "Registration Closed"}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* TAB 2: My Competition Entries */}
      {activeTab === "entries" && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          {registrations.length === 0 ? (
            <div className="p-12 text-center space-y-3">
              <Trophy className="w-10 h-10 text-gray-300 mx-auto" />
              <h3 className="font-display text-2xl font-bold text-gray-800">
                No Competition Entries Yet
              </h3>
              <p className="text-sm text-gray-500 max-w-md mx-auto">
                Browse upcoming District, State, South Zone, National, and
                International competitions to submit your first entry.
              </p>
              <button
                type="button"
                onClick={() => setActiveTab("competitions")}
                className="px-5 py-2.5 rounded-xl bg-[#1A6B5C] text-white text-sm font-bold cursor-pointer"
              >
                Browse Competitions
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-600">
                  <tr>
                    <th className="px-6 py-4">Competition</th>
                    <th className="px-6 py-4">Level & Date</th>
                    <th className="px-6 py-4">Event Category</th>
                    <th className="px-6 py-4">Weight / Age Group</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {registrations.map((reg) => {
                    const statusBadge =
                      reg.status === "Approved"
                        ? "bg-[#1A6B5C]/15 text-[#1A6B5C] border-[#1A6B5C]/30"
                        : reg.status === "Rejected"
                        ? "bg-[#D62839]/15 text-[#D62839] border-[#D62839]/30"
                        : "bg-amber-500/15 text-amber-800 border-amber-400/40";

                    const statusIcon =
                      reg.status === "Approved" ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : reg.status === "Rejected" ? (
                        <XCircle className="w-3.5 h-3.5" />
                      ) : (
                        <Clock className="w-3.5 h-3.5" />
                      );

                    return (
                      <tr key={reg.id} className="hover:bg-gray-50/70">
                        <td className="px-6 py-4">
                          <div className="font-bold text-gray-900">
                            {reg.competition.title}
                          </div>
                          <div className="text-xs text-gray-500">
                            {reg.competition.location}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="block font-semibold text-gray-800">
                            {reg.competition.level}
                          </span>
                          <span className="text-xs text-gray-500">
                            {reg.competition.date}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-semibold text-[#1A6B5C]">
                          {reg.eventCategory}
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          {reg.weightAgeGroup}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${statusBadge}`}
                          >
                            {statusIcon}
                            {reg.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Competition Registration Modal */}
      <AnimatePresence>
        {modalComp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalComp(null)}
            className="fixed inset-0 z-50 bg-[#111827]/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-200"
            >
              <div className="bg-[#111827] text-white p-6 flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#2A9D8F]">
                    {modalComp.level} • {modalComp.date}
                  </span>
                  <h3 className="font-display text-2xl font-extrabold uppercase mt-1">
                    {modalComp.title}
                  </h3>
                </div>
                <button
                  onClick={() => setModalComp(null)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleRegisterSubmit} className="p-6 space-y-4">
                {feedback && feedback.type === "error" && (
                  <div className="p-3 rounded-xl bg-[#D62839]/10 border border-[#D62839]/30 text-[#D62839] text-sm font-semibold">
                    {feedback.text}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Select Event Category *
                  </label>
                  <select
                    value={eventCategory}
                    onChange={(e) => setEventCategory(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
                  >
                    {(() => {
                      let cats: string[] = [];
                      try {
                        cats = JSON.parse(modalComp.categories);
                      } catch {
                        cats = [...EVENT_CATEGORIES];
                      }
                      const list =
                        cats.length > 0 ? cats : [...EVENT_CATEGORIES];
                      return list.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ));
                    })()}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Weight / Age Group *
                  </label>
                  <select
                    value={weightAgeGroup}
                    onChange={(e) => setWeightAgeGroup(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
                  >
                    {WEIGHT_AGE_GROUPS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Instructor / Division Notes (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., Pattern name, exact weight in kg, or weapon preference"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
                  />
                </div>

                <div className="pt-3 flex items-center justify-end gap-3 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setModalComp(null)}
                    className="px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-100 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2.5 rounded-xl bg-[#D62839] hover:bg-[#E63946] text-white font-bold text-sm uppercase tracking-wider transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? "Submitting..." : "Submit Entry"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
