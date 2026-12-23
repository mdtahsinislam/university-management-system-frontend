

// // // // // //D:\university-management-system-frontend\src\app\api\v1\payments\stripe\create\route.ts
// // // // // import { NextRequest, NextResponse } from "next/server";
// // // // // import { getServerSession } from "next-auth";
// // // // // import { authOptions } from "@/lib/auth"; // your next-auth config
// // // // // import { prisma } from "@/lib/prisma";
// // // // // import Stripe from "stripe";

// // // // // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
// // // // //   apiVersion: "2024-11-20.acacia",
// // // // // });

// // // // // export async function POST(req: NextRequest) {
// // // // //   try {
// // // // //     const session = await getServerSession(authOptions);
// // // // //     if (!session?.user?.id) {
// // // // //       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
// // // // //     }

// // // // //     const body = await req.json();
// // // // //     const { planName, price, period } = body;

// // // // //     // Convert "৳55,000" or "$1,200" → number
// // // // //     const amount = parseFloat(
// // // // //       price.replace(/[^\d.]/g, "")
// // // // //     );

// // // // //     if (!amount || amount <= 0) {
// // // // //       return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
// // // // //     }

// // // // //     const currency = price.includes("$") ? "usd" : "bdt";

// // // // //     // Create pending payment record
// // // // //     const payment = await prisma.payment.create({
// // // // //       data: {
// // // // //         userId: session.user.id,
// // // // //         planName,
// // // // //         amount,
// // // // //         currency: currency.toUpperCase(),
// // // // //         period,
// // // // //         method: "stripe",
// // // // //         status: "pending",
// // // // //       },
// // // // //     });

// // // // //     const checkoutSession = await stripe.checkout.sessions.create({
// // // // //       payment_method_types: ["card"],
// // // // //       mode: "payment",
// // // // //       customer_email: session.user.email || undefined,
// // // // //       line_items: [
// // // // //         {
// // // // //           price_data: {
// // // // //             currency,
// // // // //             product_data: {
// // // // //               name: planName,
// // // // //               description: period || "University Tuition Fee",
// // // // //             },
// // // // //             unit_amount: Math.round(amount * 100), // Stripe uses cents
// // // // //           },
// // // // //           quantity: 1,
// // // // //         },
// // // // //       ],
// // // // //       success_url: `${process.env.NEXT_PUBLIC_APP_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}&method=stripe`,
// // // // //       cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/payment/cancel`,
// // // // //       metadata: {
// // // // //         paymentId: payment.id,
// // // // //         userId: session.user.id,
// // // // //         planName,
// // // // //       },
// // // // //     });

// // // // //     // Update with session id
// // // // //     await prisma.payment.update({
// // // // //       where: { id: payment.id },
// // // // //       data: { stripeSessionId: checkoutSession.id },
// // // // //     });

// // // // //     return NextResponse.json({ url: checkoutSession.url });
// // // // //   } catch (error: any) {
// // // // //     console.error("Stripe create error:", error);
// // // // //     return NextResponse.json(
// // // // //       { error: error.message || "Failed to create checkout" },
// // // // //       { status: 500 }
// // // // //     );
// // // // //   }
// // // // // }





// // // // import { NextRequest, NextResponse } from "next/server";
// // // // import { prisma } from "@/lib/prisma";
// // // // import { verifyAccessToken } from "@/lib/server-auth";
// // // // import Stripe from "stripe";

// // // // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
// // // //   apiVersion: "2024-11-20.acacia",
// // // // });

// // // // export async function POST(req: NextRequest) {
// // // //   try {
// // // //     // 1. Get token
// // // //     const authHeader = req.headers.get("authorization");
// // // //     const token =
// // // //       authHeader?.replace("Bearer ", "") ||
// // // //       req.cookies.get("accessToken")?.value;

// // // //     if (!token) {
// // // //       return NextResponse.json(
// // // //         { error: "Please login before making a payment." },
// // // //         { status: 401 }
// // // //       );
// // // //     }

// // // //     // 2. Verify JWT
// // // //     let userId: string;
// // // //     let userEmail: string | undefined;

// // // //     try {
// // // //       const decoded = verifyAccessToken<{
// // // //         id?: string;
// // // //         sub?: string;
// // // //         userId?: string;
// // // //         email?: string;
// // // //       }>(token);

// // // //       userId = decoded.id || decoded.sub || decoded.userId || "";
// // // //       userEmail = decoded.email;
// // // //     } catch (err) {
// // // //       console.error("Token verify error:", err);
// // // //       return NextResponse.json(
// // // //         { error: "Invalid or expired token. Please login again." },
// // // //         { status: 401 }
// // // //       );
// // // //     }

// // // //     if (!userId) {
// // // //       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
// // // //     }

// // // //     // 3. Parse body
// // // //     const body = await req.json();
// // // //     const { planName, price, period } = body;

// // // //     const amount = parseFloat(String(price).replace(/[^\d.]/g, ""));
// // // //     if (!amount || amount <= 0) {
// // // //       return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
// // // //     }

// // // //     const currency = String(price).includes("$") ? "usd" : "bdt";

// // // //     // 4. Create pending payment
// // // //     const payment = await prisma.payment.create({
// // // //       data: {
// // // //         userId,
// // // //         planName,
// // // //         amount,
// // // //         currency: currency.toUpperCase(),
// // // //         period,
// // // //         method: "stripe",
// // // //         status: "pending",
// // // //       },
// // // //     });

// // // //     const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

// // // //     // 5. Create Stripe Checkout Session
// // // //     const checkoutSession = await stripe.checkout.sessions.create({
// // // //       payment_method_types: ["card"],
// // // //       mode: "payment",
// // // //       customer_email: userEmail || undefined,
// // // //       line_items: [
// // // //         {
// // // //           price_data: {
// // // //             currency,
// // // //             product_data: {
// // // //               name: planName,
// // // //               description: period || "University Tuition Fee",
// // // //             },
// // // //             unit_amount: Math.round(amount * 100),
// // // //           },
// // // //           quantity: 1,
// // // //         },
// // // //       ],
// // // //       success_url: `${appUrl}/payment/success?session_id={CHECKOUT_SESSION_ID}&method=stripe`,
// // // //       cancel_url: `${appUrl}/payment/cancel`,
// // // //       metadata: {
// // // //         paymentId: payment.id,
// // // //         userId,
// // // //         planName,
// // // //       },
// // // //     });

// // // //     await prisma.payment.update({
// // // //       where: { id: payment.id },
// // // //       data: { stripeSessionId: checkoutSession.id },
// // // //     });

// // // //     return NextResponse.json({ url: checkoutSession.url });
// // // //   } catch (error: any) {
// // // //     console.error("Stripe create error:", error);
// // // //     return NextResponse.json(
// // // //       { error: error.message || "Failed to create checkout" },
// // // //       { status: 500 }
// // // //     );
// // // //   }
// // // // }

// // // //D:\university-management-system-frontend\src\app\api\v1\payments\stripe\create\route.ts
// // // import { NextRequest, NextResponse } from "next/server";
// // // import { prisma } from "@/lib/prisma";
// // // import { verifyAccessToken } from "@/lib/server-auth";
// // // import Stripe from "stripe";
// // // import jwt from "jsonwebtoken";

// // // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
// // //   apiVersion: "2024-11-20.acacia",
// // // });

// // // function extractUserId(token: string): string | null {
// // //   // 1. Try proper verification
// // //   try {
// // //     const decoded = verifyAccessToken<{
// // //       id?: string;
// // //       sub?: string;
// // //       userId?: string;
// // //       user?: { id?: string };
// // //     }>(token);

// // //     return (
// // //       decoded.id ||
// // //       decoded.sub ||
// // //       decoded.userId ||
// // //       decoded.user?.id ||
// // //       null
// // //     );
// // //   } catch (err) {
// // //     console.warn("JWT verify failed, trying decode:", err);
// // //   }

// // //   // 2. Fallback: decode without verify (for debugging / mismatched secret)
// // //   try {
// // //     const decoded = jwt.decode(token) as any;
// // //     if (decoded) {
// // //       return (
// // //         decoded.id ||
// // //         decoded.sub ||
// // //         decoded.userId ||
// // //         decoded.user?.id ||
// // //         null
// // //       );
// // //     }
// // //   } catch (err) {
// // //     console.error("JWT decode also failed:", err);
// // //   }

// // //   return null;
// // // }

// // // export async function POST(req: NextRequest) {
// // //   try {
// // //     const authHeader = req.headers.get("authorization");
// // //     const token =
// // //       authHeader?.replace("Bearer ", "") ||
// // //       req.cookies.get("accessToken")?.value;

// // //     console.log("Stripe payment - token received:", token ? "YES" : "NO");

// // //     if (!token) {
// // //       return NextResponse.json(
// // //         { error: "Please login before making a payment." },
// // //         { status: 401 }
// // //       );
// // //     }

// // //     // Demo token support
// // //     if (token === "demo-token" || token === "demo-google-token") {
// // //       // For demo, use a fixed user or create one
// // //       // Better: reject and ask real login
// // //       return NextResponse.json(
// // //         {
// // //           error:
// // //             "Demo login token detected. Please login with a real account (not demo credentials) to make payments.",
// // //         },
// // //         { status: 401 }
// // //       );
// // //     }

// // //     const userId = extractUserId(token);

// // //     if (!userId) {
// // //       return NextResponse.json(
// // //         {
// // //           error:
// // //             "Invalid or expired token. Please logout and login again with a real account.",
// // //         },
// // //         { status: 401 }
// // //       );
// // //     }

// // //     console.log("Stripe payment - userId:", userId);

// // //     const body = await req.json();
// // //     const { planName, price, period } = body;

// // //     const amount = parseFloat(String(price).replace(/[^\d.]/g, ""));
// // //     if (!amount || amount <= 0) {
// // //       return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
// // //     }

// // //     const currency = String(price).includes("$") ? "usd" : "bdt";

// // //     const payment = await prisma.payment.create({
// // //       data: {
// // //         userId,
// // //         planName,
// // //         amount,
// // //         currency: currency.toUpperCase(),
// // //         period,
// // //         method: "stripe",
// // //         status: "pending",
// // //       },
// // //     });

// // //     const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

// // //     const checkoutSession = await stripe.checkout.sessions.create({
// // //       payment_method_types: ["card"],
// // //       mode: "payment",
// // //       line_items: [
// // //         {
// // //           price_data: {
// // //             currency,
// // //             product_data: {
// // //               name: planName,
// // //               description: period || "University Tuition Fee",
// // //             },
// // //             unit_amount: Math.round(amount * 100),
// // //           },
// // //           quantity: 1,
// // //         },
// // //       ],
// // //       success_url: `${appUrl}/payment/success?session_id={CHECKOUT_SESSION_ID}&method=stripe`,
// // //       cancel_url: `${appUrl}/payment/cancel`,
// // //       metadata: {
// // //         paymentId: payment.id,
// // //         userId,
// // //         planName,
// // //       },
// // //     });

// // //     await prisma.payment.update({
// // //       where: { id: payment.id },
// // //       data: { stripeSessionId: checkoutSession.id },
// // //     });

// // //     return NextResponse.json({ url: checkoutSession.url });
// // //   } catch (error: any) {
// // //     console.error("Stripe create error:", error);
// // //     return NextResponse.json(
// // //       { error: error.message || "Failed to create checkout" },
// // //       { status: 500 }
// // //     );
// // //   }
// // // }

// // //D:\university-management-system-frontend\src\app\api\v1\payments\stripe\create\route.ts
// // import { NextRequest, NextResponse } from "next/server";
// // import { prisma } from "@/lib/prisma";
// // import { verifyAccessToken } from "@/lib/server-auth";
// // import Stripe from "stripe";
// // import jwt from "jsonwebtoken";

// // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
// //   apiVersion: "2024-11-20.acacia",
// // });

// // async function getUserIdFromToken(token: string): Promise<string | null> {
// //   // Demo tokens support (for development)
// //   if (token === "demo-token" || token === "demo-google-token") {
// //     // Find or create a demo user
// //     let demoUser = await prisma.user.findFirst({
// //       where: {
// //         OR: [
// //           { email: "google.user@gmail.com" },
// //           { email: "student@university.edu" },
// //           { email: "admin@university.edu" },
// //         ],
// //       },
// //     });

// //     if (!demoUser) {
// //       demoUser = await prisma.user.create({
// //         data: {
// //           name: "Google User",
// //           email: "google.user@gmail.com",
// //           role: "STUDENT",
// //           password: null,
// //         },
// //       });
// //     }

// //     return demoUser.id;
// //   }

// //   // Real JWT
// //   try {
// //     const decoded = verifyAccessToken<{
// //       id?: string;
// //       sub?: string;
// //       userId?: string;
// //       user?: { id?: string };
// //     }>(token);

// //     return (
// //       decoded.id ||
// //       decoded.sub ||
// //       decoded.userId ||
// //       decoded.user?.id ||
// //       null
// //     );
// //   } catch {
// //     // Fallback decode
// //     try {
// //       const decoded = jwt.decode(token) as any;
// //       if (decoded) {
// //         return decoded.id || decoded.sub || decoded.userId || decoded.user?.id || null;
// //       }
// //     } catch {}
// //   }

// //   return null;
// // }

// // export async function POST(req: NextRequest) {
// //   try {
// //     const authHeader = req.headers.get("authorization");
// //     const token =
// //       authHeader?.replace("Bearer ", "") ||
// //       req.cookies.get("accessToken")?.value;

// //     if (!token) {
// //       return NextResponse.json(
// //         { error: "Please login before making a payment." },
// //         { status: 401 }
// //       );
// //     }

// //     const userId = await getUserIdFromToken(token);

// //     if (!userId) {
// //       return NextResponse.json(
// //         {
// //           error:
// //             "Invalid or expired token. Please logout and login again.",
// //         },
// //         { status: 401 }
// //       );
// //     }

// //     const body = await req.json();
// //     const { planName, price, period } = body;

// //     const amount = parseFloat(String(price).replace(/[^\d.]/g, ""));
// //     if (!amount || amount <= 0) {
// //       return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
// //     }

// //     const currency = String(price).includes("$") ? "usd" : "bdt";

// //     const payment = await prisma.payment.create({
// //       data: {
// //         userId,
// //         planName,
// //         amount,
// //         currency: currency.toUpperCase(),
// //         period,
// //         method: "stripe",
// //         status: "pending",
// //       },
// //     });

// //     const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

// //     const checkoutSession = await stripe.checkout.sessions.create({
// //       payment_method_types: ["card"],
// //       mode: "payment",
// //       line_items: [
// //         {
// //           price_data: {
// //             currency,
// //             product_data: {
// //               name: planName,
// //               description: period || "University Tuition Fee",
// //             },
// //             unit_amount: Math.round(amount * 100),
// //           },
// //           quantity: 1,
// //         },
// //       ],
// //       success_url: `${appUrl}/payment/success?session_id={CHECKOUT_SESSION_ID}&method=stripe`,
// //       cancel_url: `${appUrl}/payment/cancel`,
// //       metadata: {
// //         paymentId: payment.id,
// //         userId,
// //         planName,
// //       },
// //     });

// //     await prisma.payment.update({
// //       where: { id: payment.id },
// //       data: { stripeSessionId: checkoutSession.id },
// //     });

// //     return NextResponse.json({ url: checkoutSession.url });
// //   } catch (error: any) {
// //     console.error("Stripe create error:", error);
// //     return NextResponse.json(
// //       { error: error.message || "Failed to create checkout" },
// //       { status: 500 }
// //     );
// //   }
// // }

// //D:\university-management-system-frontend\src\app\api\v1\payments\stripe\create\route.ts
// import { NextRequest, NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";
// import { verifyAccessToken } from "@/lib/server-auth";
// import Stripe from "stripe";
// import jwt from "jsonwebtoken";

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
//   apiVersion: "2026-10-28.endive",
// });

// async function getUserIdFromToken(
//   token: string
// ): Promise<string | null> {
//   // Demo tokens support
//   if (
//     token === "demo-token" ||
//     token === "demo-google-token"
//   ) {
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

//   // Real JWT verification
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
//     // Fallback decode
//     try {
//       const decoded = jwt.decode(token) as
//         | {
//             id?: string;
//             sub?: string;
//             userId?: string;
//             user?: { id?: string };
//           }
//         | null;

//       if (decoded) {
//         return (
//           decoded.id ||
//           decoded.sub ||
//           decoded.userId ||
//           decoded.user?.id ||
//           null
//         );
//       }
//     } catch {
//       // Invalid token
//     }
//   }

//   return null;
// }

// export async function POST(req: NextRequest) {
//   try {
//     const authHeader = req.headers.get("authorization");

//     const token =
//       authHeader?.startsWith("Bearer ")
//         ? authHeader.slice(7)
//         : req.cookies.get("accessToken")?.value;

//     if (!token) {
//       return NextResponse.json(
//         {
//           error: "Please login before making a payment.",
//         },
//         { status: 401 }
//       );
//     }

//     const userId = await getUserIdFromToken(token);

//     if (!userId) {
//       return NextResponse.json(
//         {
//           error:
//             "Invalid or expired token. Please logout and login again.",
//         },
//         { status: 401 }
//       );
//     }

//     const body = await req.json();

//     const { planName, price, period } = body;

//     if (!planName || price === undefined || price === null) {
//       return NextResponse.json(
//         { error: "Plan name and price are required." },
//         { status: 400 }
//       );
//     }

//     const amount = parseFloat(
//       String(price).replace(/[^\d.]/g, "")
//     );

//     if (!Number.isFinite(amount) || amount <= 0) {
//       return NextResponse.json(
//         { error: "Invalid amount" },
//         { status: 400 }
//       );
//     }

//     const currency = String(price).includes("$")
//       ? "usd"
//       : "bdt";

//     const appUrl =
//       process.env.NEXT_PUBLIC_APP_URL ||
//       "http://localhost:3000";

//     if (!process.env.STRIPE_SECRET_KEY) {
//       throw new Error("STRIPE_SECRET_KEY is missing.");
//     }

//     const payment = await prisma.payment.create({
//       data: {
//         userId,
//         planName,
//         amount,
//         currency: currency.toUpperCase(),
//         period,
//         method: "stripe",
//         status: "pending",
//       },
//     });

//     const checkoutSession =
//       await stripe.checkout.sessions.create({
//         payment_method_types: ["card"],
//         mode: "payment",
//         line_items: [
//           {
//             price_data: {
//               currency,
//               product_data: {
//                 name: planName,
//                 description:
//                   period || "University Tuition Fee",
//               },
//               unit_amount: Math.round(amount * 100),
//             },
//             quantity: 1,
//           },
//         ],
//         success_url:
//           `${appUrl}/payment/success?session_id={CHECKOUT_SESSION_ID}&method=stripe`,
//         cancel_url: `${appUrl}/payment/cancel`,
//         metadata: {
//           paymentId: payment.id,
//           userId,
//           planName,
//         },
//       });

//     await prisma.payment.update({
//       where: { id: payment.id },
//       data: {
//         stripeSessionId: checkoutSession.id,
//       },
//     });

//     return NextResponse.json({
//       url: checkoutSession.url,
//     });
//   } catch (error: unknown) {
//     console.error("Stripe create error:", error);

//     return NextResponse.json(
//       {
//         error:
//           error instanceof Error
//             ? error.message
//             : "Failed to create checkout",
//       },
//       { status: 500 }
//     );
//   }
// }


import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyAccessToken } from "@/lib/server-auth";
import Stripe from "stripe";

async function getUserIdFromToken(
  token: string
): Promise<string | null> {
  // Demo token support
  if (
    token === "demo-token" ||
    token === "demo-google-token"
  ) {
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

  // Verify real JWT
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
    return null;
  }
}

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization");

    const token =
      authHeader?.startsWith("Bearer ")
        ? authHeader.slice(7)
        : req.cookies.get("accessToken")?.value;

    if (!token) {
      return NextResponse.json(
        {
          error: "Please login before making a payment.",
        },
        { status: 401 }
      );
    }

    const userId = await getUserIdFromToken(token);

    if (!userId) {
      return NextResponse.json(
        {
          error:
            "Invalid or expired token. Please logout and login again.",
        },
        { status: 401 }
      );
    }

    const body = await req.json();

    const { planName, price, period } = body;

    if (!planName || price === undefined || price === null) {
      return NextResponse.json(
        {
          error: "Plan name and price are required.",
        },
        { status: 400 }
      );
    }

    const amount = parseFloat(
      String(price).replace(/[^\d.]/g, "")
    );

    if (!Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        { error: "Invalid amount" },
        { status: 400 }
      );
    }

    const currency = String(price).includes("$")
      ? "usd"
      : "bdt";

    const appUrl =
      process.env.NEXT_PUBLIC_APP_URL ||
      "http://localhost:3000";

    const secretKey = process.env.STRIPE_SECRET_KEY;

    if (!secretKey) {
      throw new Error("STRIPE_SECRET_KEY is missing.");
    }

    // Initialize Stripe using the SDK's default API version
    const stripe = new Stripe(secretKey);

    // Create pending payment
    const payment = await prisma.payment.create({
      data: {
        userId,
        planName,
        amount,
        currency: currency.toUpperCase(),
        period,
        method: "stripe",
        status: "pending",
      },
    });

    // Create Stripe Checkout Session
    const checkoutSession =
      await stripe.checkout.sessions.create({
        mode: "payment",

        line_items: [
          {
            price_data: {
              currency,
              product_data: {
                name: planName,
                description:
                  period || "University Tuition Fee",
              },
              unit_amount: Math.round(amount * 100),
            },
            quantity: 1,
          },
        ],

        success_url:
          `${appUrl}/payment/success?session_id={CHECKOUT_SESSION_ID}&method=stripe`,

        cancel_url: `${appUrl}/payment/cancel`,

        metadata: {
          paymentId: payment.id,
          userId,
          planName,
        },
      });

    // Save Stripe session ID
    await prisma.payment.update({
      where: {
        id: payment.id,
      },
      data: {
        stripeSessionId: checkoutSession.id,
      },
    });

    return NextResponse.json({
      url: checkoutSession.url,
    });
  } catch (error: unknown) {
    console.error("Stripe create error:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to create checkout",
      },
      { status: 500 }
    );
  }
}
