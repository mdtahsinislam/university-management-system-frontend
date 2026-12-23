

// //D:\university-management-system-frontend\src\app\api\v1\contact\route.ts
// import { NextRequest, NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";

// export const runtime = "nodejs";

// // POST: Save contact message
// export async function POST(request: NextRequest) {
//   try {
//     const body = await request.json();

//     const { name, email, message } = body;

//     // Required field validation
//     if (
//       typeof name !== "string" ||
//       typeof email !== "string" ||
//       typeof message !== "string"
//     ) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Invalid input data.",
//         },
//         { status: 400 }
//       );
//     }

//     // Remove unnecessary spaces
//     const cleanName = name.trim();
//     const cleanEmail = email.trim().toLowerCase();
//     const cleanMessage = message.trim();

//     // Empty field validation
//     if (!cleanName || !cleanEmail || !cleanMessage) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "All fields are required.",
//         },
//         { status: 400 }
//       );
//     }

//     // Length validation
//     if (
//       cleanName.length > 100 ||
//       cleanEmail.length > 254 ||
//       cleanMessage.length > 5000
//     ) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Input exceeds the allowed length.",
//         },
//         { status: 400 }
//       );
//     }

//     // Email validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!emailRegex.test(cleanEmail)) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Please provide a valid email address.",
//         },
//         { status: 400 }
//       );
//     }

//     // Save to PostgreSQL using Prisma
//     const contact = await prisma.contactMessage.create({
//       data: {
//         name: cleanName,
//         email: cleanEmail,
//         message: cleanMessage,
//       },
//       select: {
//         id: true,
//         name: true,
//         email: true,
//         status: true,
//         createdAt: true,
//       },
//     });

//     return NextResponse.json(
//       {
//         success: true,
//         message: "Your message has been submitted successfully!",
//         data: contact,
//       },
//       { status: 201 }
//     );
//   } catch (error) {
//     console.error("Contact API Error:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Unable to submit your message. Please try again later.",
//       },
//       { status: 500 }
//     );
//   }
// }

// D:\university-management-system-frontend\src\app\api\v1\contact\route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

// GET: List all contact messages (for Admin dashboard)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status")?.trim();
    const q = searchParams.get("q")?.trim();

    const where: {
      status?: string;
      OR?: Array<{
        name?: { contains: string; mode: "insensitive" };
        email?: { contains: string; mode: "insensitive" };
        message?: { contains: string; mode: "insensitive" };
      }>;
    } = {};

    if (status && status !== "ALL") {
      where.status = status;
    }

    if (q) {
      where.OR = [
        { name: { contains: q, mode: "insensitive" } },
        { email: { contains: q, mode: "insensitive" } },
        { message: { contains: q, mode: "insensitive" } },
      ];
    }

    const messages = await prisma.contactMessage.findMany({
      where,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        message: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: messages,
    });
  } catch (error) {
    console.error("Contact GET API Error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to load contact messages." },
      { status: 500 }
    );
  }
}

// POST: Save contact message
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name, email, message } = body;

    // Required field validation
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid input data.",
        },
        { status: 400 }
      );
    }

    // Remove unnecessary spaces
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanMessage = message.trim();

    // Empty field validation
    if (!cleanName || !cleanEmail || !cleanMessage) {
      return NextResponse.json(
        {
          success: false,
          message: "All fields are required.",
        },
        { status: 400 }
      );
    }

    // Length validation
    if (
      cleanName.length > 100 ||
      cleanEmail.length > 254 ||
      cleanMessage.length > 5000
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Input exceeds the allowed length.",
        },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide a valid email address.",
        },
        { status: 400 }
      );
    }

    // Save to PostgreSQL using Prisma
    const contact = await prisma.contactMessage.create({
      data: {
        name: cleanName,
        email: cleanEmail,
        message: cleanMessage,
      },
      select: {
        id: true,
        name: true,
        email: true,
        status: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Your message has been submitted successfully!",
        data: contact,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit your message. Please try again later.",
      },
      { status: 500 }
    );
  }
}

// PATCH: Update contact message status (NEW | READ | RESOLVED)
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const id = typeof body?.id === "string" ? body.id.trim() : "";
    const status = typeof body?.status === "string" ? body.status.trim() : "";

    if (!id || !["NEW", "READ", "RESOLVED"].includes(status)) {
      return NextResponse.json(
        { success: false, message: "Invalid id or status." },
        { status: 400 }
      );
    }

    const updated = await prisma.contactMessage.update({
      where: { id },
      data: { status },
      select: {
        id: true,
        name: true,
        email: true,
        message: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("Contact PATCH API Error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to update message status." },
      { status: 500 }
    );
  }
}