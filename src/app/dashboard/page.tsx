import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MemberDashboardClient } from "@/components/MemberDashboardClient";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ensureSeeded } from "@/lib/seed";

async function DashboardContent({
  searchParams,
}: {
  searchParams: Promise<{ competition?: string }>;
}) {
  await ensureSeeded();
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?next=/dashboard");
  }

  const resolvedParams = await searchParams;

  const [competitions, registrations] = await Promise.all([
    prisma.competition.findMany({
      orderBy: { date: "asc" },
    }),
    prisma.competitionRegistration.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      include: { competition: true },
    }),
  ]);

  const serializedRegistrations = registrations.map((r) => ({
    ...r,
    createdAt: r.createdAt.toISOString(),
  }));

  return (
    <MemberDashboardClient
      user={user}
      initialCompetitions={competitions}
      initialRegistrations={serializedRegistrations}
      preselectedCompetitionId={resolvedParams.competition}
    />
  );
}

export default function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ competition?: string }>;
}) {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50">
        <Suspense
          fallback={
            <div className="max-w-7xl mx-auto px-4 py-16 text-center text-gray-500">
              Loading Member Dashboard...
            </div>
          }
        >
          <DashboardContent searchParams={searchParams} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
