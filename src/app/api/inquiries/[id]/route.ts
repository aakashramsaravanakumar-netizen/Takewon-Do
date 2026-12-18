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

    if (!["New", "Contacted", "Scheduled"].includes(status)) {
      return NextResponse.json({ error: "Invalid inquiry status." }, { status: 400 });
    }

    const inquiry = await prisma.trainingInquiry.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({ inquiry });
  } catch (error) {
    console.error("Inquiry PATCH error:", error);
    return NextResponse.json(
      { error: "Failed to update inquiry status." },
      { status: 500 }
    );
  }
}
