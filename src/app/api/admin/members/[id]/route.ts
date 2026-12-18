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

    const data: Record<string, string> = {};
    if (body.status === "Active" || body.status === "Inactive") {
      data.status = body.status;
    }
    if (typeof body.beltRank === "string" && body.beltRank.trim()) {
      data.beltRank = body.beltRank.trim();
    }
    if (typeof body.trainingType === "string" && body.trainingType.trim()) {
      data.trainingType = body.trainingType.trim();
    }

    const updated = await prisma.user.update({
      where: { id },
      data,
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
      },
    });

    return NextResponse.json({ member: updated });
  } catch (error) {
    console.error("Admin member PATCH error:", error);
    return NextResponse.json(
      { error: "Failed to update member." },
      { status: 500 }
    );
  }
}
