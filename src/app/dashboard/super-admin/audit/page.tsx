"use client";

import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  TrendingUp,
  Users,
  GraduationCap,
  BookOpen,
  Building2,
  Library,
  ClipboardList,
  FileText,
  Wallet,
  Bell,
  Mail,
  UserCircle,
  Settings,
  Activity,
} from "lucide-react";

const superNav = [
  { href: "/dashboard/super-admin", label: "Overview", icon: <TrendingUp size={15} /> },
  { href: "/dashboard/super-admin/users", label: "All Users", icon: <Users size={15} /> },
  { href: "/dashboard/super-admin/students", label: "Students", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/super-admin/instructors", label: "Instructors", icon: <BookOpen size={15} /> },
  { href: "/dashboard/super-admin/departments", label: "Departments", icon: <Building2 size={15} /> },
  { href: "/dashboard/super-admin/courses", label: "Courses", icon: <Library size={15} /> },
  { href: "/dashboard/super-admin/programs", label: "Programs", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/super-admin/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
  { href: "/dashboard/super-admin/results", label: "Results", icon: <FileText size={15} /> },
  { href: "/dashboard/super-admin/payments", label: "Payments", icon: <Wallet size={15} /> },
  { href: "/dashboard/super-admin/notices", label: "Notices", icon: <Bell size={15} /> },
  { href: "/dashboard/super-admin/contact", label: "Contact Msgs", icon: <Mail size={15} /> },
  { href: "/dashboard/super-admin/system", label: "System", icon: <Settings size={15} /> },
  { href: "/dashboard/super-admin/audit", label: "Audit Log", icon: <Activity size={15} /> },
  { href: "/dashboard/super-admin/profile", label: "Profile", icon: <UserCircle size={15} /> },
];

const sample = [
  { at: "2026-12-19 18:02", actor: "super@uniportal.edu", action: "ROLE_CHANGE", detail: "user → ADMIN" },
  { at: "2026-12-19 17:40", actor: "admin_uni_portal1@gmail.com", action: "NOTICE_PUBLISH", detail: "Spring registration" },
  { at: "2026-12-19 16:11", actor: "super@uniportal.edu", action: "USER_DELETE", detail: "demo student removed" },
  { at: "2026-12-18 21:05", actor: "finance1@gmail.com", action: "PAYMENT_VIEW", detail: "ledger export" },
];

export default function SuperAdminAuditPage() {
  return (
    <DashboardShell title="Audit Log" nav={superNav} allowedRoles={["SUPER_ADMIN"]}>
      <p className="text-sm text-slate-500 mb-4">
        Sensitive actions trail · Super Admin only (sample rows — wire to DB later)
      </p>

      <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto">
        <table className="w-full text-sm min-w-[720px]">
          <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Time</th>
              <th className="px-4 py-3">Actor</th>
              <th className="px-4 py-3">Action</th>
              <th className="px-4 py-3">Detail</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {sample.map((r, i) => (
              <tr key={i}>
                <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{r.at}</td>
                <td className="px-4 py-3 text-xs font-medium">{r.actor}</td>
                <td className="px-4 py-3">
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-amber-700 bg-amber-500/15 px-2 py-0.5 rounded-full">
                    {r.action}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-slate-500">{r.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}