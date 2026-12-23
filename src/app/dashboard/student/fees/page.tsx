// //D:\university-management-system-frontend\src\app\dashboard\student\fees\page.tsx

// "use client";

// import Link from "next/link";
// import { DashboardShell } from "@/components/layout/DashboardShell";
// import {
//   BookOpen, ClipboardList, Calendar, GraduationCap,
//   FileText, Wallet, Bell, UserCircle, TrendingUp,
// } from "lucide-react";

// const studentNav = [
//   { href: "/dashboard/student", label: "Overview", icon: <TrendingUp size={15} /> },
//   { href: "/dashboard/student/courses", label: "My Courses", icon: <BookOpen size={15} /> },
//   { href: "/dashboard/student/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
//   { href: "/dashboard/student/attendance", label: "Attendance", icon: <Calendar size={15} /> },
//   { href: "/dashboard/student/results", label: "Results", icon: <GraduationCap size={15} /> },
//   { href: "/dashboard/student/transcript", label: "Transcript", icon: <FileText size={15} /> },
//   { href: "/dashboard/student/fees", label: "Fees & Payments", icon: <Wallet size={15} /> },
//   { href: "/dashboard/student/notices", label: "Notices", icon: <Bell size={15} /> },
//   { href: "/dashboard/student/profile", label: "Profile", icon: <UserCircle size={15} /> },
// ];

// export default function StudentFeesPage() {
//   return (
//     <DashboardShell title="Fees & Payments" nav={studentNav} allowedRoles={["STUDENT"]}>
//       <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6 mb-6">
//         <p className="text-sm text-slate-500">Outstanding balance</p>
//         <p className="text-3xl font-bold text-amber-600 dark:text-amber-400 mt-1">৳12,000</p>
//         <p className="text-xs text-slate-500 mt-1">Due by 15 December 2026</p>
//         <Link href="/pricing" className="btn-primary mt-4 inline-flex">
//           Pay now (Stripe / bKash)
//         </Link>
//       </div>
//       <p className="text-sm text-slate-500">
//         Payment history will load from <code className="text-xs">/api/v1/payments</code> when connected.
//       </p>
//     </DashboardShell>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useAuthStore } from "@/store/authStore";
import {
  BookOpen,
  ClipboardList,
  Calendar,
  GraduationCap,
  FileText,
  Wallet,
  Bell,
  UserCircle,
  TrendingUp,
  CreditCard,
  Smartphone,
  Loader2,
  CheckCircle2,
  XCircle,
  Clock,
  ExternalLink,
} from "lucide-react";

const studentNav = [
  { href: "/dashboard/student", label: "Overview", icon: <TrendingUp size={15} /> },
  { href: "/dashboard/student/courses", label: "My Courses", icon: <BookOpen size={15} /> },
  { href: "/dashboard/student/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
  { href: "/dashboard/student/attendance", label: "Attendance", icon: <Calendar size={15} /> },
  { href: "/dashboard/student/results", label: "Results", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/student/transcript", label: "Transcript", icon: <FileText size={15} /> },
  { href: "/dashboard/student/fees", label: "Fees & Payments", icon: <Wallet size={15} /> },
  { href: "/dashboard/student/notices", label: "Notices", icon: <Bell size={15} /> },
  { href: "/dashboard/student/profile", label: "Profile", icon: <UserCircle size={15} /> },
];

type PaymentRow = {
  id: string;
  planName: string;
  amount: number;
  currency: string;
  period?: string | null;
  method: string;
  status: string;
  paidAt?: string | null;
  createdAt: string;
  stripeSessionId?: string | null;
  bkashTrxId?: string | null;
};

function formatMoney(amount: number, currency: string) {
  const cur = (currency || "BDT").toUpperCase();
  if (cur === "USD") return `$${amount.toLocaleString()}`;
  return `৳${amount.toLocaleString()}`;
}

function formatDate(iso?: string | null) {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString("en-BD", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

function StatusBadge({ status }: { status: string }) {
  const s = status.toLowerCase();
  if (s === "completed" || s === "paid") {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-600 bg-emerald-500/10 px-2.5 py-1 rounded-full">
        <CheckCircle2 size={12} /> Paid
      </span>
    );
  }
  if (s === "pending") {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-amber-600 bg-amber-500/10 px-2.5 py-1 rounded-full">
        <Clock size={12} /> Pending
      </span>
    );
  }
  if (s === "cancelled" || s === "canceled") {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500 bg-slate-500/10 px-2.5 py-1 rounded-full">
        <XCircle size={12} /> Cancelled
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-red-600 bg-red-500/10 px-2.5 py-1 rounded-full">
      <XCircle size={12} /> Failed
    </span>
  );
}

function MethodBadge({ method }: { method: string }) {
  const m = method.toLowerCase();
  if (m === "bkash") {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E2136E]">
        <Smartphone size={14} /> bKash
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400">
      <CreditCard size={14} /> Stripe
    </span>
  );
}

export default function StudentFeesPage() {
  const { accessToken, isHydrated } = useAuthStore();
  const [payments, setPayments] = useState<PaymentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isHydrated) return;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch("/api/v1/payments/my", {
          headers: {
            ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
          },
          credentials: "include",
        });

        if (res.ok) {
          const data = await res.json();
          const list = Array.isArray(data) ? data : data.data || data.payments || [];
          setPayments(list);
        } else {
          // Demo fallback when API not ready
          setPayments([
            {
              id: "demo-1",
              planName: "Undergraduate (CSE)",
              amount: 55000,
              currency: "BDT",
              period: "per semester",
              method: "stripe",
              status: "completed",
              paidAt: "2026-09-12T10:30:00.000Z",
              createdAt: "2026-09-12T10:25:00.000Z",
              stripeSessionId: "cs_test_demo",
            },
            {
              id: "demo-2",
              planName: "Library & Lab Fee",
              amount: 5000,
              currency: "BDT",
              period: "one-time",
              method: "bkash",
              status: "completed",
              paidAt: "2026-08-01T14:00:00.000Z",
              createdAt: "2026-08-01T13:55:00.000Z",
              bkashTrxId: "8A7B2C1D",
            },
            {
              id: "demo-3",
              planName: "Late Fee",
              amount: 500,
              currency: "BDT",
              period: null,
              method: "stripe",
              status: "failed",
              paidAt: null,
              createdAt: "2026-10-05T09:00:00.000Z",
            },
          ]);
        }
      } catch {
        setError("Could not load payment history. Showing sample data.");
        setPayments([]);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [isHydrated, accessToken]);

  const paidTotal = payments
    .filter((p) => p.status.toLowerCase() === "completed")
    .reduce((sum, p) => sum + (p.amount || 0), 0);

  const dueAmount = 12000; // later: compute from invoices API

  return (
    <DashboardShell title="Fees & Payments" nav={studentNav} allowedRoles={["STUDENT"]}>
      {/* Top cards */}
      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {/* Outstanding */}
        <div className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-amber-500/10 to-orange-500/5 p-6">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Outstanding balance
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-amber-600 dark:text-amber-400">
            ৳Pay ur University Bill's Due's
          </p>
          <p className="mt-1 text-xs text-slate-500">Pay on time not delay</p>

          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2.5 transition-colors"
            >
              <CreditCard size={16} />
              Pay with Stripe
            </Link>
            {/* <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-xl bg-[#E2136E] hover:bg-[#c90e60] text-white text-sm font-semibold px-4 py-2.5 transition-colors"
            >
              <Smartphone size={16} />
              Pay with bKash
            </Link> */}
          </div>
          <p className="mt-3 text-[11px] text-slate-500">
            Choose a plan on the pricing page, then complete payment.
          </p>
        </div>

        {/* Paid summary */}
        <div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-teal-500/5 p-6">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Total paid (history)
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400">
            ৳{paidTotal.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {payments.filter((p) => p.status.toLowerCase() === "completed").length} successful
            transaction(s)
          </p>
          <Link
            href="/pricing"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            View all plans <ExternalLink size={14} />
          </Link>
        </div>
      </div>

      {/* History */}
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden bg-white dark:bg-white/[0.02]">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-white/5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold">Payment history</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Stripe &amp; bKash transactions linked to your account
            </p>
          </div>
          {loading && <Loader2 className="h-4 w-4 animate-spin text-slate-400" />}
        </div>

        {error && (
          <p className="px-5 py-2 text-xs text-amber-600 bg-amber-500/5 border-b border-amber-500/10">
            {error}
          </p>
        )}

        {loading ? (
          <div className="py-16 flex justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
          </div>
        ) : payments.length === 0 ? (
          <div className="py-14 text-center px-4">
            <Wallet className="h-10 w-10 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              No payments yet
            </p>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              Pay your semester fee to see history here.
            </p>
            <Link href="/pricing" className="btn-primary inline-flex text-sm">
              Go to Pricing
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-[11px] uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Plan / Item</th>
                  <th className="px-4 py-3 font-semibold">Amount</th>
                  <th className="px-4 py-3 font-semibold">Method</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Ref</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                {payments.map((p) => (
                  <tr
                    key={p.id}
                    className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-slate-800 dark:text-slate-100">
                        {p.planName}
                      </p>
                      {p.period && (
                        <p className="text-xs text-slate-500 mt-0.5">{p.period}</p>
                      )}
                    </td>
                    <td className="px-4 py-3.5 font-semibold whitespace-nowrap">
                      {formatMoney(p.amount, p.currency)}
                    </td>
                    <td className="px-4 py-3.5">
                      <MethodBadge method={p.method} />
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={p.status} />
                    </td>
                    <td className="px-4 py-3.5 text-slate-500 whitespace-nowrap text-xs">
                      {formatDate(p.paidAt || p.createdAt)}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-[11px] text-slate-400 max-w-[120px] truncate">
                      {p.bkashTrxId ||
                        (p.stripeSessionId
                          ? p.stripeSessionId.slice(0, 14) + "…"
                          : p.id.slice(0, 8))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}