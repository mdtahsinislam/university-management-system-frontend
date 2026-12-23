

// // //D:\university-management-system-frontend\src\app\payment\stripe\page.tsx
// // "use client";

// // import { useEffect, useRef, useState } from "react";
// // import { useRouter, useSearchParams } from "next/navigation";
// // import { useAuthStore } from "@/store/authStore";
// // import { CreditCard, Loader2 } from "lucide-react";

// // export default function StripePaymentPage() {
// //   const router = useRouter();
// //   const searchParams = useSearchParams();
// //   const { user, accessToken, isHydrated } = useAuthStore();

// //   const started = useRef(false);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   const plan = searchParams.get("plan") || "";
// //   const price = searchParams.get("price") || "";
// //   const period = searchParams.get("period") || "";

// //   useEffect(() => {
// //     if (!isHydrated) return;

// //     if (!user || !accessToken) {
// //       const callbackUrl = window.location.pathname + window.location.search;
// //       router.replace(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
// //       return;
// //     }

// //     if (started.current) return;

// //     if (!plan || !price || !period) {
// //       setError("Payment information is incomplete. Please select a plan again.");
// //       setLoading(false);
// //       return;
// //     }

// //     started.current = true;

// //     async function createPayment() {
// //       try {
// //         const response = await fetch("/api/v1/payments/stripe/create", {
// //           method: "POST",
// //           headers: {
// //             "Content-Type": "application/json",
// //             Authorization: `Bearer ${accessToken}`,
// //           },
// //           credentials: "include",
// //           body: JSON.stringify({
// //             planName: plan,
// //             price,
// //             period,
// //           }),
// //         });

// //         const data = await response.json();

// //         if (!response.ok) {
// //           throw new Error(data.error || "Unable to create Stripe checkout.");
// //         }

// //         if (!data.url) {
// //           throw new Error("Stripe checkout URL was not returned by the server.");
// //         }

// //         window.location.assign(data.url);
// //       } catch (err: unknown) {
// //         setError(
// //           err instanceof Error
// //             ? err.message
// //             : "Something went wrong while creating Stripe checkout."
// //         );
// //         setLoading(false);
// //       }
// //     }

// //     createPayment();
// //   }, [isHydrated, user, accessToken, router, plan, price, period]);

// //   if (!isHydrated) {
// //     return (
// //       <main className="min-h-screen flex items-center justify-center">
// //         <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
// //       </main>
// //     );
// //   }

// //   return (
// //     <main className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#070b14] px-4">
// //       <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-700 p-8 text-center shadow-xl">
// //         <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 dark:bg-indigo-500/10">
// //           <CreditCard className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
// //         </div>

// //         <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
// //           Stripe Payment
// //         </h1>

// //         <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
// //           {plan || "Selected plan"}
// //         </p>

// //         <p className="mt-3 text-3xl font-bold text-indigo-600 dark:text-indigo-400">
// //           {price}
// //         </p>
// //         <p className="text-sm text-slate-500 dark:text-slate-400">{period}</p>

// //         {loading && !error && (
// //           <div className="mt-8 flex flex-col items-center gap-3">
// //             <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
// //             <p className="text-sm text-slate-600 dark:text-slate-300">
// //               Connecting to secure Stripe checkout...
// //             </p>
// //           </div>
// //         )}

// //         {error && (
// //           <div className="mt-6">
// //             <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
// //               {error}
// //             </p>
// //             <button
// //               onClick={() => router.push("/pricing")}
// //               className="btn-primary mt-5 w-full py-3"
// //             >
// //               Back to Pricing
// //             </button>
// //           </div>
// //         )}
// //       </div>
// //     </main>
// //   );
// // }

// //D:\university-management-system-frontend\src\app\payment\stripe\page.tsx
// "use client";

// import { useEffect, useRef, useState } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import { useAuthStore } from "@/store/authStore";
// import { CreditCard, Loader2 } from "lucide-react";

// export default function StripePaymentPage() {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const { user, accessToken, isHydrated } = useAuthStore();

//   const started = useRef(false);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const plan = searchParams.get("plan") || "";
//   const price = searchParams.get("price") || "";
//   const period = searchParams.get("period") || "";

//   useEffect(() => {
//     if (!isHydrated) return;

//     if (!user || !accessToken) {
//       const callbackUrl = window.location.pathname + window.location.search;
//       router.replace(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
//       return;
//     }

//     if (started.current) return;

//     if (!plan || !price || !period) {
//       setError("Payment information is incomplete. Please select a plan again.");
//       setLoading(false);
//       return;
//     }

//     started.current = true;

//     async function createPayment() {
//       try {
//         const response = await fetch("/api/v1/payments/stripe/create", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${accessToken}`,
//           },
//           credentials: "include",
//           body: JSON.stringify({
//             planName: plan,
//             price,
//             period,
//           }),
//         });

//         const data = await response.json();

//         if (!response.ok) {
//           throw new Error(data.error || "Unable to create Stripe checkout.");
//         }

//         if (!data.url) {
//           throw new Error("Stripe checkout URL was not returned by the server.");
//         }

//         window.location.assign(data.url);
//       } catch (err: unknown) {
//         setError(
//           err instanceof Error
//             ? err.message
//             : "Something went wrong while creating Stripe checkout."
//         );
//         setLoading(false);
//       }
//     }

//     createPayment();
//   }, [isHydrated, user, accessToken, router, plan, price, period]);

//   if (!isHydrated) {
//     return (
//       <main className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#070b14]">
//         <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
//       </main>
//     );
//   }

//   return (
//     <main className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#070b14] px-4">
//       <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-700 p-8 text-center shadow-xl">
//         <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 dark:bg-indigo-500/10">
//           <CreditCard className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
//         </div>

//         <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
//           Stripe Payment
//         </h1>

//         <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
//           {plan || "Selected plan"}
//         </p>

//         <p className="mt-3 text-3xl font-bold text-indigo-600 dark:text-indigo-400">
//           {price}
//         </p>
//         <p className="text-sm text-slate-500 dark:text-slate-400">{period}</p>

//         {loading && !error && (
//           <div className="mt-8 flex flex-col items-center gap-3">
//             <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
//             <p className="text-sm text-slate-600 dark:text-slate-300">
//               Connecting to secure Stripe checkout...
//             </p>
//           </div>
//         )}

//         {error && (
//           <div className="mt-6">
//             <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
//               {error}
//             </p>
//             <button
//               onClick={() => router.push("/pricing")}
//               className="btn-primary mt-5 w-full py-3"
//             >
//               Back to Pricing
//             </button>
//           </div>
//         )}
//       </div>
//     </main>
//   );
// }

//chat gpt in vercel deployment 


"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { CreditCard, Loader2 } from "lucide-react";

function StripePaymentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, accessToken, isHydrated } = useAuthStore();

  const started = useRef(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const plan = searchParams.get("plan") || "";
  const price = searchParams.get("price") || "";
  const period = searchParams.get("period") || "";

  useEffect(() => {
    if (!isHydrated) return;

    if (!user || !accessToken) {
      const callbackUrl = window.location.pathname + window.location.search;
      router.replace(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
      return;
    }

    if (started.current) return;

    if (!plan || !price || !period) {
      setError("Payment information is incomplete. Please select a plan again.");
      setLoading(false);
      return;
    }

    started.current = true;

    async function createPayment() {
      try {
        const response = await fetch("/api/v1/payments/stripe/create", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          credentials: "include",
          body: JSON.stringify({
            planName: plan,
            price,
            period,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to create Stripe checkout.");
        }

        if (!data.url) {
          throw new Error("Stripe checkout URL was not returned by the server.");
        }

        window.location.assign(data.url);
      } catch (err: unknown) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while creating Stripe checkout."
        );
        setLoading(false);
      }
    }

    createPayment();
  }, [isHydrated, user, accessToken, router, plan, price, period]);

  if (!isHydrated) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#070b14]">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#070b14] px-4">
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-700 p-8 text-center shadow-xl">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 dark:bg-indigo-500/10">
          <CreditCard className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
        </div>

        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Stripe Payment
        </h1>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          {plan || "Selected plan"}
        </p>

        <p className="mt-3 text-3xl font-bold text-indigo-600 dark:text-indigo-400">
          {price}
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">{period}</p>

        {loading && !error && (
          <div className="mt-8 flex flex-col items-center gap-3">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Connecting to secure Stripe checkout...
            </p>
          </div>
        )}

        {error && (
          <div className="mt-6">
            <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
              {error}
            </p>
            <button
              onClick={() => router.push("/pricing")}
              className="btn-primary mt-5 w-full py-3"
            >
              Back to Pricing
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

export default function StripePaymentPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#070b14]">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
        </main>
      }
    >
      <StripePaymentContent />
    </Suspense>
  );
}