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

    const data: Record<string, unknown> = {};
    if (body.title !== undefined) data.title = String(body.title).trim();
    if (body.level !== undefined) data.level = String(body.level).trim();
    if (body.date !== undefined) data.date = String(body.date).trim();
    if (body.location !== undefined) data.location = String(body.location).trim();
    if (body.description !== undefined)
      data.description = String(body.description).trim();
    if (body.status === "Open" || body.status === "Closed")
      data.status = body.status;
    if (Array.isArray(body.categories))
      data.categories = JSON.stringify(body.categories.map(String));

    const competition = await prisma.competition.update({
      where: { id },
      data,
    });

    return NextResponse.json({ competition });
  } catch (error) {
    console.error("Competition PATCH error:", error);
    return NextResponse.json(
      { error: "Failed to update competition." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }

    const { id } = await params;
    await prisma.competition.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Competition DELETE error:", error);
    return NextResponse.json(
      { error: "Failed to delete competition." },
      { status: 500 }
    );
  }
}
