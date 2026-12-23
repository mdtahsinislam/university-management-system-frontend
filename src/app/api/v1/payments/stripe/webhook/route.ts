

// // //D:\university-management-system-frontend\src\app\api\v1\payments\stripe\webhook\route.ts
// // import { NextRequest, NextResponse } from "next/server";
// // import { prisma } from "@/lib/prisma";
// // import Stripe from "stripe";

// // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
// //   apiVersion: "2024-11-20.acacia",
// // });

// // export async function POST(req: NextRequest) {
// //   const body = await req.text();
// //   const sig = req.headers.get("stripe-signature")!;

// //   let event: Stripe.Event;

// //   try {
// //     event = stripe.webhooks.constructEvent(
// //       body,
// //       sig,
// //       process.env.STRIPE_WEBHOOK_SECRET!
// //     );
// //   } catch (err: any) {
// //     return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
// //   }

// //   if (event.type === "checkout.session.completed") {
// //     const session = event.data.object as Stripe.Checkout.Session;
// //     const paymentId = session.metadata?.paymentId;

// //     if (paymentId) {
// //       await prisma.payment.update({
// //         where: { id: paymentId },
// //         data: {
// //           status: "completed",
// //           stripePaymentId: session.payment_intent as string,
// //           paidAt: new Date(),
// //         },
// //       });
// //     }
// //   }

// //   return NextResponse.json({ received: true });
// // }


// //D:\university-management-system-frontend\src\app\api\v1\payments\stripe\webhook\route.ts
// import { NextRequest, NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";
// import Stripe from "stripe";

// export const runtime = "nodejs";

// const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
// const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

// const stripe = stripeSecretKey
//   ? new Stripe(stripeSecretKey, {
//       apiVersion: "2024-11-20.acacia",
//     })
//   : null;

// export async function POST(req: NextRequest) {
//   try {
//     if (!stripe || !webhookSecret) {
//       console.error("Stripe webhook environment variables are missing.");

//       return NextResponse.json(
//         { error: "Stripe webhook is not configured." },
//         { status: 500 }
//       );
//     }

//     const body = await req.text();
//     const signature = req.headers.get("stripe-signature");

//     if (!signature) {
//       return NextResponse.json(
//         { error: "Missing Stripe signature." },
//         { status: 400 }
//       );
//     }

//     let event: Stripe.Event;

//     try {
//       event = stripe.webhooks.constructEvent(
//         body,
//         signature,
//         webhookSecret
//       );
//     } catch (err: unknown) {
//       const message =
//         err instanceof Error ? err.message : "Invalid webhook signature";

//       console.error("Stripe webhook signature error:", message);

//       return NextResponse.json(
//         { error: `Webhook Error: ${message}` },
//         { status: 400 }
//       );
//     }

//     if (event.type === "checkout.session.completed") {
//       const session = event.data.object as Stripe.Checkout.Session;
//       const paymentId = session.metadata?.paymentId;

//       if (!paymentId) {
//         console.error("Stripe session metadata is missing paymentId.");

//         return NextResponse.json(
//           { error: "Payment ID missing from Stripe session metadata." },
//           { status: 400 }
//         );
//       }

//       const paymentIntentId =
//         typeof session.payment_intent === "string"
//           ? session.payment_intent
//           : session.payment_intent?.id ?? null;

//       await prisma.payment.update({
//         where: { id: paymentId },
//         data: {
//           status: "completed",
//           stripePaymentId: paymentIntentId,
//           paidAt: new Date(),
//         },
//       });
//     }

//     return NextResponse.json({
//       received: true,
//     });
//   } catch (err: unknown) {
//     console.error("Stripe webhook processing error:", err);

//     return NextResponse.json(
//       {
//         error:
//           err instanceof Error
//             ? err.message
//             : "Webhook processing failed.",
//       },
//       { status: 500 }
//     );
//   }
// }



import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import Stripe from "stripe";

export const runtime = "nodejs";

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

const stripe = stripeSecretKey
  ? new Stripe(stripeSecretKey)
  : null;

export async function POST(req: NextRequest) {
  try {
    if (!stripe || !webhookSecret) {
      console.error("Stripe webhook environment variables are missing.");

      return NextResponse.json(
        { error: "Stripe webhook is not configured." },
        { status: 500 }
      );
    }

    const body = await req.text();
    const signature = req.headers.get("stripe-signature");

    if (!signature) {
      return NextResponse.json(
        { error: "Missing Stripe signature." },
        { status: 400 }
      );
    }

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(
        body,
        signature,
        webhookSecret
      );
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Invalid webhook signature";

      console.error("Stripe webhook signature error:", message);

      return NextResponse.json(
        { error: `Webhook Error: ${message}` },
        { status: 400 }
      );
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const paymentId = session.metadata?.paymentId;

      if (!paymentId) {
        console.error("Stripe session metadata is missing paymentId.");

        return NextResponse.json(
          {
            error: "Payment ID missing from Stripe session metadata.",
          },
          { status: 400 }
        );
      }

      const paymentIntentId =
        typeof session.payment_intent === "string"
          ? session.payment_intent
          : session.payment_intent?.id ?? null;

      await prisma.payment.update({
        where: { id: paymentId },
        data: {
          status: "completed",
          stripePaymentId: paymentIntentId,
          paidAt: new Date(),
        },
      });
    }

    return NextResponse.json({
      received: true,
    });
  } catch (err: unknown) {
    console.error("Stripe webhook processing error:", err);

    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Webhook processing failed.",
      },
      { status: 500 }
    );
  }
}
