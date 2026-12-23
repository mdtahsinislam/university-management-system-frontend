

// // //D:\university-management-system-frontend\src\app\api\v1\auth\login\route.ts
// // import { NextRequest, NextResponse } from "next/server";
// // import { z } from "zod";
// // import { prisma } from "@/lib/prisma";
// // import {
// //   comparePassword,
// //   signAccessToken,
// //   signRefreshToken,
// // } from "@/lib/server-auth";

// // const bodySchema = z.object({
// //   email: z.string().email(),
// //   password: z.string().min(1),
// // });

// // export async function POST(req: NextRequest) {
// //   try {
// //     const json = await req.json();
// //     const data = bodySchema.parse(json);

// //     const user = await prisma.user.findUnique({ where: { email: data.email } });
// //     if (!user || !user.password) {
// //       return NextResponse.json(
// //         { success: false, message: "Invalid email or password", errors: [] },
// //         { status: 401 }
// //       );
// //     }

// //     const ok = await comparePassword(data.password, user.password);
// //     if (!ok) {
// //       return NextResponse.json(
// //         { success: false, message: "Invalid email or password", errors: [] },
// //         { status: 401 }
// //       );
// //     }

// //     const tokenPayload = { sub: user.id, email: user.email, role: user.role };
// //     const accessToken = signAccessToken(tokenPayload);
// //     const refreshToken = signRefreshToken(tokenPayload);

// //     return NextResponse.json({
// //       success: true,
// //       message: "Login successful",
// //       data: {
// //         user: {
// //           id: user.id,
// //           name: user.name,
// //           email: user.email,
// //           role: user.role,
// //           phone: user.phone,
// //           avatar: user.avatar,
// //         },
// //         accessToken,
// //         refreshToken,
// //       },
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
// //     console.error("Login error:", err);
// //     return NextResponse.json(
// //       { success: false, message: "Something went wrong", errors: [] },
// //       { status: 500 }
// //     );
// //   }
// // }


// import { NextRequest, NextResponse } from "next/server";
// import { z } from "zod";
// import { prisma } from "@/lib/prisma";
// import {
//   comparePassword,
//   signAccessToken,
//   signRefreshToken,
// } from "@/lib/server-auth";

// const bodySchema = z.object({
//   email: z.string().email(),
//   password: z.string().min(1),
// });

// export async function POST(req: NextRequest) {
//   try {
//     const json = await req.json();
//     const data = bodySchema.parse(json);

//     const user = await prisma.user.findUnique({
//       where: { email: data.email },
//     });

//     if (!user || !user.password) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Invalid email or password",
//           errors: [],
//         },
//         { status: 401 }
//       );
//     }

//     const ok = await comparePassword(data.password, user.password);

//     if (!ok) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Invalid email or password",
//           errors: [],
//         },
//         { status: 401 }
//       );
//     }

//     const tokenPayload = {
//       sub: user.id,
//       email: user.email,
//       role: user.role,
//     };

//     const accessToken = signAccessToken(tokenPayload);
//     const refreshToken = signRefreshToken(tokenPayload);

//     return NextResponse.json({
//       success: true,
//       message: "Login successful",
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
//           errors: err.issues.map((issue) => issue.message),
//         },
//         { status: 400 }
//       );
//     }

//     console.error("Login error:", err);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Something went wrong",
//         errors: [],
//       },
//       { status: 500 }
//     );
//   }
// }




import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  comparePassword,
  signAccessToken,
  signRefreshToken,
} from "@/lib/server-auth";

const bodySchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function POST(req: NextRequest) {
  try {
    const json = await req.json();
    const data = bodySchema.parse(json);

    const user = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user || !user.password) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email or password",
          errors: [],
        },
        { status: 401 }
      );
    }

    const ok = await comparePassword(data.password, user.password);

    if (!ok) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email or password",
          errors: [],
        },
        { status: 401 }
      );
    }

    const tokenPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = signAccessToken(tokenPayload);
    const refreshToken = signRefreshToken(tokenPayload);

    return NextResponse.json({
      success: true,
      message: "Login successful",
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

    console.error("Login error:", err);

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
