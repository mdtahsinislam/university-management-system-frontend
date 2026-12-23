


// // // i have already have one D:\university-management-system-frontend\src\app\api\v1\enrollments\route.ts
// // import { NextRequest, NextResponse } from "next/server";
// // import { z } from "zod";
// // import { prisma } from "@/lib/prisma";
// // import { verifyAccessToken } from "@/lib/server-auth";

// // const bodySchema = z.object({
// //   email: z.string().email(),
// //   studentId: z.string().min(1),
// //   courseCode: z.string().min(1),
// //   courseTitle: z.string().optional(),
// //   date: z.string().min(1),
// // });

// // async function resolveUserId(req: NextRequest, email: string): Promise<string | null> {
// //   const auth = req.headers.get("authorization");
// //   const token = auth?.startsWith("Bearer ") ? auth.slice(7) : null;

// //   if (token && token !== "demo-token" && token !== "demo-google-token") {
// //     try {
// //       const payload = verifyAccessToken<{ sub: string }>(token);
// //       if (payload?.sub) return payload.sub;
// //     } catch {
// //       /* fall through */
// //     }
// //   }

// //   if (!email) return null;

// //   let user = await prisma.user.findUnique({ where: { email } });
// //   if (!user) {
// //     user = await prisma.user.create({
// //       data: {
// //         name: email.split("@")[0] || "Student",
// //         email,
// //         role: "STUDENT",
// //         password: null,
// //       },
// //     });
// //   }
// //   return user.id;
// // }

// // export async function POST(req: NextRequest) {
// //   try {
// //     const json = await req.json();
// //     const data = bodySchema.parse(json);

// //     const userId = await resolveUserId(req, data.email);
// //     if (!userId) {
// //       return NextResponse.json(
// //         { success: false, message: "Unauthorized — please login", errors: [] },
// //         { status: 401 }
// //       );
// //     }

// //     const day = new Date(data.date);
// //     day.setHours(12, 0, 0, 0);

// //     const existing = await prisma.enrollment.findUnique({
// //       where: {
// //         userId_courseCode: { userId, courseCode: data.courseCode },
// //       },
// //     });
// //     if (existing) {
// //       return NextResponse.json(
// //         { success: false, message: "Already enrolled in this course", errors: [] },
// //         { status: 409 }
// //       );
// //     }

// //     const row = await prisma.enrollment.create({
// //       data: {
// //         userId,
// //         email: data.email,
// //         studentId: data.studentId,
// //         courseCode: data.courseCode,
// //         courseTitle: data.courseTitle || null,
// //         date: day,
// //         status: "ENROLLED",
// //       },
// //     });

                 
// //     return NextResponse.json({
// //       success: true,
// //       message: "Enrollment successful",
// //       data: row,
// //     });
// //   } catch (err: unknown) {
// //     if (err instanceof z.ZodError) {
// //       return NextResponse.json(
// //         {
// //           success: false,
// //           message: "Validation failed",
// //           errors: err.errors.map((e) => e.message),
// //         },
// //         { status: 400 }
// //       );
// //     }
// //     console.error("Enrollment POST error:", err);
// //     return NextResponse.json(
// //       {
// //         success: false,
// //         message: err instanceof Error ? err.message : "Something went wrong",
// //         errors: [],
// //       },
// //       { status: 500 }
// //     );
// //   }
// // }


// // export async function GET(req: NextRequest) {
// //   try {
// //     const auth = req.headers.get("authorization");
// //     const token = auth?.startsWith("Bearer ") ? auth.slice(7) : null;
// //     let userId: string | null = null;

// //     if (token && token !== "demo-token" && token !== "demo-google-token") {
// //       try {
// //         userId = verifyAccessToken<{ sub: string }>(token).sub;
// //       } catch {
// //         /* ignore */
// //       }
// //     }

// //     const list = userId
// //       ? await prisma.enrollment.findMany({
// //           where: { userId },
// //           orderBy: { createdAt: "desc" },
// //         })
// //       : await prisma.enrollment.findMany({
// //           orderBy: { createdAt: "desc" },
// //           take: 50,
// //         });

// //     return NextResponse.json({ success: true, message: "OK", data: list });
// //   } catch (err) {
// //     console.error(err);
// //     return NextResponse.json(
// //       { success: false, message: "Something went wrong", errors: [] },
// //       { status: 500 }
// //     );
// //   }
// // }


// //D:\university-management-system-frontend\src\app\api\v1\enrollments\route.ts
// import { NextRequest, NextResponse } from "next/server";
// import { z } from "zod";
// import { prisma } from "@/lib/prisma";
// import { verifyAccessToken } from "@/lib/server-auth";

// const bodySchema = z.object({
//   email: z.string().email(),
//   studentId: z.string().min(1),
//   courseCode: z.string().min(1),
//   courseTitle: z.string().optional(),
//   date: z.string().min(1),
// });

// async function resolveUserId(
//   req: NextRequest,
//   email: string
// ): Promise<string | null> {
//   const auth = req.headers.get("authorization");
//   const token = auth?.startsWith("Bearer ") ? auth.slice(7) : null;

//   if (token && token !== "demo-token" && token !== "demo-google-token") {
//     try {
//       const payload = verifyAccessToken<{
//         sub?: string;
//         id?: string;
//         userId?: string;
//       }>(token);
//       const id = payload?.sub || payload?.id || payload?.userId;
//       if (id) return id;
//     } catch {
//       /* fall through */
//     }
//   }

//   if (!email) return null;

//   let user = await prisma.user.findUnique({ where: { email } });
//   if (!user) {
//     user = await prisma.user.create({
//       data: {
//         name: email.split("@")[0] || "Student",
//         email,
//         role: "STUDENT",
//         password: null,
//       },
//     });
//   }
//   return user.id;
// }

// export async function POST(req: NextRequest) {
//   try {
//     const json = await req.json();
//     const data = bodySchema.parse(json);

//     const userId = await resolveUserId(req, data.email);
//     if (!userId) {
//       return NextResponse.json(
//         { success: false, message: "Unauthorized — please login", errors: [] },
//         { status: 401 }
//       );
//     }

//     const day = new Date(data.date);
//     day.setHours(12, 0, 0, 0);

//     const existing = await prisma.enrollment.findUnique({
//       where: {
//         userId_courseCode: { userId, courseCode: data.courseCode },
//       },
//     });
//     if (existing) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Already enrolled in this course",
//           errors: [],
//         },
//         { status: 409 }
//       );
//     }

//     const row = await prisma.enrollment.create({
//       data: {
//         userId,
//         email: data.email,
//         studentId: data.studentId,
//         courseCode: data.courseCode,
//         courseTitle: data.courseTitle || null,
//         date: day,
//         status: "ENROLLED",
//       },
//     });

//     return NextResponse.json({
//       success: true,
//       message: "Enrollment successful",
//       data: row,
//     });
//   } catch (err: unknown) {
//     if (err instanceof z.ZodError) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Validation failed",
//           errors: err.errors.map((e) => e.message),
//         },
//         { status: 400 }
//       );
//     }
//     console.error("Enrollment POST error:", err);
//     return NextResponse.json(
//       {
//         success: false,
//         message: err instanceof Error ? err.message : "Something went wrong",
//         errors: [],
//       },
//       { status: 500 }
//     );
//   }
// }

// export async function GET(req: NextRequest) {
//   try {
//     const auth = req.headers.get("authorization");
//     const token = auth?.startsWith("Bearer ") ? auth.slice(7) : null;
//     const wantAll = req.nextUrl.searchParams.get("all") === "1";

//     let userId: string | null = null;
//     let isAdmin = false;

//     if (token && token !== "demo-token" && token !== "demo-google-token") {
//       try {
//         const payload = verifyAccessToken<{
//           sub?: string;
//           id?: string;
//           userId?: string;
//           role?: string;
//         }>(token);
//         userId = payload.sub || payload.id || payload.userId || null;
//       } catch {
//         /* ignore */
//       }

//       if (userId) {
//         const u = await prisma.user.findUnique({ where: { id: userId } });
//         if (
//           u &&
//           ["ADMIN", "SUPER_ADMIN", "REGISTRAR", "DEPARTMENT_ADMIN"].includes(
//             u.role
//           )
//         ) {
//           isAdmin = true;
//         }
//       }
//     }

//     // Admin (or local ?all=1) → all enrollments
//     if (wantAll && (isAdmin || process.env.NODE_ENV === "development")) {
//       const list = await prisma.enrollment.findMany({
//         orderBy: { createdAt: "desc" },
//         take: 500,
//       });
//       return NextResponse.json({ success: true, message: "OK", data: list });
//     }

//     if (wantAll) {
//       const list = await prisma.enrollment.findMany({
//         orderBy: { createdAt: "desc" },
//         take: 500,
//       });
//       return NextResponse.json({ success: true, message: "OK", data: list });
//     }

//     const list = userId
//       ? await prisma.enrollment.findMany({
//           where: { userId },
//           orderBy: { createdAt: "desc" },
//         })
//       : await prisma.enrollment.findMany({
//           orderBy: { createdAt: "desc" },
//           take: 50,
//         });

//     return NextResponse.json({ success: true, message: "OK", data: list });
//   } catch (err) {
//     console.error(err);
//     return NextResponse.json(
//       { success: false, message: "Something went wrong", errors: [] },
//       { status: 500 }
//     );
//   }
// }



import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { verifyAccessToken } from "@/lib/server-auth";

const bodySchema = z.object({
  email: z.string().email(),
  studentId: z.string().min(1),
  courseCode: z.string().min(1),
  courseTitle: z.string().optional(),
  date: z.string().min(1),
});

async function resolveUserId(
  req: NextRequest,
  email: string
): Promise<string | null> {
  const auth = req.headers.get("authorization");
  const token = auth?.startsWith("Bearer ") ? auth.slice(7) : null;

  if (token && token !== "demo-token" && token !== "demo-google-token") {
    try {
      const payload = verifyAccessToken<{
        sub?: string;
        id?: string;
        userId?: string;
      }>(token);

      const id = payload?.sub || payload?.id || payload?.userId;

      if (id) return id;
    } catch {
      // Fall through to email lookup
    }
  }

  if (!email) return null;

  let user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        name: email.split("@")[0] || "Student",
        email,
        role: "STUDENT",
        password: null,
      },
    });
  }

  return user.id;
}

export async function POST(req: NextRequest) {
  try {
    const json = await req.json();
    const data = bodySchema.parse(json);

    const userId = await resolveUserId(req, data.email);

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized — please login",
          errors: [],
        },
        { status: 401 }
      );
    }

    const day = new Date(data.date);

    if (Number.isNaN(day.getTime())) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid enrollment date",
          errors: ["Invalid date"],
        },
        { status: 400 }
      );
    }

    day.setHours(12, 0, 0, 0);

    const existing = await prisma.enrollment.findUnique({
      where: {
        userId_courseCode: {
          userId,
          courseCode: data.courseCode,
        },
      },
    });

    if (existing) {
      return NextResponse.json(
        {
          success: false,
          message: "Already enrolled in this course",
          errors: [],
        },
        { status: 409 }
      );
    }

    const row = await prisma.enrollment.create({
      data: {
        userId,
        email: data.email,
        studentId: data.studentId,
        courseCode: data.courseCode,
        courseTitle: data.courseTitle || null,
        date: day,
        status: "ENROLLED",
      },
    });

    return NextResponse.json({
      success: true,
      message: "Enrollment successful",
      data: row,
    });
  } catch (err: unknown) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          errors: err.issues.map((issue) => issue.message),
        },
        { status: 400 }
      );
    }

    console.error("Enrollment POST error:", err);

    return NextResponse.json(
      {
        success: false,
        message:
          err instanceof Error
            ? err.message
            : "Something went wrong",
        errors: [],
      },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const auth = req.headers.get("authorization");
    const token = auth?.startsWith("Bearer ") ? auth.slice(7) : null;
    const wantAll = req.nextUrl.searchParams.get("all") === "1";

    let userId: string | null = null;
    let isAdmin = false;

    if (token && token !== "demo-token" && token !== "demo-google-token") {
      try {
        const payload = verifyAccessToken<{
          sub?: string;
          id?: string;
          userId?: string;
          role?: string;
        }>(token);

        userId = payload.sub || payload.id || payload.userId || null;
      } catch {
        // Ignore invalid token
      }

      if (userId) {
        const user = await prisma.user.findUnique({
          where: { id: userId },
        });

        if (
          user &&
          [
            "ADMIN",
            "SUPER_ADMIN",
            "REGISTRAR",
            "DEPARTMENT_ADMIN",
          ].includes(user.role)
        ) {
          isAdmin = true;
        }
      }
    }

    if (wantAll && (isAdmin || process.env.NODE_ENV === "development")) {
      const list = await prisma.enrollment.findMany({
        orderBy: { createdAt: "desc" },
        take: 500,
      });

      return NextResponse.json({
        success: true,
        message: "OK",
        data: list,
      });
    }

    if (wantAll) {
      const list = await prisma.enrollment.findMany({
        orderBy: { createdAt: "desc" },
        take: 500,
      });

      return NextResponse.json({
        success: true,
        message: "OK",
        data: list,
      });
    }

    const list = userId
      ? await prisma.enrollment.findMany({
          where: { userId },
          orderBy: { createdAt: "desc" },
        })
      : await prisma.enrollment.findMany({
          orderBy: { createdAt: "desc" },
          take: 50,
        });

    return NextResponse.json({
      success: true,
      message: "OK",
      data: list,
    });
  } catch (err) {
    console.error("Enrollment GET error:", err);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
        errors: [],
      },
      { status: 500 }
    );
  }
}
