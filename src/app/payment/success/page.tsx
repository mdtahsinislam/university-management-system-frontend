
// // // //D:\university-management-system-frontend\src\app\payment\success\page.tsx
// // // "use client";

// // // import { useSearchParams } from "next/navigation";
// // // import Link from "next/link";
// // // import { CheckCircle2 } from "lucide-react";
// // // import { Navbar } from "@/components/layout/Navbar";
// // // import { Footer } from "@/components/layout/Footer";

// // // export default function PaymentSuccessPage() {
// // //   const searchParams = useSearchParams();
// // //   const method = searchParams.get("method");
// // //   const trx = searchParams.get("trx");

// // //   return (
// // //     <div className="min-h-screen bg-slate-50 dark:bg-[#070b14]">
// // //       <Navbar />
// // //       <main className="max-w-lg mx-auto px-4 py-24 text-center">
// // //         <div className="inline-flex h-20 w-20 rounded-full bg-green-500/10 items-center justify-center mb-6">
// // //           <CheckCircle2 className="h-10 w-10 text-green-500" />
// // //         </div>

// // //         <h1 className="text-3xl font-bold mb-3">Payment Successful!</h1>
// // //         <p className="text-slate-600 dark:text-slate-400 mb-6">
// // //           Thank you. Your payment has been received and recorded.
// // //         </p>

// // //         {trx && (
// // //           <p className="text-sm text-slate-500 mb-8">
// // //             Transaction ID: <span className="font-mono">{trx}</span>
// // //           </p>
// // //         )}

// // //         <div className="flex flex-col sm:flex-row gap-3 justify-center">
// // //           <Link href="/dashboard" className="btn-primary">
// // //             Go to Dashboard
// // //           </Link>
// // //           <Link href="/pricing" className="btn-secondary">
// // //             Back to Pricing
// // //           </Link>
// // //         </div>
// // //       </main>
// // //       <Footer />
// // //     </div>
// // //   );
// // // }




// // //D:\university-management-system-frontend\src\app\payment\success\page.tsx

// // "use client";

// // import Link from "next/link";
// // import { useSearchParams } from "next/navigation";

// // export default function PaymentSuccessPage() {
// //   const searchParams = useSearchParams();

// //   const method = searchParams.get("method");
// //   const trx = searchParams.get("trx");

// //   return (
// //     <main className="min-h-screen flex items-center justify-center bg-gray-50 p-5">
// //       <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
// //         <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600">
// //           ✓
// //         </div>

// //         <h1 className="text-2xl font-bold text-gray-900">
// //           Payment Successful!
// //         </h1>

// //         <p className="mt-3 text-gray-600">
// //           Your payment has been successfully verified.
// //         </p>

// //         <p className="mt-3 text-sm text-gray-500">
// //           Payment Method: {method || "Unknown"}
// //         </p>

// //         {trx && (
// //           <p className="mt-2 break-all text-sm text-gray-500">
// //             Transaction ID: {trx}
// //           </p>
// //         )}

// //         <Link
// //           href="/"
// //           className="mt-7 block rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
// //         >
// //           Back to Home
// //         </Link>
// //       </div>
// //     </main>
// //   );
// // }

// //D:\university-management-system-frontend\src\app\payment\success\page.tsx
// "use client";

// import { useEffect, useState } from "react";
// import { useSearchParams } from "next/navigation";
// import Link from "next/link";
// import { CheckCircle2, Loader2 } from "lucide-react";
// import { Navbar } from "@/components/layout/Navbar";
// import { Footer } from "@/components/layout/Footer";

// export default function PaymentSuccessPage() {
//   const searchParams = useSearchParams();
//   const method = searchParams.get("method");
//   const sessionId = searchParams.get("session_id");
//   const trx = searchParams.get("trx");

//   const [loading, setLoading] = useState(true);
//   const [verified, setVerified] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     async function verifyPayment() {
//       // শুধু Stripe-এর জন্য session verify করব
//       if (method !== "stripe" || !sessionId) {
//         setLoading(false);
//         setVerified(true); // bKash বা অন্য ক্ষেত্রে সরাসরি দেখাব
//         return;
//       }

//       try {
//         const res = await fetch("/api/v1/payments/stripe/verify", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ sessionId }),
//         });

//         const data = await res.json();

//         if (!res.ok) {
//           throw new Error(data.error || "Payment verification failed");
//         }

//         setVerified(true);
//       } catch (err: any) {
//         setError(err.message || "Could not verify payment");
//       } finally {
//         setLoading(false);
//       }
//     }

//     verifyPayment();
//   }, [method, sessionId]);

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#070b14]">
//         <div className="text-center">
//           <Loader2 className="h-10 w-10 animate-spin text-indigo-600 mx-auto mb-4" />
//           <p className="text-slate-600 dark:text-slate-400">
//             Verifying your payment...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-slate-50 dark:bg-[#070b14]">
//       <Navbar />
//       <main className="max-w-lg mx-auto px-4 py-24 text-center">
//         {error ? (
//           <>
//             <div className="inline-flex h-20 w-20 rounded-full bg-red-500/10 items-center justify-center mb-6">
//               <span className="text-3xl text-red-500">✕</span>
//             </div>
//             <h1 className="text-3xl font-bold mb-3 text-red-600">
//               Verification Failed
//             </h1>
//             <p className="text-slate-600 dark:text-slate-400 mb-6">{error}</p>
//           </>
//         ) : (
//           <>
//             <div className="inline-flex h-20 w-20 rounded-full bg-green-500/10 items-center justify-center mb-6">
//               <CheckCircle2 className="h-10 w-10 text-green-500" />
//             </div>

//             <h1 className="text-3xl font-bold mb-3">Payment Successful!</h1>
//             <p className="text-slate-600 dark: co--slate-400 mb-6">
//               Thank you. Your payment has been received and recorded.
//             </p>

//             <p className="text-sm text-slate-500 mb-2">
//               Method: <span className="font-medium">{method || "Unknown"}</span>
//             </p>

//             {trx && (
//               <p className="text-sm text-slate-500 mb-8">
//                 Transaction ID: <span className="font-mono">{trx}</span>
//               </p>
//             )}

//             {sessionId && (
//               <p className="text-xs text-slate-400 mb-8 break-all">
//                 Session: {sessionId}
//               </p>
//             )}
//           </>
//         )}

//         <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
//           <Link href="/" className="btn-primary">
//             Go to Home
//           </Link>
//           <Link href="/pricing" className="btn-secondary">
//             Back to Pricing
//           </Link>
//         </div>
//       </main>
//       <Footer />
//     </div>
//   );
// }


//D:\university-management-system-frontend\src\app\payment\success\page.tsx
"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const method = searchParams.get("method");
  const sessionId = searchParams.get("session_id");
  const trx = searchParams.get("trx");

  const [loading, setLoading] = useState(true);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function verifyPayment() {
      // শুধু Stripe payment-এর session verify হবে
      if (method !== "stripe" || !sessionId) {
        setLoading(false);
        setVerified(true);
        return;
      }

      try {
        const res = await fetch("/api/v1/payments/stripe/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId }),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Payment verification failed");
        }

        setVerified(true);
      } catch (err: unknown) {
        setError(
          err instanceof Error
            ? err.message
            : "Could not verify payment"
        );
      } finally {
        setLoading(false);
      }
    }

    verifyPayment();
  }, [method, sessionId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#070b14]">
        <div className="text-center">
          <Loader2 className="h-10 w-10 animate-spin text-indigo-600 mx-auto mb-4" />
          <p className="text-slate-600 dark:text-slate-400">
            Verifying your payment...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070b14]">
      <Navbar />

      <main className="max-w-lg mx-auto px-4 py-24 text-center">
        {error ? (
          <>
            <div className="inline-flex h-20 w-20 rounded-full bg-red-500/10 items-center justify-center mb-6">
              <span className="text-3xl text-red-500">✕</span>
            </div>

            <h1 className="text-3xl font-bold mb-3 text-red-600">
              Verification Failed
            </h1>

            <p className="text-slate-600 dark:text-slate-400 mb-6">
              {error}
            </p>
          </>
        ) : (
          <>
            <div className="inline-flex h-20 w-20 rounded-full bg-green-500/10 items-center justify-center mb-6">
              <CheckCircle2 className="h-10 w-10 text-green-500" />
            </div>

            <h1 className="text-3xl font-bold mb-3">
              Payment Successful!
            </h1>

            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Thank you. Your payment has been received and recorded.
            </p>

            <p className="text-sm text-slate-500 mb-2">
              Method:{" "}
              <span className="font-medium">
                {method || "Unknown"}
              </span>
            </p>

            {trx && (
              <p className="text-sm text-slate-500 mb-8">
                Transaction ID:{" "}
                <span className="font-mono">{trx}</span>
              </p>
            )}

            {sessionId && (
              <p className="text-xs text-slate-400 mb-8 break-all">
                Session: {sessionId}
              </p>
            )}
          </>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
          <Link href="/" className="btn-primary">
            Go to Home
          </Link>

          <Link href="/pricing" className="btn-secondary">
            Back to Pricing
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#070b14]">
          <Loader2 className="h-10 w-10 animate-spin text-indigo-600" />
        </div>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  );
}
