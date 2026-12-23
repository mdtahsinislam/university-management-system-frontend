
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyAccessToken } from "@/lib/server-auth";
import { z } from "zod";

export const dynamic = "force-dynamic";

async function getAuthenticatedUser(req: NextRequest) {
  const token =
    req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ||
    req.cookies.get("accessToken")?.value;

  if (!token) return null;

  try {
    const decoded = verifyAccessToken<{
      id?: string;
      sub?: string;
      userId?: string;
    }>(token);

    const userId = decoded.id || decoded.sub || decoded.userId;

    if (!userId) return null;

    return await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true },
    });
  } catch {
    return null;
  }
}

const eventSchema = z.object({
  title: z.string().trim().min(1).max(150),
  description: z.string().max(2000).optional().nullable(),
  category: z.enum([
    "CLASS",
    "EXAM",
    "MEETING",
    "ASSIGNMENT",
    "PERSONAL",
    "OTHER",
  ]),
  startAt: z.string().datetime(),
  endAt: z.string().datetime(),
  allDay: z.boolean().default(false),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/).default("#6366F1"),
}).refine(
  (data) => new Date(data.endAt) >= new Date(data.startAt),
  { message: "End date must be after start date", path: ["endAt"] }
);

// GET: Fetch logged-in user's events
export async function GET(req: NextRequest) {
  try {
    const user = await getAuthenticatedUser(req);

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const events = await prisma.calendarEvent.findMany({
      where: { userId: user.id },
      orderBy: { startAt: "asc" },
    });

    return NextResponse.json({
      success: true,
      data: events,
    });
  } catch (error) {
    console.error("Calendar GET error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to load events" },
      { status: 500 }
    );
  }
}

// POST: Create event
export async function POST(req: NextRequest) {
  try {
    const user = await getAuthenticatedUser(req);

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const parsed = eventSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid event data",
          errors: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const event = await prisma.calendarEvent.create({
      data: {
        ...parsed.data,
        userId: user.id,
      },
    });

    return NextResponse.json(
      { success: true, data: event },
      { status: 201 }
    );
  } catch (error) {
    console.error("Calendar POST error:", error);

    return NextResponse.json(
      { success: false, message: "Could not create event" },
      { status: 500 }
    );
  }
}

// PATCH: Update an existing event
export async function PATCH(req: NextRequest) {
  try {
    const user = await getAuthenticatedUser(req);

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();

    if (typeof body.id !== "string" || !body.id) {
      return NextResponse.json(
        { success: false, message: "Event ID required" },
        { status: 400 }
      );
    }

    const parsed = eventSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: "Invalid event data" },
        { status: 400 }
      );
    }

    const existing = await prisma.calendarEvent.findFirst({
      where: {
        id: body.id,
        userId: user.id,
      },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, message: "Event not found" },
        { status: 404 }
      );
    }

    const event = await prisma.calendarEvent.update({
      where: { id: existing.id },
      data: parsed.data,
    });

    return NextResponse.json({
      success: true,
      data: event,
    });
  } catch (error) {
    console.error("Calendar PATCH error:", error);

    return NextResponse.json(
      { success: false, message: "Could not update event" },
      { status: 500 }
    );
  }
}

// DELETE: Delete an event
export async function DELETE(req: NextRequest) {
  try {
    const user = await getAuthenticatedUser(req);

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const id = req.nextUrl.searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Event ID required" },
        { status: 400 }
      );
    }

    const existing = await prisma.calendarEvent.findFirst({
      where: {
        id,
        userId: user.id,
      },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, message: "Event not found" },
        { status: 404 }
      );
    }

    await prisma.calendarEvent.delete({
      where: { id: existing.id },
    });

    return NextResponse.json({
      success: true,
      message: "Event deleted successfully",
    });
  } catch (error) {
    console.error("Calendar DELETE error:", error);

    return NextResponse.json(
      { success: false, message: "Could not delete event" },
      { status: 500 }
    );
  }
}
