//D:\university-management-system-frontend\src\app\dashboard\finance\students\page.tsx
"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  Wallet, FileText, GraduationCap, BarChart3, RotateCcw,
  Bell, UserCircle, TrendingUp, Loader2,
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

type Row = {
  name: string;
  email: string;
  studentId: string;
  courseCode: string;
};

export default function FinanceStudentsPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/v1/students/enrolled");
        const json = await res.json();
        if (res.ok) setRows(json.data || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <DashboardShell title="Student Fees Roster" nav={financeNav} allowedRoles={["FINANCE"]}>
      <p className="text-sm text-slate-500 mb-4">
        Enrolled students (for fee assignment &amp; follow-up).
      </p>
      {loading ? (
        <div className="py-16 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Student ID</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Course</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-10 text-center text-slate-500">
                    No enrolled students.
                  </td>
                </tr>
              ) : (
                rows.map((r, i) => (
                  <tr key={`${r.email}-${r.courseCode}-${i}`}>
                    <td className="px-4 py-3 font-medium">{r.name}</td>
                    <td className="px-4 py-3 font-mono text-xs">{r.studentId}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">{r.email}</td>
                    <td className="px-4 py-3 font-mono text-xs text-indigo-500">{r.courseCode}</td>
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