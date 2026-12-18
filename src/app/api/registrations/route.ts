import { NextResponse, connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seed";

export async function GET(request: Request) {
  await connection();
  try {
    await ensureSeeded();
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const scope = searchParams.get("scope");

    if (user.role === "admin" && scope === "all") {
      const level = searchParams.get("level");
      const status = searchParams.get("status");

      const registrations = await prisma.competitionRegistration.findMany({
        where: {
          ...(status && status !== "All" ? { status } : {}),
          ...(level && level !== "All"
            ? { competition: { level } }
            : {}),
        },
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
          competition: true,
        },
      });
      return NextResponse.json({ registrations });
    }

    const registrations = await prisma.competitionRegistration.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      include: {
        competition: true,
      },
    });

    return NextResponse.json({ registrations });
  } catch (error) {
    console.error("Registrations GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch competition registrations." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }

    const body = await request.json();
    const competitionId = String(body.competitionId ?? "").trim();
    const eventCategory = String(body.eventCategory ?? "").trim();
    const weightAgeGroup = String(body.weightAgeGroup ?? "").trim();
    const notes = body.notes ? String(body.notes).trim() : null;

    if (!competitionId || !eventCategory || !weightAgeGroup) {
      return NextResponse.json(
        {
          error:
            "Competition, event category, and weight/age group are required.",
        },
        { status: 400 }
      );
    }

    const competition = await prisma.competition.findUnique({
      where: { id: competitionId },
    });
    if (!competition) {
      return NextResponse.json(
        { error: "Competition not found." },
        { status: 404 }
      );
    }
    if (competition.status !== "Open") {
      return NextResponse.json(
        { error: "Registrations for this competition are currently closed." },
        { status: 400 }
      );
    }

    const existing = await prisma.competitionRegistration.findUnique({
      where: {
        userId_competitionId_eventCategory: {
          userId: user.id,
          competitionId,
          eventCategory,
        },
      },
    });
    if (existing) {
      return NextResponse.json(
        {
          error: `You have already registered for ${eventCategory} in this competition.`,
        },
        { status: 409 }
      );
    }

    const registration = await prisma.competitionRegistration.create({
      data: {
        userId: user.id,
        competitionId,
        eventCategory,
        weightAgeGroup,
        notes,
        status: "Pending",
      },
      include: {
        competition: true,
      },
    });

    return NextResponse.json({ registration }, { status: 201 });
  } catch (error) {
    console.error("Registration POST error:", error);
    return NextResponse.json(
      { error: "Failed to submit competition registration." },
      { status: 500 }
    );
  }
}
