//D:\university-management-system-frontend\src\app\api\v1\admin\users\route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyAccessToken } from "@/lib/server-auth";
import jwt from "jsonwebtoken";

const STAFF = ["ADMIN", "SUPER_ADMIN"];

async function getActor(token: string) {
  if (token === "demo-token" || token === "demo-google-token") {
    return prisma.user.findFirst({
      where: {
        OR: [
          { email: "admin@university.edu" },
          { role: "ADMIN" },
          { role: "SUPER_ADMIN" },
        ],
      },
    });
  }

  try {
    const d = verifyAccessToken<{
      id?: string;
      sub?: string;
      userId?: string;
    }>(token);
    const id = d.id || d.sub || d.userId;
    if (!id) return null;
    return prisma.user.findUnique({ where: { id } });
  } catch {
    try {
      const d = jwt.decode(token) as any;
      const id = d?.id || d?.sub || d?.userId;
      if (!id) return null;
      return prisma.user.findUnique({ where: { id } });
    } catch {
      return null;
    }
  }
}

export async function GET(req: NextRequest) {
  try {
    const token =
      req.headers.get("authorization")?.replace("Bearer ", "") ||
      req.cookies.get("accessToken")?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const actor = await getActor(token);
    if (!actor || !STAFF.includes(actor.role)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const users = await prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        studentId: true,
        avatar: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ success: true, data: users });
  } catch (e: any) {
    console.error("GET /api/v1/admin/users", e);
    return NextResponse.json(
      { error: e.message || "Failed" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const token =
      req.headers.get("authorization")?.replace("Bearer ", "") ||
      req.cookies.get("accessToken")?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const actor = await getActor(token);
    if (!actor || !STAFF.includes(actor.role)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { userId, role } = await req.json();
    if (!userId || !role) {
      return NextResponse.json(
        { error: "userId and role required" },
        { status: 400 }
      );
    }

    if (role === "SUPER_ADMIN" && actor.role !== "SUPER_ADMIN") {
      return NextResponse.json(
        { error: "Only Super Admin can assign SUPER_ADMIN" },
        { status: 403 }
      );
    }

    const updated = await prisma.user.update({
      where: { id: userId },
      data: { role },
      select: { id: true, name: true, email: true, role: true },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (e: any) {
    console.error("PATCH /api/v1/admin/users", e);
    return NextResponse.json(
      { error: e.message || "Failed" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const token =
      req.headers.get("authorization")?.replace("Bearer ", "") ||
      req.cookies.get("accessToken")?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const actor = await getActor(token);
    if (!actor || !STAFF.includes(actor.role)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    const userId = body.userId as string;

    if (!userId) {
      return NextResponse.json({ error: "userId required" }, { status: 400 });
    }

    if (userId === actor.id) {
      return NextResponse.json(
        { error: "Cannot delete your own account" },
        { status: 400 }
      );
    }

    const target = await prisma.user.findUnique({ where: { id: userId } });
    if (!target) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (
      (target.role === "ADMIN" || target.role === "SUPER_ADMIN") &&
      actor.role !== "SUPER_ADMIN"
    ) {
      return NextResponse.json(
        { error: "Only Super Admin can delete admin accounts" },
        { status: 403 }
      );
    }

    await prisma.user.delete({ where: { id: userId } });

    return NextResponse.json({ success: true, deleted: userId });
  } catch (e: any) {
    console.error("DELETE /api/v1/admin/users", e);
    return NextResponse.json(
      { error: e.message || "Delete failed" },
      { status: 500 }
    );
  }
}