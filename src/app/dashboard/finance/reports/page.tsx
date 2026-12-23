//D:\university-management-system-frontend\src\app\dashboard\finance\reports\page.tsx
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

const summary = [
  { label: "Total collected (semester)", value: "৳1.24 Cr" },
  { label: "Outstanding", value: "৳18.5 L" },
  { label: "Stripe share", value: "64%" },
  { label: "bKash share", value: "36%" },
  { label: "Refunds issued", value: "৳2.1 L" },
  { label: "Failed attempts", value: "47" },
];

export default function FinanceReportsPage() {
  return (
    <DashboardShell title="Financial Reports" nav={financeNav} allowedRoles={["FINANCE"]}>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {summary.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5"
          >
            <p className="text-xs text-slate-500 uppercase tracking-wide">{s.label}</p>
            <p className="mt-2 text-2xl font-bold tracking-tight">{s.value}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-xs text-slate-500">
        Connect to Payment aggregates later for live totals from Prisma.
      </p>
    </DashboardShell>
  );
}