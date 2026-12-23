

// //D:\university-management-system-frontend\src\app\api\v1\payments\stripe\verify\route.ts
// import { NextRequest, NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";
// import Stripe from "stripe";

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
//   apiVersion: "2024-11-20.acacia",
// });

// export async function POST(req: NextRequest) {
//   try {
//     const { sessionId } = await req.json();

//     if (!sessionId) {
//       return NextResponse.json(
//         { error: "Session ID is required" },
//         { status: 400 }
//       );
//     }

//     // Stripe থেকে session নিয়ে আসি
//     const session = await stripe.checkout.sessions.retrieve(sessionId);

//     if (session.payment_status !== "paid") {
//       return NextResponse.json(
//         { error: "Payment not completed yet" },
//         { status: 400 }
//       );
//     }

//     // আমাদের DB তে খুঁজি
//     const payment = await prisma.payment.findFirst({
//       where: {
//         stripeSessionId: sessionId,
//         method: "stripe",
//       },
//     });

//     if (!payment) {
//       return NextResponse.json(
//         { error: "Payment record not found" },
//         { status: 404 }
//       );
//     }

//     // ইতিমধ্যে completed হলে আর আপডেট করব না
//     if (payment.status === "completed") {
//       return NextResponse.json({
//         success: true,
//         message: "Payment already verified",
//         paymentId: payment.id,
//       });
//     }

//     // Status আপডেট করি
//     await prisma.payment.update({
//       where: { id: payment.id },
//       data: {
//         status: "completed",
//         stripePaymentId: session.payment_intent as string,
//         paidAt: new Date(),
//       },
//     });

//     return NextResponse.json({
//       success: true,
//       message: "Payment verified and updated",
//       paymentId: payment.id,
//     });
//   } catch (error: any) {
//     console.error("Stripe verify error:", error);
//     return NextResponse.json(
//       { error: error.message || "Verification failed" },
//       { status: 500 }
//     );
//   }
// }


import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import Stripe from "stripe";

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

if (!stripeSecretKey) {
  throw new Error("STRIPE_SECRET_KEY is missing from environment variables");
}

const stripe = new Stripe(stripeSecretKey);

export async function POST(req: NextRequest) {
  try {
    const { sessionId } = await req.json();

    if (!sessionId || typeof sessionId !== "string") {
      return NextResponse.json(
        { error: "Valid Session ID is required" },
        { status: 400 }
      );
    }

    // Retrieve checkout session from Stripe
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status !== "paid") {
      return NextResponse.json(
        { error: "Payment not completed yet" },
        { status: 400 }
      );
    }

    // Find payment record in database
    const payment = await prisma.payment.findFirst({
      where: {
        stripeSessionId: sessionId,
        method: "stripe",
      },
    });

    if (!payment) {
      return NextResponse.json(
        { error: "Payment record not found" },
        { status: 404 }
      );
    }

    // Avoid updating an already completed payment
    if (payment.status === "completed") {
      return NextResponse.json({
        success: true,
        message: "Payment already verified",
        paymentId: payment.id,
      });
    }

    // Update payment status
    const paymentIntentId =
      typeof session.payment_intent === "string"
        ? session.payment_intent
        : session.payment_intent?.id ?? null;

    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        status: "completed",
        stripePaymentId: paymentIntentId,
        paidAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Payment verified and updated",
      paymentId: payment.id,
    });
  } catch (error: unknown) {
    console.error("Stripe verify error:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Verification failed",
      },
      { status: 500 }
    );
  }
}
