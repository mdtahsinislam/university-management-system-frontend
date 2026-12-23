// "use client";

// import { DashboardShell } from "@/components/layout/DashboardShell";
// import { CreditCard, FileText, BarChart3, Settings } from "lucide-react";

// const nav = [
//   { href: "/dashboard/finance", label: "Overview", icon: <BarChart3 size={15} /> },
//   { href: "/dashboard/finance/fees", label: "Fee Structure", icon: <FileText size={15} /> },
//   { href: "/dashboard/finance/payments", label: "Payments", icon: <CreditCard size={15} /> },
//   { href: "/dashboard/finance/settings", label: "Settings", icon: <Settings size={15} /> },
// ];

// export default function FinanceDashboardPage() {
//   return (
//     <DashboardShell
//       title="Finance Dashboard"
//       nav={nav}
//       allowedRoles={["FINANCE", "SUPER_ADMIN"]}
//     >
//       <div className="grid sm:grid-cols-3 gap-4 mb-8">
//         {[
//           { label: "Collected (This Month)", value: "৳ 28.4L" },
//           { label: "Pending", value: "৳ 6.1L" },
//           { label: "Transactions", value: "1,240" },
//         ].map((s) => (
//           <div key={s.label} className="card p-5">
//             <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
//               {s.label}
//             </p>
//             <p className="text-2xl font-bold text-indigo-500">{s.value}</p>
//           </div>
//         ))}
//       </div>

//       <div className="card p-6">
//         <h2 className="font-semibold mb-2">Payment Gateways</h2>
//         <div className="flex flex-wrap gap-3 mt-3">
//           <span className="badge bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
//             Stripe ready
//           </span>
//           <span className="badge bg-pink-500/15 text-pink-600 dark:text-pink-300">
//             bKash ready
//           </span>
//         </div>
//         <p className="text-sm text-slate-500 dark:text-slate-400 mt-4">
//           Real payment flows (create session → redirect → webhook → status
//           update) will be wired in the payment integration steps.
//         </p>
//       </div>
//     </DashboardShell>
//   );
// }






"use client";

import Link from "next/link";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  Wallet,
  FileText,
  GraduationCap,
  BarChart3,
  RotateCcw,
  Bell,
  UserCircle,
  TrendingUp,
  CreditCard,
  Smartphone,
  Clock,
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

const stats = [
  { label: "Collected (MTD)", value: "৳48.2L", sub: "This month", icon: Wallet, color: "text-emerald-500" },
  { label: "Pending dues", value: "৳12.6L", sub: "Unpaid invoices", icon: FileText, color: "text-amber-500" },
  { label: "Stripe", value: "৳31.0L", sub: "Card payments", icon: CreditCard, color: "text-indigo-500" },
  { label: "bKash", value: "৳17.2L", sub: "Mobile wallet", icon: Smartphone, color: "text-pink-500" },
];

const recent = [
  { title: "Verify bKash trx 8A7B2C1D", type: "Payment" },
  { title: "Refund request — 2024-088", type: "Refund" },
  { title: "Late fee batch — Fall 2026", type: "Invoice" },
];

export default function FinanceDashboardPage() {
  return (
    <DashboardShell title="Finance Overview" nav={financeNav} allowedRoles={["FINANCE"]}>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{s.label}</p>
                <p className="mt-2 text-2xl font-bold tracking-tight">{s.value}</p>
                <p className="mt-1 text-xs text-slate-500">{s.sub}</p>
              </div>
              <div className={`h-10 w-10 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center ${s.color}`}>
                <s.icon size={18} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6">
          <h2 className="text-sm font-semibold mb-4">Quick actions</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <Link href="/dashboard/finance/payments" className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-colors">
              <Wallet className="h-5 w-5 text-emerald-500" />
              <div>
                <p className="text-sm font-medium">All payments</p>
                <p className="text-xs text-slate-500">Stripe + bKash history</p>
              </div>
            </Link>
            <Link href="/dashboard/finance/invoices" className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-colors">
              <FileText className="h-5 w-5 text-amber-500" />
              <div>
                <p className="text-sm font-medium">Invoices</p>
                <p className="text-xs text-slate-500">Dues & fee schedules</p>
              </div>
            </Link>
            <Link href="/dashboard/finance/reports" className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-colors">
              <BarChart3 className="h-5 w-5 text-indigo-500" />
              <div>
                <p className="text-sm font-medium">Reports</p>
                <p className="text-xs text-slate-500">Collection summary</p>
              </div>
            </Link>
            <Link href="/dashboard/finance/refunds" className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-colors">
              <RotateCcw className="h-5 w-5 text-purple-500" />
              <div>
                <p className="text-sm font-medium">Refunds</p>
                <p className="text-xs text-slate-500">Process return requests</p>
              </div>
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6">
          <h2 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Clock size={16} className="text-slate-400" />
            Attention
          </h2>
          <ul className="space-y-3">
            {recent.map((r) => (
              <li key={r.title} className="rounded-xl bg-slate-50 dark:bg-white/[0.03] px-3 py-2.5">
                <p className="text-sm font-medium">{r.title}</p>
                <p className="text-[10px] uppercase tracking-wide text-indigo-500 font-semibold mt-0.5">
                  {r.type}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </DashboardShell>
  );
}