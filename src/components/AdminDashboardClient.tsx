"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  Check,
  CheckCircle2,
  Download,
  Edit3,
  Plus,
  Search,
  Shield,
  Trash2,
  Trophy,
  Users,
  X,
} from "lucide-react";
import {
  BELT_RANKS,
  COMPETITION_LEVELS,
  EVENT_CATEGORIES,
  TRAINING_TYPES,
} from "@/lib/constants";

export interface AdminMember {
  id: string;
  memberId: string;
  fullName: string;
  email: string;
  dobOrAge: string;
  gender: string;
  phone: string;
  address: string;
  beltRank: string;
  trainingType: string;
  disciplines: string;
  status: string;
  createdAt: string;
  _count: { registrations: number };
}

export interface AdminCompetition {
  id: string;
  title: string;
  level: string;
  date: string;
  location: string;
  description: string;
  categories: string;
  status: string;
  _count: { registrations: number };
}

export interface AdminRegistration {
  id: string;
  eventCategory: string;
  weightAgeGroup: string;
  notes: string | null;
  status: string;
  createdAt: string;
  user: {
    id: string;
    memberId: string;
    fullName: string;
    email: string;
    phone: string;
    beltRank: string;
    gender: string;
  };
  competition: {
    id: string;
    title: string;
    level: string;
    date: string;
  };
}

export interface AdminInquiry {
  id: string;
  organizationName: string;
  contactPerson: string;
  phone: string;
  email: string;
  programType: string;
  preferredSchedule: string;
  message: string;
  status: string;
  createdAt: string;
}

interface AdminDashboardClientProps {
  adminName: string;
  initialMembers: AdminMember[];
  initialCompetitions: AdminCompetition[];
  initialRegistrations: AdminRegistration[];
  initialInquiries: AdminInquiry[];
}

export function AdminDashboardClient({
  adminName,
  initialMembers,
  initialCompetitions,
  initialRegistrations,
  initialInquiries,
}: AdminDashboardClientProps) {
  const [tab, setTab] = useState<
    "members" | "registrations" | "competitions" | "inquiries"
  >("members");

  const [members, setMembers] = useState<AdminMember[]>(initialMembers);
  const [competitions, setCompetitions] =
    useState<AdminCompetition[]>(initialCompetitions);
  const [registrations, setRegistrations] =
    useState<AdminRegistration[]>(initialRegistrations);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>(initialInquiries);

  // Member filters
  const [memberSearch, setMemberSearch] = useState("");
  const [beltFilter, setBeltFilter] = useState("All");
  const [genderFilter, setGenderFilter] = useState("All");
  const [trainingFilter, setTrainingFilter] = useState("All");

  // Registration filters
  const [regLevelFilter, setRegLevelFilter] = useState("All");
  const [regEventFilter, setRegEventFilter] = useState("All");
  const [regStatusFilter, setRegStatusFilter] = useState("All");

  // Competition Create/Edit modal
  const [compModalOpen, setCompModalOpen] = useState(false);
  const [editingCompId, setEditingCompId] = useState<string | null>(null);
  const [compForm, setCompForm] = useState({
    title: "",
    level: COMPETITION_LEVELS[1] as string,
    date: "",
    location: "",
    description: "",
    categories: ["Sparring", "Patterns"] as string[],
    status: "Open" as "Open" | "Closed",
  });
  const [savingComp, setSavingComp] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }

  const filteredMembers = useMemo(() => {
    const q = memberSearch.trim().toLowerCase();
    return members.filter((m) => {
      if (beltFilter !== "All" && m.beltRank !== beltFilter) return false;
      if (genderFilter !== "All" && m.gender !== genderFilter) return false;
      if (trainingFilter !== "All" && m.trainingType !== trainingFilter)
        return false;
      if (q) {
        const hay = `${m.fullName} ${m.memberId} ${m.email} ${m.phone}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [members, memberSearch, beltFilter, genderFilter, trainingFilter]);

  const filteredRegistrations = useMemo(() => {
    return registrations.filter((r) => {
      if (regLevelFilter !== "All" && r.competition.level !== regLevelFilter)
        return false;
      if (regEventFilter !== "All" && r.eventCategory !== regEventFilter)
        return false;
      if (regStatusFilter !== "All" && r.status !== regStatusFilter)
        return false;
      return true;
    });
  }, [registrations, regLevelFilter, regEventFilter, regStatusFilter]);

  async function updateMember(
    id: string,
    updates: { status?: string; beltRank?: string }
  ) {
    const res = await fetch(`/api/admin/members/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    if (res.ok) {
      const data = await res.json();
      setMembers((prev) =>
        prev.map((m) => (m.id === id ? { ...m, ...data.member } : m))
      );
      showToast(`Updated member ${data.member.memberId}`);
    }
  }

  async function updateRegistrationStatus(
    id: string,
    status: "Approved" | "Rejected" | "Pending"
  ) {
    const res = await fetch(`/api/registrations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = await res.json();
      setRegistrations((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: data.registration.status } : r))
      );
      showToast(`Entry marked as ${status}`);
    }
  }

  async function updateInquiryStatus(
    id: string,
    status: "New" | "Contacted" | "Scheduled"
  ) {
    const res = await fetch(`/api/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setInquiries((prev) =>
        prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
      );
      showToast(`Inquiry updated to ${status}`);
    }
  }

  function openNewCompetitionModal() {
    setEditingCompId(null);
    setCompForm({
      title: "",
      level: COMPETITION_LEVELS[1],
      date: "",
      location: "",
      description: "",
      categories: ["Sparring", "Patterns"],
      status: "Open",
    });
    setCompModalOpen(true);
  }

  function openEditCompetitionModal(comp: AdminCompetition) {
    let cats: string[] = [];
    try {
      cats = JSON.parse(comp.categories);
    } catch {
      cats = ["Sparring", "Patterns"];
    }
    setEditingCompId(comp.id);
    setCompForm({
      title: comp.title,
      level: comp.level,
      date: comp.date,
      location: comp.location,
      description: comp.description,
      categories: cats,
      status: comp.status === "Closed" ? "Closed" : "Open",
    });
    setCompModalOpen(true);
  }

  function toggleCompCategory(cat: string) {
    setCompForm((prev) => {
      const exists = prev.categories.includes(cat);
      return {
        ...prev,
        categories: exists
          ? prev.categories.filter((c) => c !== cat)
          : [...prev.categories, cat],
      };
    });
  }

  async function saveCompetition(e: React.FormEvent) {
    e.preventDefault();
    setSavingComp(true);
    try {
      if (editingCompId) {
        const res = await fetch(`/api/competitions/${editingCompId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(compForm),
        });
        if (res.ok) {
          const data = await res.json();
          setCompetitions((prev) =>
            prev.map((c) =>
              c.id === editingCompId ? { ...c, ...data.competition } : c
            )
          );
          showToast("Competition updated");
          setCompModalOpen(false);
        }
      } else {
        const res = await fetch("/api/competitions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(compForm),
        });
        if (res.ok) {
          const data = await res.json();
          setCompetitions((prev) => [
            ...prev,
            { ...data.competition, _count: { registrations: 0 } },
          ]);
          showToast("New competition created");
          setCompModalOpen(false);
        }
      }
    } finally {
      setSavingComp(false);
    }
  }

  async function toggleCompetitionStatus(comp: AdminCompetition) {
    const nextStatus = comp.status === "Open" ? "Closed" : "Open";
    const res = await fetch(`/api/competitions/${comp.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setCompetitions((prev) =>
        prev.map((c) => (c.id === comp.id ? { ...c, status: nextStatus } : c))
      );
      showToast(`Competition marked ${nextStatus}`);
    }
  }

  async function deleteCompetition(id: string) {
    const res = await fetch(`/api/competitions/${id}`, { method: "DELETE" });
    if (res.ok) {
      setCompetitions((prev) => prev.filter((c) => c.id !== id));
      setRegistrations((prev) => prev.filter((r) => r.competition.id !== id));
      showToast("Competition deleted");
    }
  }

  const pendingCount = registrations.filter(
    (r) => r.status === "Pending"
  ).length;
  const newInquiriesCount = inquiries.filter((i) => i.status === "New").length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="bg-[#111827] text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-2">
            <Shield className="w-3.5 h-3.5" />
            Federation Admin Console
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-wide">
            NTF Management & Operations
          </h1>
          <p className="text-sm text-gray-300 mt-1">
            Signed in as <strong className="text-white">{adminName}</strong>
          </p>
        </div>

        {/* CSV Export Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/api/admin/export?type=members"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1A6B5C] hover:bg-[#2A9D8F] text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <Download className="w-4 h-4" />
            Export Members CSV
          </a>
          <a
            href="/api/admin/export?type=registrations"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D62839] hover:bg-[#E63946] text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <Download className="w-4 h-4" />
            Export Entries CSV
          </a>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Registered Members",
            value: members.length,
            accent: "text-[#1A6B5C]",
          },
          {
            label: "Pending Approvals",
            value: pendingCount,
            accent: "text-amber-600",
          },
          {
            label: "Federation Competitions",
            value: competitions.length,
            accent: "text-[#D62839]",
          },
          {
            label: "New Class Inquiries",
            value: newInquiriesCount,
            accent: "text-[#111827]",
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm"
          >
            <div className={`font-display text-3xl font-extrabold ${kpi.accent}`}>
              {kpi.value}
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 mt-1">
              {kpi.label}
            </div>
          </div>
        ))}
      </div>

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#111827] text-white px-5 py-3 rounded-xl shadow-2xl border border-[#2A9D8F] flex items-center gap-2 text-sm font-semibold">
          <CheckCircle2 className="w-4 h-4 text-[#2A9D8F]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 pb-4">
        {[
          {
            id: "members" as const,
            label: `Members (${members.length})`,
            icon: <Users className="w-4 h-4" />,
          },
          {
            id: "registrations" as const,
            label: `Competition Entries (${registrations.length})`,
            icon: <Trophy className="w-4 h-4" />,
          },
          {
            id: "competitions" as const,
            label: `Manage Competitions (${competitions.length})`,
            icon: <Shield className="w-4 h-4" />,
          },
          {
            id: "inquiries" as const,
            label: `Inquiries (${inquiries.length})`,
            icon: <Building2 className="w-4 h-4" />,
          },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
              tab === t.id
                ? "bg-[#111827] text-white shadow-md"
                : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
            }`}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: MEMBERS TABLE */}
      {tab === "members" && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-gray-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={memberSearch}
                onChange={(e) => setMemberSearch(e.target.value)}
                placeholder="Search name, Member ID, email..."
                className="w-full pl-10 pr-3 py-2 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
              />
            </div>

            <select
              value={beltFilter}
              onChange={(e) => setBeltFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-gray-300 text-sm bg-white"
            >
              <option value="All">All Belt Ranks</option>
              {BELT_RANKS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            <select
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-gray-300 text-sm bg-white"
            >
              <option value="All">All Genders</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>

            <select
              value={trainingFilter}
              onChange={(e) => setTrainingFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-gray-300 text-sm bg-white"
            >
              <option value="All">All Training Types</option>
              {TRAINING_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-600">
                <tr>
                  <th className="px-5 py-3.5">Member</th>
                  <th className="px-5 py-3.5">Contact</th>
                  <th className="px-5 py-3.5">Belt Rank</th>
                  <th className="px-5 py-3.5">Training & Disciplines</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredMembers.map((m) => {
                  let discs: string[] = [];
                  try {
                    discs = JSON.parse(m.disciplines);
                  } catch {
                    discs = [];
                  }
                  return (
                    <tr key={m.id} className="hover:bg-gray-50/70">
                      <td className="px-5 py-4">
                        <div className="font-bold text-gray-900">
                          {m.fullName}
                        </div>
                        <div className="text-xs font-semibold text-[#1A6B5C]">
                          {m.memberId} • {m.gender} ({m.dobOrAge})
                        </div>
                      </td>
                      <td className="px-5 py-4 text-xs text-gray-600">
                        <div className="font-medium text-gray-900">{m.email}</div>
                        <div>{m.phone}</div>
                      </td>
                      <td className="px-5 py-4">
                        <select
                          value={m.beltRank}
                          onChange={(e) =>
                            updateMember(m.id, { beltRank: e.target.value })
                          }
                          className="px-2.5 py-1.5 rounded-lg border border-gray-300 text-xs font-semibold bg-white"
                        >
                          {BELT_RANKS.map((b) => (
                            <option key={b} value={b}>
                              {b}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-5 py-4">
                        <div className="text-xs font-bold text-gray-800 mb-1">
                          {m.trainingType}
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {discs.map((d) => (
                            <span
                              key={d}
                              className="px-2 py-0.5 rounded bg-gray-100 text-gray-700 text-[11px]"
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <button
                          type="button"
                          onClick={() =>
                            updateMember(m.id, {
                              status:
                                m.status === "Active" ? "Inactive" : "Active",
                            })
                          }
                          className={`px-3 py-1 rounded-full text-xs font-bold border cursor-pointer transition-colors ${
                            m.status === "Active"
                              ? "bg-[#1A6B5C]/15 text-[#1A6B5C] border-[#1A6B5C]/30"
                              : "bg-[#D62839]/15 text-[#D62839] border-[#D62839]/30"
                          }`}
                        >
                          {m.status}
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {filteredMembers.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-10 text-center text-gray-500"
                    >
                      No members match your filter criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: COMPETITION REGISTRATIONS */}
      {tab === "registrations" && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-gray-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <select
              value={regLevelFilter}
              onChange={(e) => setRegLevelFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-gray-300 text-sm bg-white"
            >
              <option value="All">All Championship Levels</option>
              {COMPETITION_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>

            <select
              value={regEventFilter}
              onChange={(e) => setRegEventFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-gray-300 text-sm bg-white"
            >
              <option value="All">All Event Categories</option>
              {EVENT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <select
              value={regStatusFilter}
              onChange={(e) => setRegStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-gray-300 text-sm bg-white"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-600">
                <tr>
                  <th className="px-5 py-3.5">Athlete</th>
                  <th className="px-5 py-3.5">Competition</th>
                  <th className="px-5 py-3.5">Event & Division</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredRegistrations.map((reg) => (
                  <tr key={reg.id} className="hover:bg-gray-50/70">
                    <td className="px-5 py-4">
                      <div className="font-bold text-gray-900">
                        {reg.user.fullName}
                      </div>
                      <div className="text-xs text-gray-500">
                        {reg.user.memberId} • {reg.user.beltRank} •{" "}
                        {reg.user.phone}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-semibold text-gray-900">
                        {reg.competition.title}
                      </div>
                      <div className="text-xs text-[#D62839] font-semibold">
                        {reg.competition.level} ({reg.competition.date})
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-bold text-[#1A6B5C]">
                        {reg.eventCategory}
                      </div>
                      <div className="text-xs text-gray-600">
                        {reg.weightAgeGroup}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${
                          reg.status === "Approved"
                            ? "bg-[#1A6B5C]/15 text-[#1A6B5C] border-[#1A6B5C]/30"
                            : reg.status === "Rejected"
                            ? "bg-[#D62839]/15 text-[#D62839] border-[#D62839]/30"
                            : "bg-amber-500/15 text-amber-800 border-amber-400/40"
                        }`}
                      >
                        {reg.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            updateRegistrationStatus(reg.id, "Approved")
                          }
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1A6B5C] hover:bg-[#2A9D8F] text-white text-xs font-bold cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateRegistrationStatus(reg.id, "Rejected")
                          }
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#D62839] hover:bg-[#E63946] text-white text-xs font-bold cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredRegistrations.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-10 text-center text-gray-500"
                    >
                      No competition entries match your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: MANAGE COMPETITIONS */}
      {tab === "competitions" && (
        <div className="space-y-5">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={openNewCompetitionModal}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D62839] hover:bg-[#E63946] text-white text-xs font-bold uppercase tracking-wider shadow-md cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Create Competition
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {competitions.map((comp) => {
              let cats: string[] = [];
              try {
                cats = JSON.parse(comp.categories);
              } catch {
                cats = [];
              }
              return (
                <div
                  key={comp.id}
                  className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-1 rounded-md bg-[#D62839]/10 text-[#D62839] text-xs font-bold uppercase">
                        {comp.level}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase ${
                          comp.status === "Open"
                            ? "bg-[#1A6B5C]/10 text-[#1A6B5C]"
                            : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {comp.status}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-extrabold text-[#111827]">
                      {comp.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      {comp.date} • {comp.location}
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                      {comp.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {cats.map((c) => (
                        <span
                          key={c}
                          className="px-2 py-0.5 rounded bg-gray-100 text-gray-700 text-[11px] font-medium"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-gray-500">
                      {comp._count?.registrations ?? 0} registrations
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleCompetitionStatus(comp)}
                        className="px-3 py-1.5 rounded-lg border border-gray-300 text-xs font-bold text-gray-700 hover:bg-gray-100 cursor-pointer"
                      >
                        {comp.status === "Open" ? "Close Event" : "Reopen"}
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditCompetitionModal(comp)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1A6B5C] text-white text-xs font-bold cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCompetition(comp.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 text-[#D62839] hover:bg-[#D62839] hover:text-white text-xs font-bold cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: TRAINING INQUIRIES */}
      {tab === "inquiries" && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-600">
              <tr>
                <th className="px-5 py-3.5">Organization / Resident</th>
                <th className="px-5 py-3.5">Program Type</th>
                <th className="px-5 py-3.5">Contact & Schedule</th>
                <th className="px-5 py-3.5">Message</th>
                <th className="px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {inquiries.map((inq) => (
                <tr key={inq.id} className="hover:bg-gray-50/70">
                  <td className="px-5 py-4">
                    <div className="font-bold text-gray-900">
                      {inq.organizationName}
                    </div>
                    <div className="text-xs text-gray-500">
                      Attn: {inq.contactPerson}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="px-2.5 py-1 rounded-md bg-[#1A6B5C]/10 text-[#1A6B5C] text-xs font-bold">
                      {inq.programType}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-xs text-gray-600">
                    <div className="font-semibold text-gray-900">{inq.phone}</div>
                    <div>{inq.email}</div>
                    <div className="text-[#D62839] font-medium mt-0.5">
                      {inq.preferredSchedule}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-xs text-gray-700 max-w-xs">
                    {inq.message}
                  </td>
                  <td className="px-5 py-4">
                    <select
                      value={inq.status}
                      onChange={(e) =>
                        updateInquiryStatus(
                          inq.id,
                          e.target.value as "New" | "Contacted" | "Scheduled"
                        )
                      }
                      className="px-3 py-1.5 rounded-lg border border-gray-300 text-xs font-bold bg-white"
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Scheduled">Scheduled</option>
                    </select>
                  </td>
                </tr>
              ))}
              {inquiries.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-10 text-center text-gray-500"
                  >
                    No training inquiries submitted yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* CREATE / EDIT COMPETITION MODAL */}
      <AnimatePresence>
        {compModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCompModalOpen(false)}
            className="fixed inset-0 z-50 bg-[#111827]/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-gray-200 max-h-[90vh] overflow-y-auto"
            >
              <div className="bg-[#111827] text-white p-6 flex items-center justify-between">
                <h3 className="font-display text-2xl font-extrabold uppercase">
                  {editingCompId ? "Edit Competition" : "Create Competition"}
                </h3>
                <button
                  onClick={() => setCompModalOpen(false)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={saveCompetition} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Competition Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={compForm.title}
                    onChange={(e) =>
                      setCompForm({ ...compForm, title: e.target.value })
                    }
                    placeholder="e.g., NTF State Championship 2027"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Championship Level *
                    </label>
                    <select
                      value={compForm.level}
                      onChange={(e) =>
                        setCompForm({ ...compForm, level: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm bg-white"
                    >
                      {COMPETITION_LEVELS.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Event Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={compForm.date}
                      onChange={(e) =>
                        setCompForm({ ...compForm, date: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Location / Venue *
                    </label>
                    <input
                      type="text"
                      required
                      value={compForm.location}
                      onChange={(e) =>
                        setCompForm({ ...compForm, location: e.target.value })
                      }
                      placeholder="Indoor Stadium, City"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Status
                    </label>
                    <select
                      value={compForm.status}
                      onChange={(e) =>
                        setCompForm({
                          ...compForm,
                          status:
                            e.target.value === "Closed" ? "Closed" : "Open",
                        })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm bg-white"
                    >
                      <option value="Open">Open</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={compForm.description}
                    onChange={(e) =>
                      setCompForm({ ...compForm, description: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    Available Categories
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {EVENT_CATEGORIES.map((cat) => {
                      const active = compForm.categories.includes(cat);
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => toggleCompCategory(cat)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                            active
                              ? "bg-[#1A6B5C] text-white border-[#1A6B5C]"
                              : "bg-gray-50 text-gray-700 border-gray-300"
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-3 flex justify-end gap-3 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setCompModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-100 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingComp}
                    className="px-6 py-2.5 rounded-xl bg-[#D62839] hover:bg-[#E63946] text-white text-sm font-bold uppercase tracking-wider cursor-pointer disabled:opacity-60"
                  >
                    {savingComp ? "Saving..." : "Save Competition"}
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
