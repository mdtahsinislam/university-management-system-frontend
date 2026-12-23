// // import { NextRequest, NextResponse } from "next/server";
// // import { z } from "zod";
// // import { prisma } from "@/lib/prisma";
// // import { verifyAccessToken } from "@/lib/server-auth";

// // const bodySchema = z.object({
// //   email: z.string().email(),
// //   studentId: z.string().min(1),
// //   date: z.string().min(1), // YYYY-MM-DD
// //   status: z.enum(["PRESENT", "ABSENT"]).default("PRESENT"),
// // });

// // function getUserId(req: NextRequest): string | null {
// //   const auth = req.headers.get("authorization");
// //   if (!auth?.startsWith("Bearer ")) return null;
// //   try {
// //     const payload = verifyAccessToken<{ sub: string }>(auth.slice(7));
// //     return payload.sub;
// //   } catch {
// //     return null;
// //   }
// // }

// // export async function POST(req: NextRequest) {
// //   try {
// //     const userId = getUserId(req);
// //     if (!userId) {
// //       return NextResponse.json(
// //         { success: false, message: "Unauthorized", errors: [] },
// //         { status: 401 }
// //       );
// //     }

// //     const json = await req.json();
// //     const data = bodySchema.parse(json);

// //     const day = new Date(data.date);
// //     day.setHours(0, 0, 0, 0);

// //     const row = await prisma.attendance.create({
// //       data: {
// //         userId,
// //         email: data.email,
// //         studentId: data.studentId,
// //         date: day,
// //         status: data.status,
// //       },
// //     });

// //     return NextResponse.json({
// //       success: true,
// //       message: "Attendance marked present",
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
// //     console.error(err);
// //     return NextResponse.json(
// //       { success: false, message: "Something went wrong", errors: [] },
// //       { status: 500 }
// //     );
// //   }
// // }

// // export async function GET(req: NextRequest) {
// //   try {
// //     const userId = getUserId(req);
// //     if (!userId) {
// //       return NextResponse.json(
// //         { success: false, message: "Unauthorized", errors: [] },
// //         { status: 401 }
// //       );
// //     }

// //     const list = await prisma.attendance.findMany({
// //       where: { userId },
// //       orderBy: { date: "desc" },
// //       take: 30,
// //     });

// //     return NextResponse.json({
// //       success: true,
// //       message: "OK",
// //       data: list,
// //     });
// //   } catch (err) {
// //     console.error(err);
// //     return NextResponse.json(
// //       { success: false, message: "Something went wrong", errors: [] },
// //       { status: 500 }
// //     );
// //   }
// // }

// //D:\university-management-system-frontend\src\app\api\v1\attendance\route.ts

// import { NextRequest, NextResponse } from "next/server";
// import { z } from "zod";
// import { prisma } from "@/lib/prisma";
// import { verifyAccessToken } from "@/lib/server-auth";

// const bodySchema = z.object({
//   email: z.string().email(),
//   studentId: z.string().min(1),
//   date: z.string().min(1),
//   status: z.enum(["PRESENT", "ABSENT"]).default("PRESENT"),
// });

// async function resolveUserId(
//   req: NextRequest,
//   email: string
// ): Promise<string | null> {
//   const auth = req.headers.get("authorization");
//   const token = auth?.startsWith("Bearer ") ? auth.slice(7) : null;

//   // Real JWT
//   if (token && token !== "demo-token" && token !== "demo-google-token") {
//     try {
//       const payload = verifyAccessToken<{ sub: string }>(token);
//       if (payload?.sub) return payload.sub;
//     } catch {
//       // fall through to email lookup
//     }
//   }

//   // Demo / Google fallback: find or create user by email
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
//         { success: false, message: "Unauthorized — please login again", errors: [] },
//         { status: 401 }
//       );
//     }

//     const day = new Date(data.date);
//     day.setHours(12, 0, 0, 0); // avoid timezone edge

//     const row = await prisma.attendance.create({
//       data: {
//         userId,
//         email: data.email,
//         studentId: data.studentId,
//         date: day,
//         status: data.status || "PRESENT",
//       },
//     });

//     return NextResponse.json({
//       success: true,
//       message: "Attendance marked present",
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
//     console.error("Attendance POST error:", err);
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
//     let userId: string | null = null;

//     if (token && token !== "demo-token" && token !== "demo-google-token") {
//       try {
//         userId = verifyAccessToken<{ sub: string }>(token).sub;
//       } catch {
//         /* ignore */
//       }
//     }

//     const list = userId
//       ? await prisma.attendance.findMany({
//           where: { userId },
//           orderBy: { date: "desc" },
//           take: 50,
//         })
//       : await prisma.attendance.findMany({
//           orderBy: { date: "desc" },
//           take: 50,
//         });

//     return NextResponse.json({
//       success: true,
//       message: "OK",
//       data: list,
//     });
//   } catch (err) {
//     console.error("Attendance GET error:", err);
//     return NextResponse.json(
//       { success: false, message: "Something went wrong", errors: [] },
//       { status: 500 }
//     );
//   }
// }

//D:\university-management-system-frontend\src\app\api\v1\attendance\route.ts

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { verifyAccessToken } from "@/lib/server-auth";

const bodySchema = z.object({
  email: z.string().email(),
  studentId: z.string().min(1),
  date: z.string().min(1),
  status: z.enum(["PRESENT", "ABSENT"]).default("PRESENT"),
});

async function resolveUserId(
  req: NextRequest,
  email: string
): Promise<string | null> {
  const auth = req.headers.get("authorization");
  const token = auth?.startsWith("Bearer ") ? auth.slice(7) : null;

  // Real JWT
  if (token && token !== "demo-token" && token !== "demo-google-token") {
    try {
      const payload = verifyAccessToken<{
        sub?: string;
        id?: string;
        userId?: string;
      }>(token);

      const authenticatedUserId =
        payload?.sub || payload?.id || payload?.userId;

      if (authenticatedUserId) {
        return authenticatedUserId;
      }
    } catch {
      // Fall through to email lookup
    }
  }

  // Demo / Google fallback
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
          message: "Unauthorized — please login again",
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
          message: "Invalid attendance date",
          errors: ["Invalid date"],
        },
        { status: 400 }
      );
    }

    day.setHours(12, 0, 0, 0);

    const row = await prisma.attendance.create({
      data: {
        userId,
        email: data.email,
        studentId: data.studentId,
        date: day,
        status: data.status,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Attendance marked successfully",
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

    console.error("Attendance POST error:", err);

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

    let userId: string | null = null;

    if (token && token !== "demo-token" && token !== "demo-google-token") {
      try {
        const payload = verifyAccessToken<{
          sub?: string;
          id?: string;
          userId?: string;
        }>(token);

        userId = payload.sub || payload.id || payload.userId || null;
      } catch {
        // Ignore invalid token
      }
    }

    const list = userId
      ? await prisma.attendance.findMany({
          where: { userId },
          orderBy: { date: "desc" },
          take: 50,
        })
      : await prisma.attendance.findMany({
          orderBy: { date: "desc" },
          take: 50,
        });

    return NextResponse.json({
      success: true,
      message: "OK",
      data: list,
    });
  } catch (err: unknown) {
    console.error("Attendance GET error:", err);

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
