import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }

    const { id } = await params;
    const body = await request.json();
    const status = String(body.status ?? "");

    if (!["Pending", "Approved", "Rejected"].includes(status)) {
      return NextResponse.json({ error: "Invalid status value." }, { status: 400 });
    }

    const registration = await prisma.competitionRegistration.update({
      where: { id },
      data: { status },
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

    return NextResponse.json({ registration });
  } catch (error) {
    console.error("Registration PATCH error:", error);
    return NextResponse.json(
      { error: "Failed to update registration status." },
      { status: 500 }
    );
  }
}
