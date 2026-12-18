import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ensureSeeded } from "@/lib/seed";

async function AdminContent() {
  await ensureSeeded();
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?next=/admin");
  }
  if (user.role !== "admin") {
    redirect("/dashboard");
  }

  const [members, competitions, registrations, inquiries] = await Promise.all([
    prisma.user.findMany({
      where: { role: "member" },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        memberId: true,
        fullName: true,
        email: true,
        dobOrAge: true,
        gender: true,
        phone: true,
        address: true,
        beltRank: true,
        trainingType: true,
        disciplines: true,
        status: true,
        createdAt: true,
        _count: { select: { registrations: true } },
      },
    }),
    prisma.competition.findMany({
      orderBy: { date: "asc" },
      include: { _count: { select: { registrations: true } } },
    }),
    prisma.competitionRegistration.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: {
            id: true,
            memberId: true,
            fullName: true,
            email: true,
            phone: true,
            beltRank: true,
            gender: true,
          },
        },
        competition: {
          select: {
            id: true,
            title: true,
            level: true,
            date: true,
          },
        },
      },
    }),
    prisma.trainingInquiry.findMany({
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <AdminDashboardClient
      adminName={user.fullName}
      initialMembers={members.map((m) => ({
        ...m,
        createdAt: m.createdAt.toISOString(),
      }))}
      initialCompetitions={competitions}
      initialRegistrations={registrations.map((r) => ({
        ...r,
        createdAt: r.createdAt.toISOString(),
      }))}
      initialInquiries={inquiries.map((i) => ({
        ...i,
        createdAt: i.createdAt.toISOString(),
      }))}
    />
  );
}

export default function AdminPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50">
        <Suspense
          fallback={
            <div className="max-w-7xl mx-auto px-4 py-16 text-center text-gray-500">
              Loading Federation Admin Console...
            </div>
          }
        >
          <AdminContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
