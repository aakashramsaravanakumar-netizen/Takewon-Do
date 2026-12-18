import { NextResponse } from "next/server";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

function csvEscape(value: unknown): string {
  const str = String(value ?? "");
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function GET(request: Request) {
  await connection();
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") === "registrations" ? "registrations" : "members";

    if (type === "registrations") {
      const registrations = await prisma.competitionRegistration.findMany({
        orderBy: { createdAt: "desc" },
        include: {
          user: {
            select: {
              memberId: true,
              fullName: true,
              email: true,
              phone: true,
              beltRank: true,
              gender: true,
            },
          },
          competition: true,
        },
      });

      const headers = [
        "Registration ID",
        "Member ID",
        "Member Name",
        "Email",
        "Phone",
        "Belt Rank",
        "Gender",
        "Competition Title",
        "Competition Level",
        "Competition Date",
        "Event Category",
        "Weight / Age Group",
        "Status",
        "Submitted At",
      ];

      const rows = registrations.map((r) => [
        r.id,
        r.user.memberId,
        r.user.fullName,
        r.user.email,
        r.user.phone,
        r.user.beltRank,
        r.user.gender,
        r.competition.title,
        r.competition.level,
        r.competition.date,
        r.eventCategory,
        r.weightAgeGroup,
        r.status,
        r.createdAt.toISOString(),
      ]);

      const csv = [headers, ...rows]
        .map((row) => row.map(csvEscape).join(","))
        .join("\r\n");

      return new NextResponse(csv, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="ntf-competition-registrations.csv"`,
        },
      });
    }

    const members = await prisma.user.findMany({
      where: { role: "member" },
      orderBy: { createdAt: "desc" },
    });

    const headers = [
      "Member ID",
      "Full Name",
      "DOB / Age",
      "Gender",
      "Phone",
      "Email",
      "Address",
      "Belt Rank",
      "Training Type",
      "Disciplines",
      "Status",
      "Joined At",
    ];

    const rows = members.map((m) => [
      m.memberId,
      m.fullName,
      m.dobOrAge,
      m.gender,
      m.phone,
      m.email,
      m.address,
      m.beltRank,
      m.trainingType,
      m.disciplines,
      m.status,
      m.createdAt.toISOString(),
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map(csvEscape).join(","))
      .join("\r\n");

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="ntf-members.csv"`,
      },
    });
  } catch (error) {
    console.error("CSV export error:", error);
    return NextResponse.json(
      { error: "Failed to generate CSV export." },
      { status: 500 }
    );
  }
}
