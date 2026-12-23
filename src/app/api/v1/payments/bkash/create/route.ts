

// // // //D:\university-management-system-frontend\src\app\api\v1\payments\bkash\create\route.ts

// // // import { NextRequest, NextResponse } from "next/server";
// // // import { prisma } from "@/lib/prisma";
// // // import { createBkashPayment } from "@/lib/bkash";
// // // import { verifyAccessToken } from "@/lib/server-auth";
// // // import { randomBytes } from "crypto";
// // // import jwt from "jsonwebtoken";

// // // async function getUserIdFromToken(token: string): Promise<string | null> {
// // //   if (token === "demo-token" || token === "demo-google-token") {
// // //     let demoUser = await prisma.user.findFirst({
// // //       where: {
// // //         OR: [
// // //           { email: "google.user@gmail.com" },
// // //           { email: "student@university.edu" },
// // //           { email: "admin@university.edu" },
// // //         ],
// // //       },
// // //     });

// // //     if (!demoUser) {
// // //       demoUser = await prisma.user.create({
// // //         data: {
// // //           name: "Google User",
// // //           email: "google.user@gmail.com",
// // //           role: "STUDENT",
// // //           password: null,
// // //         },
// // //       });
// // //     }

// // //     return demoUser.id;
// // //   }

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
// // //   } catch {
// // //     try {
// // //       const decoded = jwt.decode(token) as any;
// // //       if (decoded) {
// // //         return decoded.id || decoded.sub || decoded.userId || decoded.user?.id || null;
// // //       }
// // //     } catch {}
// // //   }

// // //   return null;
// // // }

// // // export async function POST(req: NextRequest) {
// // //   try {
// // //     const authHeader = req.headers.get("authorization");
// // //     const token =
// // //       authHeader?.replace("Bearer ", "") ||
// // //       req.cookies.get("accessToken")?.value;

// // //     if (!token) {
// // //       return NextResponse.json(
// // //         { error: "Please login before making a payment." },
// // //         { status: 401 }
// // //       );
// // //     }

// // //     const userId = await getUserIdFromToken(token);

// // //     if (!userId) {
// // //       return NextResponse.json(
// // //         { error: "Invalid or expired token. Please logout and login again." },
// // //         { status: 401 }
// // //       );
// // //     }

// // //     const { planName, price, period } = await req.json();

// // //     const amount = parseFloat(String(price).replace(/[^\d.]/g, ""));
// // //     if (!amount || amount <= 0) {
// // //       return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
// // //     }

// // //     const invoice = `UMS-${Date.now()}-${randomBytes(3).toString("hex")}`;

// // //     const payment = await prisma.payment.create({
// // //       data: {
// // //         userId,
// // //         planName,
// // //         amount,
// // //         currency: "BDT",
// // //         period,
// // //         method: "bkash",
// // //         status: "pending",
// // //         bkashInvoice: invoice,
// // //       },
// // //     });

// // //     const callbackURL = `${
// // //       process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
// // //     }/api/v1/payments/bkash/callback?paymentId=${payment.id}`;

// // //     const bkashRes = await createBkashPayment({
// // //       amount: amount.toFixed(2),
// // //       invoice,
// // //       callbackURL,
// // //     });

// // //     if (
// // //       bkashRes.statusCode !== "0000" &&
// // //       bkashRes.statusMessage !== "Successful"
// // //     ) {
// // //       await prisma.payment.update({
// // //         where: { id: payment.id },
// // //         data: { status: "failed" },
// // //       });
// // //       return NextResponse.json(
// // //         { error: bkashRes.statusMessage || "bKash create failed" },
// // //         { status: 400 }
// // //       );
// // //     }

// // //     await prisma.payment.update({
// // //       where: { id: payment.id },
// // //       data: { bkashPaymentId: bkashRes.paymentID },
// // //     });

// // //     return NextResponse.json({
// // //       paymentID: bkashRes.paymentID,
// // //       bkashURL: bkashRes.bkashURL,
// // //     });
// // //   } catch (error: any) {
// // //     console.error("bKash create error:", error);
// // //     return NextResponse.json(
// // //       { error: error.message || "Failed to create bKash payment" },
// // //       { status: 500 }
// // //     );
// // //   }
// // // }



// // //D:\university-management-system-frontend\src\app\api\v1\payments\bkash\create\route.ts

// // import { NextRequest, NextResponse } from "next/server";
// // import { prisma } from "@/lib/prisma";
// // import { createBkashPayment } from "@/lib/bkash";
// // import { verifyAccessToken } from "@/lib/server-auth";
// // import { randomBytes } from "crypto";
// // import jwt from "jsonwebtoken";

// // async function getUserIdFromToken(token: string): Promise<string | null> {
// //   if (token === "demo-token" || token === "demo-google-token") {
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
// //     try {
// //       const decoded = jwt.decode(token) as any;
// //       if (decoded) {
// //         return (
// //           decoded.id ||
// //           decoded.sub ||
// //           decoded.userId ||
// //           decoded.user?.id ||
// //           null
// //         );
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
// //         { error: "Invalid or expired token. Please logout and login again." },
// //         { status: 401 }
// //       );
// //     }

// //     const { planName, price, period } = await req.json();

// //     const amount = parseFloat(String(price).replace(/[^\d.]/g, ""));
// //     if (!amount || amount <= 0) {
// //       return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
// //     }

// //     const invoice = `UMS-${Date.now()}-${randomBytes(3).toString("hex")}`;

// //     const payment = await prisma.payment.create({
// //       data: {
// //         userId,
// //         planName,
// //         amount,
// //         currency: "BDT",
// //         period,
// //         method: "bkash",
// //         status: "pending",
// //         bkashInvoice: invoice,
// //       },
// //     });

// //     // ⚠️ এখানে আপনার ngrok URL hardcode করা আছে (test এর জন্য)
// //     // পরে .env দিয়ে কাজ করলে hardcode সরিয়ে দিতে পারবেন
// //     const baseUrl =
// //       process.env.NEXT_PUBLIC_APP_URL ||
// //       "https://sprang-dial-cross.ngrok-free.dev";

// //     const callbackURL = `${baseUrl}/api/v1/payments/bkash/callback?paymentId=${payment.id}`;

// //     // Terminal এ দেখাবে কোন URL পাঠানো হচ্ছে
// //     console.log("========== bKash Callback URL ==========");
// //     console.log("NEXT_PUBLIC_APP_URL =", process.env.NEXT_PUBLIC_APP_URL);
// //     console.log("callbackURL =", callbackURL);
// //     console.log("========================================");

// //     const bkashRes = await createBkashPayment({
// //       amount: amount.toFixed(2),
// //       invoice,
// //       callbackURL,
// //     });

// //     console.log("bKash Response:", bkashRes);

// //     if (
// //       bkashRes.statusCode !== "0000" &&
// //       bkashRes.statusMessage !== "Successful"
// //     ) {
// //       await prisma.payment.update({
// //         where: { id: payment.id },
// //         data: { status: "failed" },
// //       });
// //       return NextResponse.json(
// //         { error: bkashRes.statusMessage || "bKash create failed" },
// //         { status: 400 }
// //       );
// //     }

// //     await prisma.payment.update({
// //       where: { id: payment.id },
// //       data: { bkashPaymentId: bkashRes.paymentID },
// //     });

// //     return NextResponse.json({
// //       paymentID: bkashRes.paymentID,
// //       bkashURL: bkashRes.bkashURL,
// //     });
// //   } catch (error: any) {
// //     console.error("bKash create error:", error);
// //     return NextResponse.json(
// //       { error: error.message || "Failed to create bKash payment" },
// //       { status: 500 }
// //     );
// //   }
// // }

// // //C:\Users\DELL\Downloads\bkash-route-fix\src\app\api\v1\payments\bkash\create\route.ts
// // import { NextRequest, NextResponse } from "next/server";
// // import { prisma } from "@/lib/prisma";
// // import { createBkashPayment } from "@/lib/bkash";
// // import { verifyAccessToken } from "@/lib/server-auth";
// // import { randomBytes } from "crypto";
// // import jwt from "jsonwebtoken";

// // async function getUserIdFromToken(token: string): Promise<string | null> {
// //   if (token === "demo-token" || token === "demo-google-token") {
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
// //     try {
// //       const decoded = jwt.decode(token) as any;
// //       if (decoded) {
// //         return (
// //           decoded.id ||
// //           decoded.sub ||
// //           decoded.userId ||
// //           decoded.user?.id ||
// //           null
// //         );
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
// //         { error: "Invalid or expired token. Please logout and login again." },
// //         { status: 401 }
// //       );
// //     }

// //     const { planName, price, period } = await req.json();

// //     const amount = parseFloat(String(price).replace(/[^\d.]/g, ""));
// //     if (!amount || amount <= 0) {
// //       return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
// //     }

// //     const invoice = `UMS-${Date.now()}-${randomBytes(3).toString("hex")}`;

// //     const payment = await prisma.payment.create({
// //       data: {
// //         userId,
// //         planName,
// //         amount,
// //         currency: "BDT",
// //         period,
// //         method: "bkash",
// //         status: "pending",
// //         bkashInvoice: invoice,
// //       },
// //     });

// //     // bKash requires a publicly reachable HTTPS callback URL.
// //     // Keep this URL free of query parameters; bKash appends paymentID/status.
// //     const configuredAppUrl = process.env.NEXT_PUBLIC_APP_URL?.trim();
// //     if (!configuredAppUrl) {
// //       throw new Error("NEXT_PUBLIC_APP_URL is not configured");
// //     }

// //     const appUrl = new URL(configuredAppUrl);
// //     if (appUrl.protocol !== "https:") {
// //       throw new Error("NEXT_PUBLIC_APP_URL must use HTTPS for bKash");
// //     }
// //     if (appUrl.search || appUrl.hash) {
// //       throw new Error("NEXT_PUBLIC_APP_URL must not contain query parameters or a hash");
// //     }

// //     const callbackURL = new URL(
// //       "/api/v1/payments/bkash/callback",
// //       appUrl.origin
// //     ).toString();

// //     console.log("bKash callback URL:", callbackURL);

// //     const bkashRes = await createBkashPayment({
// //       amount: amount.toFixed(2),
// //       invoice,
// //       callbackURL,
// //     });

// //     console.log("bKash Response:", bkashRes);

// //     if (
// //       bkashRes.statusCode !== "0000" ||
// //       !bkashRes.paymentID ||
// //       !bkashRes.bkashURL
// //     ) {
// //       await prisma.payment.update({
// //         where: { id: payment.id },
// //         data: { status: "failed" },
// //       });
// //       return NextResponse.json(
// //         {
// //           error: bkashRes.statusMessage || "bKash create failed",
// //           statusCode: bkashRes.statusCode || null,
// //         },
// //         { status: 400 }
// //       );
// //     }

// //     await prisma.payment.update({
// //       where: { id: payment.id },
// //       data: { bkashPaymentId: bkashRes.paymentID },
// //     });

// //     return NextResponse.json({
// //       paymentID: bkashRes.paymentID,
// //       bkashURL: bkashRes.bkashURL,
// //     });
// //   } catch (error: any) {
// //     console.error("bKash create error:", error);
// //     return NextResponse.json(
// //       { error: error.message || "Failed to create bKash payment" },
// //       { status: 500 }
// //     );
// //   }
// // }

// //D:\university-management-system-frontend\src\app\api\v1\payments\bkash\create\route.ts



// //D:\university-management-system-frontend\src\app\api\v1\payments\bkash\create\route.ts


// // //D:\university-management-system-frontend\src\app\api\v1\payments\bkash\create\route.ts

// // import { NextRequest, NextResponse } from "next/server";
// // import { prisma } from "@/lib/prisma";
// // import { createBkashPayment } from "@/lib/bkash";
// // import { verifyAccessToken } from "@/lib/server-auth";
// // import { randomBytes } from "crypto";
// // import jwt from "jsonwebtoken";

// // async function getUserIdFromToken(token: string): Promise<string | null> {
// //   if (token === "demo-token" || token === "demo-google-token") {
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
// //     try {
// //       const decoded = jwt.decode(token) as any;
// //       if (decoded) {
// //         return (
// //           decoded.id ||
// //           decoded.sub ||
// //           decoded.userId ||
// //           decoded.user?.id ||
// //           null
// //         );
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
// //         { error: "Invalid or expired token. Please logout and login again." },
// //         { status: 401 }
// //       );
// //     }

// //     const { planName, price, period } = await req.json();

// //     const amount = parseFloat(String(price).replace(/[^\d.]/g, ""));
// //     if (!amount || amount <= 0) {
// //       return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
// //     }

// //     const invoice = `UMS-${Date.now()}-${randomBytes(3).toString("hex")}`;

// //     const payment = await prisma.payment.create({
// //       data: {
// //         userId,
// //         planName,
// //         amount,
// //         currency: "BDT",
// //         period,
// //         method: "bkash",
// //         status: "pending",
// //         bkashInvoice: invoice,
// //       },
// //     });

// //     // শুধুমাত্র BKASH_CALLBACK_URL ব্যবহার করুন (HTTPS ngrok)
// //     const callbackURL = process.env.BKASH_CALLBACK_URL?.trim();

// //     if (!callbackURL) {
// //       throw new Error("BKASH_CALLBACK_URL is not configured in .env");
// //     }

// //     if (!callbackURL.startsWith("https://")) {
// //       throw new Error("BKASH_CALLBACK_URL must use HTTPS");
// //     }

// //     console.log("bKash callback URL:", callbackURL);

// //     const bkashRes = await createBkashPayment({
// //       amount: amount.toFixed(2),
// //       invoice,
// //       callbackURL,
// //     });

// //     console.log("bKash Response:", bkashRes);

// //     if (
// //       bkashRes.statusCode !== "0000" ||
// //       !bkashRes.paymentID ||
// //       !bkashRes.bkashURL
// //     ) {
// //       await prisma.payment.update({
// //         where: { id: payment.id },
// //         data: { status: "failed" },
// //       });
// //       return NextResponse.json(
// //         {
// //           error: bkashRes.statusMessage || "bKash create failed",
// //           statusCode: bkashRes.statusCode || null,
// //         },
// //         { status: 400 }
// //       );
// //     }

// //     // paymentID সেভ করুন
// //     await prisma.payment.update({
// //       where: { id: payment.id },
// //       data: { bkashPaymentId: bkashRes.paymentID },
// //     });

// //     return NextResponse.json({
// //       paymentID: bkashRes.paymentID,
// //       bkashURL: bkashRes.bkashURL,
// //     });
// //   } catch (error: any) {
// //     console.error("bKash create error:", error);
// //     return NextResponse.json(
// //       { error: error.message || "Failed to create bKash payment" },
// //       { status: 500 }
// //     );
// //   }
// // }

// // Astagfirullah-Allah-Help-me-to-Run-Bkash

// //D:\university-management-system-frontend\src\app\api\v1\payments\bkash\create\route.ts
// import "server-only";

// const BKASH_BASE_URL = (
//   process.env.BKASH_BASE_URL ||
//   "https://tokenized.sandbox.bka.sh/v1.2.0-beta"
// ).replace(/\/+$/, "");

// const USERNAME = process.env.BKASH_USERNAME;
// const PASSWORD = process.env.BKASH_PASSWORD;
// const APP_KEY = process.env.BKASH_APP_KEY;
// const APP_SECRET = process.env.BKASH_APP_SECRET;

// type BkashResponse = {
//   statusCode?: string;
//   statusMessage?: string;
//   id_token?: string;
//   expires_in?: number;
//   paymentID?: string;
//   bkashURL?: string;
//   transactionStatus?: string;
//   trxID?: string;
//   amount?: string;
//   currency?: string;
//   merchantInvoiceNumber?: string;
//   [key: string]: unknown;
// };

// let cachedToken: {
//   token: string;
//   expiresAt: number;
// } | null = null;

// function validateCredentials() {
//   if (!USERNAME || !PASSWORD || !APP_KEY || !APP_SECRET) {
//     throw new Error("Missing bKash environment credentials");
//   }
// }

// async function bkashRequest(
//   endpoint: string,
//   options: RequestInit = {}
// ): Promise<BkashResponse> {
//   const response = await fetch(
//     `${BKASH_BASE_URL}${endpoint}`,
//     {
//       ...options,
//       cache: "no-store",
//       signal: AbortSignal.timeout(30000),
//     }
//   );

//   const raw = await response.text();

//   let data: BkashResponse;

//   try {
//     data = JSON.parse(raw);
//   } catch {
//     throw new Error(
//       `Invalid bKash response. HTTP ${response.status}`
//     );
//   }

//   if (!response.ok) {
//     throw new Error(
//       data.statusMessage ||
//       `bKash API HTTP ${response.status}`
//     );
//   }

//   return data;
// }

// // 1. Grant token
// export async function getBkashToken(): Promise<string> {
//   validateCredentials();

//   if (
//     cachedToken &&
//     Date.now() < cachedToken.expiresAt
//   ) {
//     return cachedToken.token;
//   }

//   const data = await bkashRequest(
//     "/tokenized/checkout/token/grant",
//     {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Accept: "application/json",
//         username: USERNAME!,
//         password: PASSWORD!,
//       },
//       body: JSON.stringify({
//         app_key: APP_KEY,
//         app_secret: APP_SECRET,
//       }),
//     }
//   );

//   if (
//     data.statusCode !== "0000" ||
//     !data.id_token
//   ) {
//     throw new Error(
//       data.statusMessage || "bKash token generation failed"
//     );
//   }

//   const expiresIn = Number(data.expires_in || 3600);

//   cachedToken = {
//     token: data.id_token,
//     expiresAt: Date.now() + Math.max(60, expiresIn - 300) * 1000,
//   };

//   return data.id_token;
// }

// // Common headers
// async function getPaymentHeaders() {
//   const token = await getBkashToken();

//   return {
//     "Content-Type": "application/json",
//     Accept: "application/json",
//     Authorization: token,
//     "X-App-Key": APP_KEY!,
//   };
// }

// // 2. Create payment
// export async function createBkashPayment(params: {
//   amount: string;
//   invoice: string;
//   callbackURL: string;
// }) {
//   const headers = await getPaymentHeaders();

//   const callback = new URL(params.callbackURL);

//   if (callback.protocol !== "https:") {
//     throw new Error("bKash callback must use HTTPS");
//   }

//   if (callback.search || callback.hash) {
//     throw new Error(
//       "Callback URL must not contain query parameters or hash"
//     );
//   }

//   const body = {
//     mode: "0011",
//     payerReference: params.invoice,
//     callbackURL: callback.toString(),
//     amount: params.amount,
//     currency: "BDT",
//     intent: "sale",
//     merchantInvoiceNumber: params.invoice,
//   };

//   const data = await bkashRequest(
//     "/tokenized/checkout/create",
//     {
//       method: "POST",
//       headers,
//       body: JSON.stringify(body),
//     }
//   );

//   if (
//     data.statusCode !== "0000" ||
//     !data.paymentID ||
//     !data.bkashURL
//   ) {
//     throw new Error(
//       data.statusMessage || "bKash payment creation failed"
//     );
//   }

//   return data;
// }

// // 3. Execute payment
// export async function executeBkashPayment(
//   paymentID: string
// ) {
//   const headers = await getPaymentHeaders();

//   return bkashRequest(
//     "/tokenized/checkout/execute",
//     {
//       method: "POST",
//       headers,
//       body: JSON.stringify({ paymentID }),
//     }
//   );
// }

// // 4. Query payment status
// export async function queryBkashPayment(
//   paymentID: string
// ) {
//   const headers = await getPaymentHeaders();

//   return bkashRequest(
//     "/tokenized/checkout/payment/status",
//     {
//       method: "POST",
//       headers,
//       body: JSON.stringify({ paymentID }),
//     }
//   );
// }


import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { prisma } from "@/lib/prisma";
import { verifyAccessToken } from "@/lib/server-auth";
import { createBkashPayment } from "@/lib/bkash";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Server-side plan prices.
// Frontend থেকে পাঠানো price কখনো বিশ্বাস করা হবে না।
const PLAN_PRICES: Record<
  string,
  { amount: number; period: string }
> = {
  "Undergraduate (General)": { amount: 45000, period: "per semester" },
  "Undergraduate (CSE)": { amount: 55000, period: "per semester" },
  "Undergraduate (Software Eng.)": { amount: 54000, period: "per semester" },
  "Undergraduate (EEE)": { amount: 52000, period: "per semester" },
  "Undergraduate (Civil)": { amount: 50000, period: "per semester" },
  "Undergraduate (Mechanical)": { amount: 51000, period: "per semester" },
  "Undergraduate (BBA)": { amount: 48000, period: "per semester" },
  "Undergraduate (BBA Finance)": { amount: 49000, period: "per semester" },
  "Undergraduate (Pharmacy)": { amount: 58000, period: "per semester" },
  "Undergraduate (English)": { amount: 40000, period: "per semester" },
  "Undergraduate (Mathematics)": { amount: 42000, period: "per semester" },
  "Undergraduate (Law — LL.B.)": { amount: 46000, period: "per semester" },
  "Undergraduate (Architecture)": { amount: 60000, period: "per semester" },
  "Undergraduate (Nursing)": { amount: 47000, period: "per semester" },
  "Undergraduate (Economics)": { amount: 43000, period: "per semester" },
  "Undergraduate (Physics)": { amount: 44000, period: "per semester" },
  "Undergraduate (Chemistry)": { amount: 44000, period: "per semester" },
  "Undergraduate (Textile)": { amount: 48000, period: "per semester" },

  "Graduate (M.Sc. CSE)": { amount: 65000, period: "per semester" },
  "Graduate (M.Sc. Data Science)": { amount: 68000, period: "per semester" },
  "Graduate (M.Sc. EEE)": { amount: 62000, period: "per semester" },
  "Graduate (MBA)": { amount: 70000, period: "per semester" },
  "Graduate (Executive MBA)": { amount: 85000, period: "per semester" },
  "Graduate (M.A. English)": { amount: 45000, period: "per semester" },
  "Graduate (M.Pharm)": { amount: 68000, period: "per semester" },
  "Graduate (LL.M.)": { amount: 50000, period: "per semester" },
  "Graduate (M.Arch)": { amount: 72000, period: "per semester" },

  "Certificate — Web Development": { amount: 15000, period: "per program" },
  "Certificate — Data Science": { amount: 18000, period: "per program" },
  "Certificate — Cybersecurity": { amount: 20000, period: "per program" },
  "Certificate — Digital Marketing": { amount: 12000, period: "per program" },
  "Certificate — Graphic Design": { amount: 14000, period: "per program" },
  "Certificate — Spoken English": { amount: 8000, period: "per program" },
  "Diploma — Computer Science": { amount: 35000, period: "per year" },
  "Diploma — Business Studies": { amount: 32000, period: "per year" },

  "Evening Program (Undergraduate)": { amount: 38000, period: "per semester" },
  "Weekend MBA": { amount: 55000, period: "per semester" },
  "Hostel + Mess Package": { amount: 25000, period: "per semester" },
  "Single Room Hostel": { amount: 40000, period: "per semester" },
  "Lab & Resource Fee": { amount: 5000, period: "per semester" },
  "Admission Application Fee": { amount: 1000, period: "one-time" },
};

type AccessTokenPayload = {
  id?: string;
  userId?: string;
  sub?: string;
};

export async function POST(req: NextRequest) {
  let localPaymentId: string | null = null;

  try {
    // 1. Verify logged-in user
    const authorization = req.headers.get("authorization");

    if (!authorization?.startsWith("Bearer ")) {
      return NextResponse.json(
        { success: false, error: "Authentication required. Please log in." },
        { status: 401 }
      );
    }

    const token = authorization.slice(7).trim();

    if (!token) {
      return NextResponse.json(
        { success: false, error: "Access token is missing." },
        { status: 401 }
      );
    }

    let decoded: AccessTokenPayload;

    try {
      decoded = verifyAccessToken<AccessTokenPayload>(token);
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid or expired access token. Please log in again." },
        { status: 401 }
      );
    }

    const userId = decoded.id || decoded.userId || decoded.sub;

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Your access token does not contain a user ID. Check the login token payload.",
        },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "User account was not found." },
        { status: 401 }
      );
    }

    // 2. Read selected plan
    const body = await req.json();

    const planName =
      typeof body.planName === "string" ? body.planName.trim() : "";

    const requestedPeriod =
      typeof body.period === "string" ? body.period.trim() : "";

    if (!planName) {
      return NextResponse.json(
        { success: false, error: "Please select a valid plan." },
        { status: 400 }
      );
    }

    // 3. Get trusted amount from server-side plan list
    const selectedPlan = PLAN_PRICES[planName];

    if (!selectedPlan) {
      return NextResponse.json(
        { success: false, error: "This plan is not available for bKash payment." },
        { status: 400 }
      );
    }

    if (requestedPeriod !== selectedPlan.period) {
      return NextResponse.json(
        { success: false, error: "Invalid plan billing period." },
        { status: 400 }
      );
    }

    const amount = selectedPlan.amount;

    // bKash checkout in this integration is configured for BDT.
    // International Student Fee ($1,200) is intentionally not included.

    // 4. Validate callback URL
    const callbackURL = process.env.BKASH_CALLBACK_URL;

    if (!callbackURL) {
      throw new Error("BKASH_CALLBACK_URL is missing from environment variables.");
    }

    const callback = new URL(callbackURL);

    if (callback.protocol !== "https:") {
      throw new Error("BKASH_CALLBACK_URL must use a public HTTPS URL.");
    }

    // 5. Create local pending payment record
    const invoice = `UMS-${Date.now()}-${randomUUID().slice(0, 8)}`;

    const payment = await prisma.payment.create({
      data: {
        userId: user.id,
        planName,
        amount,
        currency: "BDT",
        period: selectedPlan.period,
        method: "bkash",
        status: "pending",
        bkashInvoice: invoice,
      },
    });

    localPaymentId = payment.id;

    // 6. Create payment at bKash
    const bkashResult = await createBkashPayment({
      amount: amount.toFixed(2),
      invoice,
      callbackURL: callback.toString(),
    });

    // 7. Save bKash payment ID
    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        bkashPaymentId: bkashResult.paymentID,
      },
    });

    // 8. Send checkout URL to frontend
    return NextResponse.json(
      {
        success: true,
        message: "bKash payment created successfully.",
        paymentID: bkashResult.paymentID,
        bkashURL: bkashResult.bkashURL,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("BKASH CREATE PAYMENT ERROR:", error);

    // Mark the local payment failed if creation did not complete.
    if (localPaymentId) {
      try {
        await prisma.payment.update({
          where: { id: localPaymentId },
          data: { status: "failed" },
        });
      } catch (dbError) {
        console.error("Could not update failed bKash payment:", dbError);
      }
    }

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unable to create bKash payment.",
      },
      { status: 500 }
    );
  }
}