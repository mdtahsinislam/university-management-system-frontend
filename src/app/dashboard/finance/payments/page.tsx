// //D:\university-management-system-frontend\src\app\dashboard\finance\payments\page.tsx
// "use client";

// import { useEffect, useState } from "react";
// import { DashboardShell } from "@/components/layout/DashboardShell";
// import { useAuthStore } from "@/store/authStore";
// import {
//   Wallet, FileText, GraduationCap, BarChart3, RotateCcw,
//   Bell, UserCircle, TrendingUp, Loader2, CreditCard, Smartphone,
//   CheckCircle2, XCircle, Clock,
// } from "lucide-react";

// const financeNav = [
//   { href: "/dashboard/finance", label: "Overview", icon: <TrendingUp size={15} /> },
//   { href: "/dashboard/finance/payments", label: "Payments", icon: <Wallet size={15} /> },
//   { href: "/dashboard/finance/invoices", label: "Invoices", icon: <FileText size={15} /> },
//   { href: "/dashboard/finance/students", label: "Student Fees", icon: <GraduationCap size={15} /> },
//   { href: "/dashboard/finance/reports", label: "Reports", icon: <BarChart3 size={15} /> },
//   { href: "/dashboard/finance/refunds", label: "Refunds", icon: <RotateCcw size={15} /> },
//   { href: "/dashboard/finance/notices", label: "Notices", icon: <Bell size={15} /> },
//   { href: "/dashboard/finance/profile", label: "Profile", icon: <UserCircle size={15} /> },
// ];

// type Payment = {
//   id: string;
//   planName: string;
//   amount: number;
//   currency: string;
//   method: string;
//   status: string;
//   paidAt?: string | null;
//   createdAt: string;
//   bkashTrxId?: string | null;
//   stripeSessionId?: string | null;
//   userId?: string;
// };

// function StatusBadge({ status }: { status: string }) {
//   const s = status.toLowerCase();
//   if (s === "completed" || s === "paid") {
//     return (
//       <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full">
//         <CheckCircle2 size={12} /> Paid
//       </span>
//     );
//   }
//   if (s === "pending") {
//     return (
//       <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase text-amber-600 bg-amber-500/10 px-2 py-0.5 rounded-full">
//         <Clock size={12} /> Pending
//       </span>
//     );
//   }
//   return (
//     <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase text-red-600 bg-red-500/10 px-2 py-0.5 rounded-full">
//       <XCircle size={12} /> {status}
//     </span>
//   );
// }

// export default function FinancePaymentsPage() {
//   const { accessToken } = useAuthStore();
//   const [rows, setRows] = useState<Payment[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     (async () => {
//       try {
//         // Prefer a finance-wide list if you add GET /api/v1/payments
//         const res = await fetch("/api/v1/payments/my", {
//           headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
//         });
//         if (res.ok) {
//           const json = await res.json();
//           setRows(Array.isArray(json) ? json : json.data || json.payments || []);
//         } else {
//           setRows([
//             {
//               id: "1",
//               planName: "Undergraduate (CSE)",
//               amount: 55000,
//               currency: "BDT",
//               method: "stripe",
//               status: "completed",
//               paidAt: "2026-11-20T10:00:00Z",
//               createdAt: "2026-11-20T09:55:00Z",
//               stripeSessionId: "cs_test_demo",
//             },
//             {
//               id: "2",
//               planName: "Library Fee",
//               amount: 2000,
//               currency: "BDT",
//               method: "bkash",
//               status: "completed",
//               paidAt: "2026-11-18T14:00:00Z",
//               createdAt: "2026-11-18T13:50:00Z",
//               bkashTrxId: "8A7B2C1D",
//             },
//             {
//               id: "3",
//               planName: "Undergraduate (EEE)",
//               amount: 52000,
//               currency: "BDT",
//               method: "bkash",
//               status: "pending",
//               createdAt: "2026-12-01T08:00:00Z",
//             },
//           ]);
//         }
//       } catch {
//         setRows([]);
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, [accessToken]);

//   return (
//     <DashboardShell title="Payments" nav={financeNav} allowedRoles={["FINANCE"]}>
//       <p className="text-sm text-slate-500 mb-4">
//         Stripe &amp; bKash transactions recorded in the Payment table.
//       </p>
//       {loading ? (
//         <div className="py-16 flex justify-center">
//           <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
//         </div>
//       ) : (
//         <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto">
//           <table className="w-full text-sm min-w-[800px]">
//             <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
//               <tr>
//                 <th className="px-4 py-3">Plan / Item</th>
//                 <th className="px-4 py-3">Amount</th>
//                 <th className="px-4 py-3">Method</th>
//                 <th className="px-4 py-3">Status</th>
//                 <th className="px-4 py-3">Date</th>
//                 <th className="px-4 py-3">Ref</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-100 dark:divide-white/5">
//               {rows.length === 0 ? (
//                 <tr>
//                   <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
//                     No payments found.
//                   </td>
//                 </tr>
//               ) : (
//                 rows.map((p) => (
//                   <tr key={p.id}>
//                     <td className="px-4 py-3 font-medium">{p.planName}</td>
//                     <td className="px-4 py-3 font-semibold whitespace-nowrap">
//                       {p.currency === "USD" ? "$" : "৳"}
//                       {Number(p.amount).toLocaleString()}
//                     </td>
//                     <td className="px-4 py-3">
//                       {p.method?.toLowerCase() === "bkash" ? (
//                         <span className="inline-flex items-center gap-1 text-xs text-[#E2136E]">
//                           <Smartphone size={14} /> bKash
//                         </span>
//                       ) : (
//                         <span className="inline-flex items-center gap-1 text-xs text-indigo-600">
//                           <CreditCard size={14} /> Stripe
//                         </span>
//                       )}
//                     </td>
//                     <td className="px-4 py-3">
//                       <StatusBadge status={p.status} />
//                     </td>
//                     <td className="px-4 py-3 text-xs text-slate-500">
//                       {new Date(p.paidAt || p.createdAt).toLocaleString("en-GB")}
//                     </td>
//                     <td className="px-4 py-3 font-mono text-[11px] text-slate-400">
//                       {p.bkashTrxId ||
//                         (p.stripeSessionId
//                           ? p.stripeSessionId.slice(0, 12) + "…"
//                           : p.id.slice(0, 8))}
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </DashboardShell>
//   );
// }



"use client";

import { useEffect, useMemo, useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useAuthStore } from "@/store/authStore";
import {
  Wallet,
  FileText,
  GraduationCap,
  BarChart3,
  RotateCcw,
  Bell,
  UserCircle,
  TrendingUp,
  Loader2,
  CreditCard,
  Smartphone,
  CheckCircle2,
  XCircle,
  Clock,
  Search,
} from "lucide-react";

const financeNav = [
  { href: "/dashboard/finance", label: "Overview", icon: <TrendingUp size={15} /> },
  { href: "/dashboard/finance/payments", label: "Payments", icon: <Wallet size={15} /> },
  { href: "/dashboard/finance/invoices", label: "Invoices", icon: <FileText size={15} /> },
  { href: "/dashboard/finance/students", label: "Student Fees", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/finance/reports", label: "Reports", icon: <BarChart3 size={15} /> },
  { href: "/dashboard/finance/refunds", label: "Refunds", icon: <RotateCcw size={15} /> },
  { href: "/dashboard/finance/notices", label: "Notices", icon: <Bell size={15} /> },
  { href: "/dashboard/finance/profile", label: "Profile", icon: <UserCircle size={15} /> },
];

type PaymentRow = {
  id: string;
  planName: string;
  amount: number;
  currency: string;
  method: string;
  status: string;
  period?: string | null;
  paidAt?: string | null;
  createdAt: string;
  bkashTrxId?: string | null;
  bkashPaymentId?: string | null;
  stripeSessionId?: string | null;
  stripePaymentId?: string | null;
  user?: {
    id: string;
    name: string;
    email: string;
    studentId?: string | null;
    role?: string;
  } | null;
};

function StatusBadge({ status }: { status: string }) {
  const s = (status || "").toLowerCase();
  if (s === "completed" || s === "paid") {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full">
        <CheckCircle2 size={12} /> Paid
      </span>
    );
  }
  if (s === "pending") {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase text-amber-600 bg-amber-500/10 px-2 py-0.5 rounded-full">
        <Clock size={12} /> Pending
      </span>
    );
  }
  if (s === "cancelled" || s === "canceled") {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase text-slate-500 bg-slate-500/10 px-2 py-0.5 rounded-full">
        Cancelled
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase text-red-600 bg-red-500/10 px-2 py-0.5 rounded-full">
      <XCircle size={12} /> {status || "Failed"}
    </span>
  );
}

export default function FinancePaymentsPage() {
  const { accessToken } = useAuthStore();
  const [rows, setRows] = useState<PaymentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");
  const [methodFilter, setMethodFilter] = useState<"all" | "stripe" | "bkash">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "completed" | "pending" | "failed" | "cancelled">("all");

  useEffect(() => {
    (async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch("/api/v1/payments", {
          headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
          cache: "no-store",
        });
        const json = await res.json();
        if (!res.ok) {
          setError(json.error || "Failed to load payments");
          setRows([]);
          return;
        }
        setRows(json.data || []);
      } catch (e) {
        console.error(e);
        setError("Network error loading payments");
        setRows([]);
      } finally {
        setLoading(false);
      }
    })();
  }, [accessToken]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.filter((p) => {
      if (methodFilter !== "all" && p.method?.toLowerCase() !== methodFilter) return false;
      if (statusFilter !== "all" && p.status?.toLowerCase() !== statusFilter) return false;
      if (!s) return true;
      return (
        p.planName?.toLowerCase().includes(s) ||
        p.user?.name?.toLowerCase().includes(s) ||
        p.user?.email?.toLowerCase().includes(s) ||
        p.user?.studentId?.toLowerCase().includes(s) ||
        p.bkashTrxId?.toLowerCase().includes(s) ||
        p.stripeSessionId?.toLowerCase().includes(s) ||
        p.id.toLowerCase().includes(s)
      );
    });
  }, [rows, q, methodFilter, statusFilter]);

  const totals = useMemo(() => {
    const completed = rows.filter((p) => p.status?.toLowerCase() === "completed");
    const sum = completed.reduce((a, p) => a + Number(p.amount || 0), 0);
    const stripe = completed.filter((p) => p.method?.toLowerCase() === "stripe").length;
    const bkash = completed.filter((p) => p.method?.toLowerCase() === "bkash").length;
    return { count: rows.length, paid: completed.length, sum, stripe, bkash };
  }, [rows]);

  return (
    <DashboardShell title="All Payments" nav={financeNav} allowedRoles={["FINANCE", "ADMIN", "SUPER_ADMIN"]}>
      {/* Summary cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-4">
          <p className="text-[11px] uppercase tracking-wide text-slate-500">Total records</p>
          <p className="mt-1 text-2xl font-bold">{totals.count}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-4">
          <p className="text-[11px] uppercase tracking-wide text-slate-500">Completed</p>
          <p className="mt-1 text-2xl font-bold text-emerald-600">{totals.paid}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-4">
          <p className="text-[11px] uppercase tracking-wide text-slate-500">Collected (BDT)</p>
          <p className="mt-1 text-2xl font-bold">৳{totals.sum.toLocaleString()}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-4">
          <p className="text-[11px] uppercase tracking-wide text-slate-500">Stripe / bKash</p>
          <p className="mt-1 text-2xl font-bold">
            {totals.stripe} <span className="text-slate-400 text-base">/</span> {totals.bkash}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            className="input pl-10"
            placeholder="Search name, email, student ID, trx…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <select
          className="input w-full sm:w-40"
          value={methodFilter}
          onChange={(e) => setMethodFilter(e.target.value as any)}
        >
          <option value="all">All methods</option>
          <option value="stripe">Stripe</option>
          <option value="bkash">bKash</option>
        </select>
        <select
          className="input w-full sm:w-40"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as any)}
        >
          <option value="all">All status</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {error && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 dark:border-red-500/20 dark:bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-300">
          {error}
        </div>
      )}

      {loading ? (
        <div className="py-16 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto">
          <table className="w-full text-sm min-w-[960px]">
            <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Plan / Item</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Method</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Reference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-slate-500">
                    No payments match your filters.
                    <p className="text-xs mt-1">
                      Students pay from Pricing → Stripe/bKash; records appear here.
                    </p>
                  </td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02]">
                    <td className="px-4 py-3">
                      <p className="font-medium truncate max-w-[160px]">
                        {p.user?.name || "—"}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate max-w-[160px]">
                        {p.user?.email}
                      </p>
                      {p.user?.studentId && (
                        <p className="text-[11px] font-mono text-indigo-500">
                          {p.user.studentId}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium">{p.planName}</p>
                      {p.period && (
                        <p className="text-[11px] text-slate-500">{p.period}</p>
                      )}
                    </td>
                    <td className="px-4 py-3 font-semibold whitespace-nowrap">
                      {p.currency?.toUpperCase() === "USD" ? "$" : "৳"}
                      {Number(p.amount).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      {p.method?.toLowerCase() === "bkash" ? (
                        <span className="inline-flex items-center gap-1 text-xs text-[#E2136E] font-medium">
                          <Smartphone size={14} /> bKash
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs text-indigo-600 font-medium">
                          <CreditCard size={14} /> Stripe
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={p.status} />
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                      {new Date(p.paidAt || p.createdAt).toLocaleString("en-GB")}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-slate-400 max-w-[140px] truncate">
                      {p.bkashTrxId ||
                        p.stripePaymentId ||
                        (p.stripeSessionId
                          ? p.stripeSessionId.slice(0, 14) + "…"
                          : p.id.slice(0, 10))}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </DashboardShell>
  );
}