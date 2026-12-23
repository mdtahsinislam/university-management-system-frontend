//D:\university-management-system-frontend\src\app\dashboard\finance\refunds\page.tsx
"use client";

import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  Wallet, FileText, GraduationCap, BarChart3, RotateCcw,
  Bell, UserCircle, TrendingUp,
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

const refunds = [
  { id: "RF-101", student: "2024-088", amount: 5000, reason: "Course drop", status: "Pending" },
  { id: "RF-102", student: "2023-055", amount: 2000, reason: "Duplicate payment", status: "Approved" },
  { id: "RF-103", student: "2024-012", amount: 12000, reason: "Withdrawal", status: "Rejected" },
];

export default function FinanceRefundsPage() {
  return (
    <DashboardShell title="Refunds" nav={financeNav} allowedRoles={["FINANCE"]}>
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Student</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Reason</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {refunds.map((r) => (
              <tr key={r.id}>
                <td className="px-4 py-3 font-mono text-xs text-indigo-500">{r.id}</td>
                <td className="px-4 py-3 font-mono text-xs">{r.student}</td>
                <td className="px-4 py-3 font-semibold">৳{r.amount.toLocaleString()}</td>
                <td className="px-4 py-3 text-slate-500">{r.reason}</td>
                <td className="px-4 py-3">
                  <span
                    className={`text-[11px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                      r.status === "Approved"
                        ? "text-emerald-600 bg-emerald-500/10"
                        : r.status === "Rejected"
                        ? "text-red-600 bg-red-500/10"
                        : "text-amber-600 bg-amber-500/10"
                    }`}
                  >
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}