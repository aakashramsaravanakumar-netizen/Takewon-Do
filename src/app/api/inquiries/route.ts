import { NextResponse, connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seed";

export async function GET() {
  await connection();
  try {
    await ensureSeeded();
    const user = await getCurrentUser();
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }

    const inquiries = await prisma.trainingInquiry.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ inquiries });
  } catch (error) {
    console.error("Inquiries GET error:", error);
    return NextResponse.json(
      { error: "Failed to load inquiries." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const organizationName = String(body.organizationName ?? "").trim();
    const contactPerson = String(body.contactPerson ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const email = String(body.email ?? "").trim();
    const programType = String(body.programType ?? "").trim();
    const preferredSchedule = String(body.preferredSchedule ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!organizationName || !contactPerson || !phone || !programType) {
      return NextResponse.json(
        {
          error:
            "Organization/resident name, contact person, phone, and program type are required.",
        },
        { status: 400 }
      );
    }

    const inquiry = await prisma.trainingInquiry.create({
      data: {
        organizationName,
        contactPerson,
        phone,
        email: email || "Not provided",
        programType,
        preferredSchedule: preferredSchedule || "Flexible",
        message: message || "Requesting instructor proposal & schedule.",
        status: "New",
      },
    });

    return NextResponse.json({ inquiry }, { status: 201 });
  } catch (error) {
    console.error("Inquiry POST error:", error);
    return NextResponse.json(
      { error: "Failed to submit inquiry." },
      { status: 500 }
    );
  }
}
