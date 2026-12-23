
// // //D:\university-management-system-frontend\src\app\payment\cancel\page.tsx
// // "use client";

// // import Link from "next/link";
// // import { XCircle } from "lucide-react";
// // import { Navbar } from "@/components/layout/Navbar";
// // import { Footer } from "@/components/layout/Footer";

// // export default function PaymentCancelPage() {
// //   return (
// //     <div className="min-h-screen bg-slate-50 dark:bg-[#070b14]">
// //       <Navbar />
// //       <main className="max-w-lg mx-auto px-4 py-24 text-center">
// //         <div className="inline-flex h-20 w-20 rounded-full bg-red-500/10 items-center justify-center mb-6">
// //           <XCircle className="h-10 w-10 text-red-500" />
// //         </div>

// //         <h1 className="text-3xl font-bold mb-3">Payment Cancelled</h1>
// //         <p className="text-slate-600 dark:text-slate-400 mb-8">
// //           Your payment was not completed. You can try again anytime.
// //         </p>

// //         <Link href="/pricing" className="btn-primary">
// //           Try Again
// //         </Link>
// //       </main>
// //       <Footer />
// //     </div>
// //   );
// // }

// //D:\university-management-system-frontend\src\app\payment\cancel\page.tsx


// "use client";

// import Link from "next/link";
// import { useSearchParams } from "next/navigation";

// export default function PaymentCancelPage() {
//   const searchParams = useSearchParams();
//   const reason = searchParams.get("reason");

//   return (
//     <main className="min-h-screen flex items-center justify-center bg-gray-50 p-5">
//       <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
//         <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-3xl text-red-600">
//           ✕
//         </div>

//         <h1 className="text-2xl font-bold text-gray-900">
//           Payment Unsuccessful
//         </h1>

//         <p className="mt-3 text-gray-600">
//           Your payment could not be completed.
//           Please try again.
//         </p>

//         {reason && (
//           <p className="mt-3 break-all text-xs text-gray-400">
//             Reason: {reason}
//           </p>
//         )}

//         <Link
//           href="/pricing"
//           className="mt-7 block rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
//         >
//           Back to Pricing
//         </Link>
//       </div>
//     </main>
//   );
// }


//D:\university-management-system-frontend\src\app\payment\cancel\page.tsx

"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function PaymentCancelContent() {
  const searchParams = useSearchParams();
  const reason = searchParams.get("reason");

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-5">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-3xl text-red-600">
          ✕
        </div>

        <h1 className="text-2xl font-bold text-gray-900">
          Payment Unsuccessful
        </h1>

        <p className="mt-3 text-gray-600">
          Your payment could not be completed.
          Please try again.
        </p>

        {reason && (
          <p className="mt-3 break-all text-xs text-gray-400">
            Reason: {reason}
          </p>
        )}

        <Link
          href="/pricing"
          className="mt-7 block rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
        >
          Back to Pricing
        </Link>
      </div>
    </main>
  );
}

export default function PaymentCancelPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center bg-gray-50">
          <p className="text-gray-500">Loading payment status...</p>
        </main>
      }
    >
      <PaymentCancelContent />
    </Suspense>
  );
}
