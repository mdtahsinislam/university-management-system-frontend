

//D:\university-management-system-frontend\src\app\api\v1\enrollments\by-course\route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const courseCode = req.nextUrl.searchParams.get("courseCode");
    if (!courseCode) {
      return NextResponse.json(
        { success: false, message: "courseCode required" },
        { status: 400 }
      );
    }

    const list = await prisma.enrollment.findMany({
      where: { courseCode, status: "ENROLLED" },
      orderBy: { studentId: "asc" },
    });

    return NextResponse.json({ success: true, message: "OK", data: list });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ success: false, message: "Error" }, { status: 500 });
  }
} 