"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { LogIn, Shield, UserCheck, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { NtfLogo } from "@/components/NtfLogo";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submitCredentials(loginEmail: string, loginPassword: string) {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials.");
        setLoading(false);
        return;
      }

      if (nextPath && nextPath.startsWith("/")) {
        router.push(nextPath);
      } else if (data.user?.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/dashboard");
      }
      router.refresh();
    } catch {
      setError("Network error while signing in.");
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    submitCredentials(email, password);
  }

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden"
      >
        <div className="bg-[#111827] text-white p-7 text-center border-b-4 border-[#1A6B5C]">
          <div className="flex justify-center mb-3">
            <NtfLogo size={64} />
          </div>
          <h1 className="font-display text-3xl font-extrabold uppercase tracking-wide">
            NTF Portal Login
          </h1>
          <p className="text-xs text-gray-300 mt-1">
            Access your Member Dashboard or Federation Admin Console
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
          {error && (
            <div className="p-3.5 rounded-xl bg-[#D62839]/10 border border-[#D62839]/30 text-[#D62839] text-sm font-semibold">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="member@example.com"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A6B5C]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#1A6B5C] hover:bg-[#2A9D8F] text-white font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#1A6B5C]/25 transition-all disabled:opacity-60 cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            {loading ? "Signing In..." : "Sign In to Portal"}
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-center text-xs text-gray-600">
            New to National Taekwon-Do Federation?{" "}
            <Link
              href="/register"
              className="text-[#D62839] font-bold hover:underline"
            >
              Join / Register Now
            </Link>
          </p>

          {/* Quick Demo Access */}
          <div className="pt-5 border-t border-gray-200 space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-widest text-gray-500 text-center">
              Quick Demo Credentials
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={loading}
                onClick={() => {
                  setEmail("arjun.k@example.com");
                  setPassword("Member@2026");
                  submitCredentials("arjun.k@example.com", "Member@2026");
                }}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-gray-100 hover:bg-[#1A6B5C]/10 border border-gray-200 text-xs font-bold text-gray-800 transition-colors cursor-pointer"
              >
                <UserCheck className="w-4 h-4 text-[#1A6B5C]" />
                Demo Member
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={() => {
                  setEmail("admin@ntforq.in");
                  setPassword("NtfAdmin@2026");
                  submitCredentials("admin@ntforq.in", "NtfAdmin@2026");
                }}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-xs font-bold text-amber-900 transition-colors cursor-pointer"
              >
                <Shield className="w-4 h-4 text-amber-700" />
                Demo Admin
              </button>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50 bg-light-grid">
        <Suspense
          fallback={
            <div className="max-w-lg mx-auto px-4 py-16 text-center text-gray-500">
              Loading login...
            </div>
          }
        >
          <LoginFormContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
