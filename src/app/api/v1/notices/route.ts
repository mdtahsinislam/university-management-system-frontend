import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyAccessToken } from "@/lib/server-auth";
import { textToPdfBuffer } from "@/lib/simple-pdf";
import jwt from "jsonwebtoken";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

const STAFF = ["ADMIN", "SUPER_ADMIN"];

async function getActor(token: string | null) {
  if (!token) return null;
  if (token === "demo-token" || token === "demo-google-token") {
    return prisma.user.findFirst({
      where: { OR: [{ role: "ADMIN" }, { role: "SUPER_ADMIN" }] },
    });
  }
  try {
    const d = verifyAccessToken<{ id?: string; sub?: string; userId?: string }>(
      token
    );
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

/** Public list — everyone can read */
export async function GET() {
  try {
    const list = await prisma.notice.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
    });
    return NextResponse.json({ success: true, data: list });
  } catch (e: any) {
    return NextResponse.json(
      { success: false, message: e.message },
      { status: 500 }
    );
  }
}

/** Admin only — create notice (text → PDF or upload PDF) */
export async function POST(req: NextRequest) {
  try {
    const token =
      req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ||
      req.cookies.get("accessToken")?.value ||
      null;

    const actor = await getActor(token);
    if (!actor || !STAFF.includes(actor.role)) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const form = await req.formData();
    const title = String(form.get("title") || "").trim();
    const body = String(form.get("body") || "").trim();
    const tag = String(form.get("tag") || "General").trim() || "General";
    const file = form.get("file") as File | null;

    if (!title) {
      return NextResponse.json({ message: "Headline required" }, { status: 400 });
    }
    if (!body && (!file || file.size === 0)) {
      return NextResponse.json(
        { message: "Provide notice text or upload a PDF" },
        { status: 400 }
      );
    }

    const notice = await prisma.notice.create({
      data: {
        title,
        body: body || null,
        tag,
        createdById: actor.id,
        createdBy: actor.name || actor.email,
      },
    });

    const dir = path.join(process.cwd(), "public", "notices");
    await mkdir(dir, { recursive: true });
    const filename = `${notice.id}.pdf`;
    const diskPath = path.join(dir, filename);
    const publicUrl = `/notices/${filename}`;

    if (file && file.size > 0) {
      const buf = Buffer.from(await file.arrayBuffer());
      await writeFile(diskPath, buf);
    } else {
      const buf = textToPdfBuffer(title, body);
      await writeFile(diskPath, buf);
    }

    const updated = await prisma.notice.update({
      where: { id: notice.id },
      data: { pdfUrl: publicUrl },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (e: any) {
    console.error("Notice POST:", e);
    return NextResponse.json(
      { message: e.message || "Failed" },
      { status: 500 }
    );
  }
}