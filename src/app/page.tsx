import React, { Suspense } from "react";
import { connection } from "next/server";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  LandingPageClient,
  type PublicCompetition,
} from "@/components/LandingPageClient";
import { prisma } from "@/lib/prisma";
import { ensureSeeded } from "@/lib/seed";

const FALLBACK_COMPETITIONS: PublicCompetition[] = [
  {
    id: "fallback-district",
    title: "Bangalore District ITF Open Championship 2027",
    level: "District Level",
    date: "2027-01-24",
    location: "Koramangala Indoor Stadium, Bangalore",
    description:
      "Annual district-level sparring, patterns, and weapon showcase for white to black belt divisions.",
    categories: JSON.stringify([
      "Sparring",
      "Patterns",
      "Stick Fighting",
      "Sword/Nunchaku",
    ]),
    status: "Open",
    _count: { registrations: 0 },
  },
  {
    id: "fallback-state",
    title: "Karnataka & Tamil Nadu State Taekwon-Do Cup 2027",
    level: "State Level",
    date: "2027-03-14",
    location: "Dindigul Sports Complex, Madurai Road",
    description:
      "Official state ranking tournament featuring ITF Matsogi, Tul, and Special Technique divisions.",
    categories: JSON.stringify([
      "Sparring",
      "Patterns",
      "Special Technique",
      "Power Breaking",
    ]),
    status: "Open",
    _count: { registrations: 0 },
  },
  {
    id: "fallback-national",
    title: "National Taekwon-Do Federation Championship 2027",
    level: "National Level",
    date: "2027-08-22",
    location: "Kanteerava Indoor Stadium, Bangalore",
    description:
      "India's premier ITF national championship and selection trial for the ITF UK International Squad.",
    categories: JSON.stringify([
      "Sparring",
      "Patterns",
      "Stick Fighting",
      "Sword/Nunchaku",
    ]),
    status: "Open",
    _count: { registrations: 0 },
  },
];

async function HomeContent() {
  await connection();
  let competitions: PublicCompetition[] = FALLBACK_COMPETITIONS;

  try {
    await ensureSeeded();
    competitions = await prisma.competition.findMany({
      where: { status: "Open" },
      orderBy: { date: "asc" },
      include: {
        _count: {
          select: { registrations: true },
        },
      },
    });
  } catch (err) {
    console.error("HomeContent database fallback activated:", err);
  }

  return <LandingPageClient competitions={competitions} />;
}

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center bg-[#111827] text-white font-display text-2xl tracking-wider uppercase">
              Loading National Taekwon-Do Federation...
            </div>
          }
        >
          <HomeContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
