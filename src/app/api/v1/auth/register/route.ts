

// //D:\university-management-system-frontend\src\app\api\v1\auth\register\route.ts
// import { NextRequest, NextResponse } from "next/server";
// import { z } from "zod";
// import { prisma } from "@/lib/prisma";
// import { hashPassword, signAccessToken, signRefreshToken } from "@/lib/server-auth";

// const bodySchema = z.object({
//   name: z.string().min(2),
//   email: z.string().email(),
//   password: z.string().min(8),
//   phone: z.string().optional(),
//   role: z
//     .enum([
//       "STUDENT",
//       "INSTRUCTOR",
//       "DEPARTMENT_ADMIN",
//       "REGISTRAR",
//       "FINANCE",
//       "ADMIN",
//       "SUPER_ADMIN",
//     ])
//     .optional()
//     .default("STUDENT"),
//   avatar: z.string().url().optional().or(z.literal("")).optional(),
// });

// export async function POST(req: NextRequest) {
//   try {
//     const json = await req.json();
//     const data = bodySchema.parse(json);

//     const exists = await prisma.user.findUnique({ where: { email: data.email } });
//     if (exists) {
//       return NextResponse.json(
//         { success: false, message: "Email already registered", errors: ["email"] },
//         { status: 409 }
//       );
//     }

//     const password = await hashPassword(data.password);

//     const user = await prisma.user.create({
//       data: {
//         name: data.name,
//         email: data.email,
//         password,
//         phone: data.phone || null,
//         role: data.role,
//         avatar: data.avatar || null,
//       },
//     });

//     const tokenPayload = { sub: user.id, email: user.email, role: user.role };
//     const accessToken = signAccessToken(tokenPayload);
//     const refreshToken = signRefreshToken(tokenPayload);

//     return NextResponse.json({
//       success: true,
//       message: "Registration successful",
//       data: {
//         user: {
//           id: user.id,
//           name: user.name,
//           email: user.email,
//           role: user.role,
//           phone: user.phone,
//           avatar: user.avatar,
//         },
//         accessToken,
//         refreshToken,
//       },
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
//     console.error("Register error:", err);
//     return NextResponse.json(
//       { success: false, message: "Something went wrong", errors: [] },
//       { status: 500 }
//     );
//   }
// }


import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  hashPassword,
  signAccessToken,
  signRefreshToken,
} from "@/lib/server-auth";

const bodySchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  phone: z.string().optional(),
  role: z
    .enum([
      "STUDENT",
      "INSTRUCTOR",
      "DEPARTMENT_ADMIN",
      "REGISTRAR",
      "FINANCE",
      "ADMIN",
      "SUPER_ADMIN",
    ])
    .optional()
    .default("STUDENT"),
  avatar: z.string().url().optional().or(z.literal("")),
});

export async function POST(req: NextRequest) {
  try {
    const json = await req.json();
    const data = bodySchema.parse(json);

    const exists = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (exists) {
      return NextResponse.json(
        {
          success: false,
          message: "Email already registered",
          errors: ["email"],
        },
        { status: 409 }
      );
    }

    const password = await hashPassword(data.password);

    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password,
        phone: data.phone || null,
        role: data.role,
        avatar: data.avatar || null,
      },
    });

    const tokenPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = signAccessToken(tokenPayload);
    const refreshToken = signRefreshToken(tokenPayload);

    return NextResponse.json({
      success: true,
      message: "Registration successful",
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          avatar: user.avatar,
        },
        accessToken,
        refreshToken,
      },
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

    console.error("Register error:", err);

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
