import React, { Suspense } from "react";
import { connection } from "next/server";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LandingPageClient } from "@/components/LandingPageClient";
import { prisma } from "@/lib/prisma";
import { ensureSeeded } from "@/lib/seed";

async function HomeContent() {
  await connection();
  await ensureSeeded();
  const competitions = await prisma.competition.findMany({
    where: { status: "Open" },
    orderBy: { date: "asc" },
    include: {
      _count: {
        select: { registrations: true },
      },
    },
  });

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
