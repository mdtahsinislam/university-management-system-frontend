//D:\university-management-system-frontend\src\app\dashboard\finance\invoices\page.tsx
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

const invoices = [
  { id: "INV-2601", student: "2024-001", item: "Semester tuition CSE", amount: 55000, due: "15 Dec 2026", status: "Due" },
  { id: "INV-2602", student: "2024-014", item: "Semester tuition EEE", amount: 52000, due: "15 Dec 2026", status: "Paid" },
  { id: "INV-2603", student: "2023-088", item: "Late fee", amount: 500, due: "10 Dec 2026", status: "Overdue" },
  { id: "INV-2604", student: "2024-022", item: "Lab fee", amount: 3000, due: "20 Dec 2026", status: "Due" },
];

export default function FinanceInvoicesPage() {
  return (
    <DashboardShell title="Invoices" nav={financeNav} allowedRoles={["FINANCE"]}>
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Invoice</th>
              <th className="px-4 py-3">Student ID</th>
              <th className="px-4 py-3">Item</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Due</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {invoices.map((i) => (
              <tr key={i.id}>
                <td className="px-4 py-3 font-mono text-xs text-indigo-500">{i.id}</td>
                <td className="px-4 py-3 font-mono text-xs">{i.student}</td>
                <td className="px-4 py-3">{i.item}</td>
                <td className="px-4 py-3 font-semibold">৳{i.amount.toLocaleString()}</td>
                <td className="px-4 py-3 text-xs text-slate-500">{i.due}</td>
                <td className="px-4 py-3">
                  <span
                    className={`text-[11px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                      i.status === "Paid"
                        ? "text-emerald-600 bg-emerald-500/10"
                        : i.status === "Overdue"
                        ? "text-red-600 bg-red-500/10"
                        : "text-amber-600 bg-amber-500/10"
                    }`}
                  >
                    {i.status}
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