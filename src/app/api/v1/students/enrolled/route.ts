

//D:\university-management-system-frontend\src\app\api\v1\students\enrolled\route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


export async function GET(req: NextRequest) {
  try {
    const courseCode = req.nextUrl.searchParams.get("courseCode");

    const enrollments = await prisma.enrollment.findMany({
      where: {
        status: "ENROLLED",
        ...(courseCode ? { courseCode } : {}),
        user: { role: "STUDENT" },
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
      orderBy: { studentId: "asc" },
    });

    // Unique courses for filter dropdown
    const allCourses = await prisma.enrollment.findMany({
      where: { status: "ENROLLED", user: { role: "STUDENT" } },
      select: { courseCode: true, courseTitle: true },
      distinct: ["courseCode"],
      orderBy: { courseCode: "asc" },
    });

    // Flatten: one row per enrollment (student × course)
    const rows = enrollments.map((e) => ({
      userId: e.userId,
      name: e.user.name,
      email: e.email || e.user.email,
      studentId: e.studentId,
      courseCode: e.courseCode,
      courseTitle: e.courseTitle,
      role: e.user.role,
    }));

    return NextResponse.json({
      success: true,
      message: "OK",
      data: rows,
      courses: allCourses,
    });
  } catch (err) {
    console.error("students/enrolled:", err);
    return NextResponse.json(
      { success: false, message: "Failed to load students" },
      { status: 500 }
    );
  }
}