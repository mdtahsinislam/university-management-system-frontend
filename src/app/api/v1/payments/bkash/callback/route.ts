

// // // //D:\university-management-system-frontend\src\app\api\v1\payments\bkash\callback\route.ts
// // // import { NextRequest, NextResponse } from "next/server";
// // // import { prisma } from "@/lib/prisma";
// // // import { executeBkashPayment, queryBkashPayment } from "@/lib/bkash";

// // // export async function GET(req: NextRequest) {
// // //   const { searchParams } = new URL(req.url);
// // //   const paymentId = searchParams.get("paymentId"); // our internal id
// // //   const status = searchParams.get("status");
// // //   const paymentID = searchParams.get("paymentID"); // bKash paymentID

// // //   if (!paymentId || !paymentID) {
// // //     return NextResponse.redirect(
// // //       `${process.env.NEXT_PUBLIC_APP_URL}/payment/cancel`
// // //     );
// // //   }

// // //   try {
// // //     if (status === "success" || status === "cancel" || status === "failure") {
// // //       // Execute if success
// // //       if (status === "success") {
// // //         const exec = await executeBkashPayment(paymentID);

// // //         if (exec.statusCode === "0000") {
// // //           await prisma.payment.update({
// // //             where: { id: paymentId },
// // //             data: {
// // //               status: "completed",
// // //               bkashTrxId: exec.trxID,
// // //               paidAt: new Date(),
// // //             },
// // //           });

// // //           return NextResponse.redirect(
// // //             `${process.env.NEXT_PUBLIC_APP_URL}/payment/success?method=bkash&trx=${exec.trxID}`
// // //           );
// // //         }
// // //       }

// // //       // Failed or cancelled
// // //       await prisma.payment.update({
// // //         where: { id: paymentId },
// // //         data: { status: status === "cancel" ? "cancelled" : "failed" },
// // //       });

// // //       return NextResponse.redirect(
// // //         `${process.env.NEXT_PUBLIC_APP_URL}/payment/cancel`
// // //       );
// // //     }

// // //     // Fallback query
// // //     const query = await queryBkashPayment(paymentID);
// // //     if (query.transactionStatus === "Completed") {
// // //       await prisma.payment.update({
// // //         where: { id: paymentId },
// // //         data: {
// // //           status: "completed",
// // //           bkashTrxId: query.trxID,
// // //           paidAt: new Date(),
// // //         },
// // //       });
// // //       return NextResponse.redirect(
// // //         `${process.env.NEXT_PUBLIC_APP_URL}/payment/success?method=bkash&trx=${query.trxID}`
// // //       );
// // //     }

// // //     return NextResponse.redirect(
// // //       `${process.env.NEXT_PUBLIC_APP_URL}/payment/cancel`
// // //     );
// // //   } catch (error) {
// // //     console.error("bKash callback error:", error);
// // //     return NextResponse.redirect(
// // //       `${process.env.NEXT_PUBLIC_APP_URL}/payment/cancel`
// // //     );
// // //   }
// // // }





// // //C:\Users\DELL\Downloads\bkash-route-fix\src\app\api\v1\payments\bkash\callback\route.ts

// // //D:\university-management-system-frontend\src\app\api\v1\payments\bkash\callback\route.ts
// // import { NextRequest, NextResponse } from "next/server";
// // import { prisma } from "@/lib/prisma";
// // import { executeBkashPayment, queryBkashPayment } from "@/lib/bkash";

// // function appUrl(): URL {
// //   const configured = process.env.NEXT_PUBLIC_APP_URL?.trim();
// //   if (!configured) throw new Error("NEXT_PUBLIC_APP_URL is not configured");
// //   const url = new URL(configured);
// //   if (url.protocol !== "https:") {
// //     throw new Error("NEXT_PUBLIC_APP_URL must use HTTPS");
// //   }
// //   return new URL(url.origin);
// // }

// // function redirectTo(path: string) {
// //   return NextResponse.redirect(new URL(path, appUrl()));
// // }

// // export async function GET(req: NextRequest) {
// //   const status = (req.nextUrl.searchParams.get("status") || "").toLowerCase();
// //   const bkashPaymentID = req.nextUrl.searchParams.get("paymentID");

// //   try {
// //     if (!bkashPaymentID) {
// //       console.error("bKash callback missing paymentID");
// //       return redirectTo("/payment/cancel");
// //     }

// //     // The internal paymentId is intentionally not sent in callbackURL.
// //     // Resolve our record using the bKash paymentID saved after create succeeds.
// //     const payment = await prisma.payment.findFirst({
// //       where: { bkashPaymentId: bkashPaymentID, method: "bkash" },
// //     });

// //     if (!payment) {
// //       console.error("No payment record for returned bKash paymentID");
// //       return redirectTo("/payment/cancel");
// //     }

// //     if (status === "cancel" || status === "failure") {
// //       await prisma.payment.update({
// //         where: { id: payment.id },
// //         data: { status: status === "cancel" ? "cancelled" : "failed" },
// //       });
// //       return redirectTo("/payment/cancel");
// //     }

// //     if (status !== "success") {
// //       console.warn("Unexpected bKash callback status:", status);
// //       return redirectTo("/payment/cancel");
// //     }

// //     const execute = await executeBkashPayment(bkashPaymentID);
// //     let completed =
// //       execute.statusCode === "0000" ||
// //       execute.transactionStatus === "Completed";
// //     let trxID: string | undefined = execute.trxID;

// //     if (!completed) {
// //       const query = await queryBkashPayment(bkashPaymentID);
// //       completed = query.transactionStatus === "Completed";
// //       trxID = query.trxID || trxID;
// //     }

// //     if (!completed) {
// //       await prisma.payment.update({
// //         where: { id: payment.id },
// //         data: { status: "failed" },
// //       });
// //       return redirectTo("/payment/cancel");
// //     }

// //     await prisma.payment.update({
// //       where: { id: payment.id },
// //       data: {
// //         status: "completed",
// //         bkashTrxId: trxID || null,
// //         paidAt: new Date(),
// //       },
// //     });

// //     const success = new URL("/payment/success", appUrl());
// //     success.searchParams.set("method", "bkash");
// //     if (trxID) success.searchParams.set("trx", trxID);
// //     return NextResponse.redirect(success);
// //   } catch (error) {
// //     console.error("bKash callback error:", error);
// //     const cancel = new URL("/payment/cancel", req.nextUrl.origin);
// //     return NextResponse.redirect(cancel);
// //   }
// // }


// //D:\university-management-system-frontend\src\app\api\v1\payments\bkash\callback\route.ts
// import { NextRequest, NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";
// import { executeBkashPayment, queryBkashPayment } from "@/lib/bkash";

// function getAppUrl() {
//   return process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
// }

// export async function GET(req: NextRequest) {
//   const status = (req.nextUrl.searchParams.get("status") || "").toLowerCase();
//   const bkashPaymentID = req.nextUrl.searchParams.get("paymentID");
//   const app = getAppUrl();

//   try {
//     if (!bkashPaymentID) {
//       return NextResponse.redirect(`${app}/payment/cancel`);
//     }

//     const payment = await prisma.payment.findFirst({
//       where: { bkashPaymentId: bkashPaymentID, method: "bkash" },
//     });

//     if (!payment) {
//       return NextResponse.redirect(`${app}/payment/cancel`);
//     }

//     if (status === "cancel" || status === "failure") {
//       await prisma.payment.update({
//         where: { id: payment.id },
//         data: { status: status === "cancel" ? "cancelled" : "failed" },
//       });
//       return NextResponse.redirect(`${app}/payment/cancel`);
//     }

//     if (status !== "success") {
//       return NextResponse.redirect(`${app}/payment/cancel`);
//     }

//     const execute = await executeBkashPayment(bkashPaymentID);
//     let completed =
//       execute.statusCode === "0000" ||
//       execute.transactionStatus === "Completed";
//     let trxID: string | undefined = execute.trxID;

//     if (!completed) {
//       const query = await queryBkashPayment(bkashPaymentID);
//       completed = query.transactionStatus === "Completed";
//       trxID = query.trxID || trxID;
//     }

//     if (!completed) {
//       await prisma.payment.update({
//         where: { id: payment.id },
//         data: { status: "failed" },
//       });
//       return NextResponse.redirect(`${app}/payment/cancel`);
//     }

//     await prisma.payment.update({
//       where: { id: payment.id },
//       data: {
//         status: "completed",
//         bkashTrxId: trxID || null,
//         paidAt: new Date(),
//       },
//     });

//     const successUrl = new URL("/payment/success", app);
//     successUrl.searchParams.set("method", "bkash");
//     if (trxID) successUrl.searchParams.set("trx", trxID);

//     return NextResponse.redirect(successUrl.toString());
//   } catch (error) {
//     console.error("bKash callback error:", error);
//     return NextResponse.redirect(`${app}/payment/cancel`);
//   }
// }


// Astagfirullah-Help-Me-Allah-Bismillah
//D:\university-management-system-frontend\src\app\api\v1\payments\bkash\callback\route.ts

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  executeBkashPayment,
  queryBkashPayment,
} from "@/lib/bkash";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getAppUrl() {
  const value = process.env.NEXT_PUBLIC_APP_URL;

  if (!value) {
    throw new Error("NEXT_PUBLIC_APP_URL is missing.");
  }

  return value.replace(/\/+$/, "");
}

function redirectTo(path: string) {
  return NextResponse.redirect(
    new URL(path, getAppUrl())
  );
}

export async function GET(req: NextRequest) {
  try {
    const status = (
      req.nextUrl.searchParams.get("status") || ""
    ).toLowerCase();

    const paymentID =
      req.nextUrl.searchParams.get("paymentID");

    if (!paymentID) {
      return redirectTo("/payment/cancel?reason=missing_payment_id");
    }

    // 1. Find local payment
    const payment = await prisma.payment.findFirst({
      where: {
        bkashPaymentId: paymentID,
        method: "bkash",
      },
    });

    if (!payment) {
      return redirectTo("/payment/cancel?reason=payment_not_found");
    }

    // 2. Handle failure/cancel
    if (status === "cancel" || status === "failure") {
      await prisma.payment.update({
        where: { id: payment.id },
        data: {
          status: status === "cancel" ? "cancelled" : "failed",
        },
      });

      return redirectTo("/payment/cancel");
    }

    if (status !== "success") {
      return redirectTo("/payment/cancel?reason=invalid_status");
    }

    // 3. Idempotency: already completed
    if (payment.status === "completed") {
      return redirectTo("/payment/success?method=bkash");
    }

    // 4. Execute payment
    let result;

    try {
      result = await executeBkashPayment(paymentID);
    } catch (executeError) {
      console.error("bKash execute error:", executeError);

      // Execute may time out after the customer has paid.
      // Query the transaction before marking it failed.
      result = await queryBkashPayment(paymentID);
    }

    // 5. If execute is not completed, query payment status
    if (
      result.transactionStatus !== "Completed" &&
      result.statusCode !== "0000"
    ) {
      result = await queryBkashPayment(paymentID);
    }

    // 6. Verify actual transaction status
    const completed =
      result.transactionStatus === "Completed" ||
      (
        result.statusCode === "0000" &&
        result.trxID
      );

    if (!completed) {
      await prisma.payment.update({
        where: { id: payment.id },
        data: { status: "failed" },
      });

      return redirectTo("/payment/cancel?reason=payment_not_completed");
    }

    // 7. Verify amount and currency
    const actualAmount = Number(result.amount);

    if (
      !Number.isFinite(actualAmount) ||
      actualAmount !== Number(payment.amount) ||
      result.currency !== "BDT"
    ) {
      console.error("bKash transaction verification mismatch", {
        paymentID,
        expectedAmount: payment.amount,
        actualAmount: result.amount,
        currency: result.currency,
      });

      return redirectTo("/payment/cancel?reason=verification_failed");
    }

    // 8. Verify merchant invoice
    if (
      result.merchantInvoiceNumber &&
      result.merchantInvoiceNumber !== payment.bkashInvoice
    ) {
      return redirectTo("/payment/cancel?reason=invoice_mismatch");
    }

    // 9. Save completed payment
    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        status: "completed",
        bkashTrxId: result.trxID || null,
        paidAt: new Date(),
      },
    });

    // 10. Redirect success
    const successUrl = new URL(
      "/payment/success",
      getAppUrl()
    );

    successUrl.searchParams.set("method", "bkash");

    if (result.trxID) {
      successUrl.searchParams.set("trx", result.trxID);
    }

    return NextResponse.redirect(successUrl.toString());

  } catch (error) {
    console.error("BKASH CALLBACK ERROR:", error);

    return redirectTo("/payment/cancel?reason=server_error");
  }
}