

// //D:\university-management-system-frontend\src\app\payment\stripe\create\route.ts
// import { NextRequest, NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";
// import { stripe } from "@/lib/stripe"; // আপনার stripe instance
// import { verifyAccessToken } from "@/lib/server-auth";
// import jwt from "jsonwebtoken";

// async function getUserIdFromToken(token: string): Promise<string | null> {
//   if (token === "demo-token" || token === "demo-google-token") {
//     let demoUser = await prisma.user.findFirst({
//       where: {
//         OR: [
//           { email: "google.user@gmail.com" },
//           { email: "student@university.edu" },
//           { email: "admin@university.edu" },
//         ],
//       },
//     });

//     if (!demoUser) {
//       demoUser = await prisma.user.create({
//         data: {
//           name: "Google User",
//           email: "google.user@gmail.com",
//           role: "STUDENT",
//           password: null,
//         },
//       });
//     }

//     return demoUser.id;
//   }

//   try {
//     const decoded = verifyAccessToken<{
//       id?: string;
//       sub?: string;
//       userId?: string;
//       user?: { id?: string };
//     }>(token);

//     return (
//       decoded.id ||
//       decoded.sub ||
//       decoded.userId ||
//       decoded.user?.id ||
//       null
//     );
//   } catch {
//     try {
//       const decoded = jwt.decode(token) as any;
//       if (decoded) {
//         return (
//           decoded.id ||
//           decoded.sub ||
//           decoded.userId ||
//           decoded.user?.id ||
//           null
//         );
//       }
//     } catch {}
//   }

//   return null;
// }

// export async function POST(req: NextRequest) {
//   try {
//     const authHeader = req.headers.get("authorization");
//     const token =
//       authHeader?.replace("Bearer ", "") ||
//       req.cookies.get("accessToken")?.value;

//     if (!token) {
//       return NextResponse.json(
//         { error: "Please login before making a payment." },
//         { status: 401 }
//       );
//     }

//     const userId = await getUserIdFromToken(token);
//     if (!userId) {
//       return NextResponse.json(
//         { error: "Invalid or expired token." },
//         { status: 401 }
//       );
//     }

//     const { planName, price, period } = await req.json();

//     const amount = parseFloat(String(price).replace(/[^\d.]/g, ""));
//     if (!amount || amount <= 0) {
//       return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
//     }

//     // লোকাল success/cancel URL (ngrok নয়)
//     const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

//     const payment = await prisma.payment.create({
//       data: {
//         userId,
//         planName,
//         amount,
//         currency: "BDT",
//         period,
//         method: "stripe",
//         status: "pending",
//       },
//     });

//     const session = await stripe.checkout.sessions.create({
//       payment_method_types: ["card"],
//       line_items: [
//         {
//           price_data: {
//             currency: "bdt",
//             product_data: {
//               name: planName,
//               description: `${period}`,
//             },
//             unit_amount: Math.round(amount * 100), // Stripe paisa তে নেয়
//           },
//           quantity: 1,
//         },
//       ],
//       mode: "payment",
//       success_url: `${appUrl}/payment/success?session_id={CHECKOUT_SESSION_ID}&method=stripe`,
//       cancel_url: `${appUrl}/payment/cancel`,
//       metadata: {
//         paymentId: payment.id,
//         userId,
//         planName,
//         period,
//       },
//     });

//     await prisma.payment.update({
//       where: { id: payment.id },
//       data: { stripeSessionId: session.id },
//     });

//     return NextResponse.json({ url: session.url });
//   } catch (error: any) {
//     console.error("Stripe create error:", error);
//     return NextResponse.json(
//       { error: error.message || "Failed to create Stripe session" },
//       { status: 500 }
//     );
//   }
// }


import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { verifyAccessToken } from "@/lib/server-auth";
import jwt from "jsonwebtoken";

async function getUserIdFromToken(
  token: string
): Promise<string | null> {
  if (token === "demo-token" || token === "demo-google-token") {
    let demoUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email: "google.user@gmail.com" },
          { email: "student@university.edu" },
          { email: "admin@university.edu" },
        ],
      },
    });

    if (!demoUser) {
      demoUser = await prisma.user.create({
        data: {
          name: "Google User",
          email: "google.user@gmail.com",
          role: "STUDENT",
          password: null,
        },
      });
    }

    return demoUser.id;
  }

  try {
    const decoded = verifyAccessToken<{
      id?: string;
      sub?: string;
      userId?: string;
      user?: { id?: string };
    }>(token);

    return (
      decoded.id ||
      decoded.sub ||
      decoded.userId ||
      decoded.user?.id ||
      null
    );
  } catch {
    try {
      const decoded = jwt.decode(token) as any;

      if (decoded) {
        return (
          decoded.id ||
          decoded.sub ||
          decoded.userId ||
          decoded.user?.id ||
          null
        );
      }
    } catch {
      // Ignore invalid token
    }
  }

  return null;
}

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization");

    const token =
      authHeader?.replace("Bearer ", "") ||
      req.cookies.get("accessToken")?.value;

    if (!token) {
      return NextResponse.json(
        { error: "Please login before making a payment." },
        { status: 401 }
      );
    }

    const userId = await getUserIdFromToken(token);

    if (!userId) {
      return NextResponse.json(
        { error: "Invalid or expired token." },
        { status: 401 }
      );
    }

    const { planName, price, period } = await req.json();

    const amount = parseFloat(
      String(price).replace(/[^\d.]/g, "")
    );

    if (!Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        { error: "Invalid amount" },
        { status: 400 }
      );
    }

    if (!planName || !period) {
      return NextResponse.json(
        { error: "Plan name and period are required." },
        { status: 400 }
      );
    }

    const appUrl =
      process.env.NEXT_PUBLIC_APP_URL ||
      "http://localhost:3000";

    const payment = await prisma.payment.create({
      data: {
        userId,
        planName,
        amount,
        currency: "BDT",
        period,
        method: "stripe",
        status: "pending",
      },
    });

    const session = await stripe.checkout.sessions.create({
      allowed_payment_method_types: ["card"],

      line_items: [
        {
          price_data: {
            currency: "bdt",
            product_data: {
              name: planName,
              description: String(period),
            },
            unit_amount: Math.round(amount * 100),
          },
          quantity: 1,
        },
      ],

      mode: "payment",

      success_url:
        `${appUrl}/payment/success?session_id={CHECKOUT_SESSION_ID}&method=stripe`,

      cancel_url: `${appUrl}/payment/cancel`,

      metadata: {
        paymentId: payment.id,
        userId,
        planName: String(planName),
        period: String(period),
      },
    });

    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        stripeSessionId: session.id,
      },
    });

    return NextResponse.json({
      url: session.url,
    });
  } catch (error: unknown) {
    console.error("Stripe create error:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to create Stripe session",
      },
      { status: 500 }
    );
  }
}
