import { NextResponse, connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seed";

export async function GET() {
  await connection();
  try {
    await ensureSeeded();
    const competitions = await prisma.competition.findMany({
      orderBy: { date: "asc" },
      include: {
        _count: {
          select: { registrations: true },
        },
      },
    });
    return NextResponse.json({ competitions });
  } catch (error) {
    console.error("Competitions GET error:", error);
    return NextResponse.json(
      { error: "Failed to load competitions." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }

    const body = await request.json();
    const title = String(body.title ?? "").trim();
    const level = String(body.level ?? "").trim();
    const date = String(body.date ?? "").trim();
    const location = String(body.location ?? "").trim();
    const description = String(body.description ?? "").trim();
    const status = body.status === "Closed" ? "Closed" : "Open";
    const categories = Array.isArray(body.categories)
      ? body.categories.map((c: unknown) => String(c))
      : ["Sparring", "Patterns"];

    if (!title || !level || !date || !location) {
      return NextResponse.json(
        { error: "Title, level, date, and location are required." },
        { status: 400 }
      );
    }

    const competition = await prisma.competition.create({
      data: {
        title,
        level,
        date,
        location,
        description:
          description ||
          `${level} competition organized by National Taekwon-Do Federation.`,
        categories: JSON.stringify(categories),
        status,
      },
    });

    return NextResponse.json({ competition }, { status: 201 });
  } catch (error) {
    console.error("Competitions POST error:", error);
    return NextResponse.json(
      { error: "Failed to create competition." },
      { status: 500 }
    );
  }
}
