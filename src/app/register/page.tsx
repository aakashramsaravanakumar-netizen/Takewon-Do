"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, UserPlus, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { NtfLogo } from "@/components/NtfLogo";
import { BELT_RANKS, DISCIPLINE_NAMES, TRAINING_TYPES } from "@/lib/constants";

function RegisterFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselected = searchParams.get("discipline");

  const initialDisciplines =
    preselected &&
    (DISCIPLINE_NAMES as readonly string[]).includes(preselected) &&
    preselected !== "Martial Arts"
      ? ["Martial Arts", preselected]
      : ["Martial Arts"];

  const [form, setForm] = useState({
    fullName: "",
    dobOrAge: "",
    gender: "Male",
    phone: "",
    email: "",
    password: "",
    address: "",
    beltRank: "White Belt",
    trainingType: "Regular Class",
    disciplines: initialDisciplines,
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [createdMemberId, setCreatedMemberId] = useState("");

  function toggleDiscipline(name: string) {
    setForm((prev) => {
      const exists = prev.disciplines.includes(name);
      return {
        ...prev,
        disciplines: exists
          ? prev.disciplines.filter((d) => d !== name)
          : [...prev.disciplines, name],
      };
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (form.disciplines.length === 0) {
      setError("Please select at least one preferred discipline.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Registration failed.");
        setSubmitting(false);
        return;
      }

      setCreatedMemberId(data.user.memberId);
      setTimeout(() => {
        router.push("/dashboard");
        router.refresh();
      }, 1200);
    } catch {
      setError("Network error during registration. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden"
      >
        <div className="bg-[#111827] text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-4 border-[#D62839]">
          <div className="flex items-center gap-4">
            <NtfLogo size={56} />
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#2A9D8F]">
                Official NTF Enrollment
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-wide">
                Online Member Registration
              </h1>
            </div>
          </div>
          <div className="text-xs text-gray-300 bg-white/5 px-3.5 py-2 rounded-xl border border-white/10">
            Already registered?{" "}
            <Link
              href="/login"
              className="text-amber-300 font-bold hover:underline"
            >
              Sign in here
            </Link>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
          {createdMemberId && (
            <div className="p-4 rounded-2xl bg-[#1A6B5C]/10 border border-[#1A6B5C] text-[#1A6B5C] flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 shrink-0" />
              <div>
                <p className="font-bold text-sm">
                  Welcome to National Taekwon-Do Federation! Your Member ID is{" "}
                  <span className="underline">{createdMemberId}</span>.
                </p>
                <p className="text-xs mt-0.5">
                  Redirecting to your Member Dashboard...
                </p>
              </div>
            </div>
          )}

          {error && (
            <div className="p-4 rounded-xl bg-[#D62839]/10 border border-[#D62839]/30 text-[#D62839] text-sm font-semibold">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Enter full name"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                Date of Birth / Age *
              </label>
              <input
                type="text"
                required
                value={form.dobOrAge}
                onChange={(e) => setForm({ ...form, dobOrAge: e.target.value })}
                placeholder="e.g., 2005-08-14 or 19 Years"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                Gender *
              </label>
              <select
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98XXX XXXXX"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                Password (min 6 chars) *
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Create a secure password"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                Current Belt Rank
              </label>
              <select
                value={form.beltRank}
                onChange={(e) => setForm({ ...form, beltRank: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
              >
                {BELT_RANKS.map((belt) => (
                  <option key={belt} value={belt}>
                    {belt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                Training Type *
              </label>
              <select
                value={form.trainingType}
                onChange={(e) =>
                  setForm({ ...form, trainingType: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
              >
                {TRAINING_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
              Residential / Training Address *
            </label>
            <textarea
              rows={2}
              required
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="Street, Area, City, State"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
              Preferred Discipline(s) *
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {DISCIPLINE_NAMES.map((disc) => {
                const active = form.disciplines.includes(disc);
                return (
                  <button
                    key={disc}
                    type="button"
                    onClick={() => toggleDiscipline(disc)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border-2 text-left flex items-center justify-between transition-all cursor-pointer ${
                      active
                        ? "bg-[#1A6B5C] text-white border-[#1A6B5C] shadow-sm"
                        : "bg-gray-50 text-gray-700 border-gray-200 hover:border-[#1A6B5C]/50"
                    }`}
                  >
                    <span>{disc}</span>
                    {active && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-gray-100">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <ShieldCheck className="w-4 h-4 text-[#1A6B5C]" />
              <span>
                You will receive a unique NTF Member ID upon registration.
              </span>
            </div>
            <button
              type="submit"
              disabled={submitting || Boolean(createdMemberId)}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#D62839] hover:bg-[#E63946] text-white font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#D62839]/25 transition-all disabled:opacity-60 cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              {submitting ? "Creating Membership..." : "Complete Registration"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50 bg-light-grid">
        <Suspense
          fallback={
            <div className="max-w-4xl mx-auto px-4 py-16 text-center text-gray-500">
              Loading registration form...
            </div>
          }
        >
          <RegisterFormContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
