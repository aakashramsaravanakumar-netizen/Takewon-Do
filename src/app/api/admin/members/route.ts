import { NextResponse, connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seed";

export async function GET(request: Request) {
  await connection();
  try {
    await ensureSeeded();
    const user = await getCurrentUser();
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const q = (searchParams.get("q") ?? "").trim().toLowerCase();
    const beltRank = searchParams.get("beltRank");
    const gender = searchParams.get("gender");
    const trainingType = searchParams.get("trainingType");

    const members = await prisma.user.findMany({
      where: {
        role: "member",
        ...(beltRank && beltRank !== "All" ? { beltRank } : {}),
        ...(gender && gender !== "All" ? { gender } : {}),
        ...(trainingType && trainingType !== "All" ? { trainingType } : {}),
      },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        memberId: true,
        fullName: true,
        email: true,
        role: true,
        dobOrAge: true,
        gender: true,
        phone: true,
        address: true,
        beltRank: true,
        trainingType: true,
        disciplines: true,
        status: true,
        createdAt: true,
        _count: {
          select: { registrations: true },
        },
      },
    });

    const filtered = q
      ? members.filter(
          (m) =>
            m.fullName.toLowerCase().includes(q) ||
            m.memberId.toLowerCase().includes(q) ||
            m.email.toLowerCase().includes(q) ||
            m.phone.toLowerCase().includes(q)
        )
      : members;

    return NextResponse.json({ members: filtered });
  } catch (error) {
    console.error("Admin members GET error:", error);
    return NextResponse.json(
      { error: "Failed to load members." },
      { status: 500 }
    );
  }
}
