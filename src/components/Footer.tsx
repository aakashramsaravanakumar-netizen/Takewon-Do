import React from "react";
import Link from "next/link";
import { Phone, Mail, Globe, MapPin, Share2 } from "lucide-react";
import { NtfLogo } from "./NtfLogo";
import { NTF_CONTACT } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-[#111827] text-gray-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & Affiliation */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3.5">
              <NtfLogo size={54} />
              <div>
                <h3 className="font-display text-2xl font-extrabold tracking-wide text-white">
                  NATIONAL TAEKWON-DO FEDERATION
                </h3>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#2A9D8F]">
                  ITF UK MO#466 • Regn#595
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xl">
              {NTF_CONTACT.affiliation}. Dedicated to teaching authentic
              Taekwon-Do, weapons mastery, self-defence, and yoga across
              Bangalore, Karnataka, Dindigul, and globally for over 35 years.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-amber-300 font-medium">
              <span>&ldquo;I shall be a Champion of freedom and justice.&rdquo;</span>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-bold tracking-wider uppercase text-white border-b border-[#1A6B5C] pb-2 inline-block">
              Headquarters & Contact
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#2A9D8F] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  {NTF_CONTACT.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="block hover:text-white transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E63946] shrink-0" />
                <a
                  href={`mailto:${NTF_CONTACT.email}`}
                  className="hover:text-white transition-colors"
                >
                  {NTF_CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#2A9D8F] shrink-0" />
                <span>{NTF_CONTACT.website}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Share2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Facebook: {NTF_CONTACT.facebook}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E63946] shrink-0 mt-0.5" />
                <span className="text-gray-400 leading-relaxed">
                  {NTF_CONTACT.address}
                </span>
              </li>
            </ul>
          </div>

          {/* Quick Portal Links */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-bold tracking-wider uppercase text-white border-b border-[#D62839] pb-2 inline-block">
              Member & Admin Portal
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/register"
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D62839]" />
                  Online Member Registration
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2A9D8F]" />
                  Member & Admin Login
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2A9D8F]" />
                  Competition Entries Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  Federation Admin Management
                </Link>
              </li>
              <li>
                <Link
                  href="/#programs"
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
                  School & Apartment Inquiry
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>
            © 2026 National Taekwon-Do Federation (NTF).
            All rights reserved.
          </p>
          <p className="text-gray-400">
            Courtesy • Integrity • Perseverance • Self-Control • Indomitable
            Spirit
          </p>
        </div>
      </div>
    </footer>
  );
}
