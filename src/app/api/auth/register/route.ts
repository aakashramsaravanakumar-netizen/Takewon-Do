import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  hashPassword,
  signSessionToken,
  setSessionCookie,
} from "@/lib/auth";
import { ensureSeeded } from "@/lib/seed";

export async function POST(request: Request) {
  try {
    await ensureSeeded();
    const body = await request.json();

    const fullName = String(body.fullName ?? "").trim();
    const dobOrAge = String(body.dobOrAge ?? "").trim();
    const gender = String(body.gender ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");
    const address = String(body.address ?? "").trim();
    const beltRank = String(body.beltRank ?? "White Belt").trim() || "White Belt";
    const trainingType =
      String(body.trainingType ?? "Regular Class").trim() || "Regular Class";
    const disciplines = Array.isArray(body.disciplines)
      ? body.disciplines.map((d: unknown) => String(d))
      : [];

    if (
      !fullName ||
      !dobOrAge ||
      !gender ||
      !phone ||
      !email ||
      !password ||
      !address
    ) {
      return NextResponse.json(
        { error: "Please fill in all required registration fields." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email is already registered." },
        { status: 409 }
      );
    }

    const count = await prisma.user.count();
    const year = new Date().getFullYear();
    let memberId = `NTF-${year}-${String(count + 101).padStart(4, "0")}`;
    const idExists = await prisma.user.findUnique({ where: { memberId } });
    if (idExists) {
      memberId = `NTF-${year}-${Math.floor(1000 + Math.random() * 9000)}`;
    }

    const passwordHash = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        memberId,
        fullName,
        email,
        passwordHash,
        role: "member",
        dobOrAge,
        gender,
        phone,
        address,
        beltRank,
        trainingType,
        disciplines: JSON.stringify(disciplines),
        status: "Active",
      },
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

    const token = await signSessionToken({
      userId: user.id,
      email: user.email,
      role: "member",
      memberId: user.memberId,
      fullName: user.fullName,
    });
    await setSessionCookie(token);

    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Unable to complete registration. Please try again." },
      { status: 500 }
    );
  }
}
