

//D:\university-management-system-frontend\src\app\dashboard\admin\page.tsx
"use client";

import Link from "next/link";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  TrendingUp, Users, GraduationCap, BookOpen, Building2, Library,
  ClipboardList, FileText, Wallet, Bell, Mail,  UserCircle,
  CreditCard, Smartphone, Shield,
} from "lucide-react";



const adminNav = [
  { href: "/dashboard/admin", label: "Overview", icon: <TrendingUp size={15} /> },
  { href: "/dashboard/admin/users", label: "All Users", icon: <Users size={15} /> },
  { href: "/dashboard/admin/students", label: "Students", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/admin/instructors", label: "Instructors", icon: <BookOpen size={15} /> },
  { href: "/dashboard/admin/departments", label: "Departments", icon: <Building2 size={15} /> },
  { href: "/dashboard/admin/courses", label: "Courses", icon: <Library size={15} /> },
  { href: "/dashboard/admin/programs", label: "Programs", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/admin/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
  { href: "/dashboard/admin/results", label: "Results", icon: <FileText size={15} /> },
  { href: "/dashboard/admin/payments", label: "Payments", icon: <Wallet size={15} /> },
  { href: "/dashboard/admin/notices", label: "Notices", icon: <Bell size={15} /> },
  { href: "/dashboard/admin/contact", label: "Contact Msgs", icon: <Mail size={15} /> },
  { href: "/dashboard/admin/profile", label: "Profile", icon: <UserCircle size={15} /> },
];

const kpis = [
  { label: "Total Users", value: "3,240", sub: "All roles", icon: Users, color: "text-indigo-500" },
  { label: "Students", value: "2,680", sub: "Active", icon: GraduationCap, color: "text-emerald-500" },
  { label: "Instructors", value: "186", sub: "Faculty", icon: BookOpen, color: "text-purple-500" },
  { label: "Payments (MTD)", value: "৳62.4L", sub: "Collected", icon: Wallet, color: "text-amber-500" },
];



const modules = [
  { href: "/dashboard/admin/users", title: "User management", desc: "Roles, status, search", icon: Users },
  { href: "/dashboard/admin/enrollment", title: "Enrollment control", desc: "Approve / monitor", icon: ClipboardList },
  { href: "/dashboard/admin/results", title: "Results overview", desc: "All published grades", icon: FileText },
  { href: "/dashboard/admin/payments", title: "Payment ledger", desc: "Stripe + bKash", icon: Wallet },
  { href: "/dashboard/admin/notices", title: "Global notices", desc: "Campus announcements", icon: Bell },
  { href: "/dashboard/admin/contact", title: "Contact inbox", desc: "Public form messages", icon: Mail },
  { href: "/dashboard/admin/departments", title: "Departments", desc: "Org structure", icon: Building2 },
  {
    href: "/dashboard/admin/programs",
    title: "Programs Management",
    desc: "Manage academic programs",
    icon: GraduationCap,
  },
];
export default function AdminDashboardPage() {
  return (
    <DashboardShell title="Admin Control Center" nav={adminNav} allowedRoles={["ADMIN", "SUPER_ADMIN"]}>
      <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
        <Shield size={14} className="text-indigo-500" />
        Full system access · User & academic control
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {kpis.map((k) => (
          <div
            key={k.label}
            className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{k.label}</p>
                <p className="mt-2 text-2xl font-bold tracking-tight">{k.value}</p>
                <p className="mt-1 text-xs text-slate-500">{k.sub}</p>
              </div>
              <div className={`h-10 w-10 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center ${k.color}`}>
                <k.icon size={18} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-sm font-semibold mb-3">Modules</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {modules.map((m) => (
          <Link
            key={m.href}
            href={m.href}
            className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-colors"
          >
            <m.icon className="h-5 w-5 text-indigo-500 mb-2" />
            <p className="text-sm font-medium">{m.title}</p>
            <p className="text-xs text-slate-500 mt-0.5">{m.desc}</p>
          </Link>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5 flex items-center gap-4">
          <CreditCard className="h-8 w-8 text-indigo-500" />
          <div>
            <p className="text-sm font-medium">Stripe gateway</p>
            <p className="text-xs text-slate-500">Card payments active</p>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5 flex items-center gap-4">
          <Smartphone className="h-8 w-8 text-[#E2136E]" />
          <div>
            <p className="text-sm font-medium">bKash gateway</p>
            <p className="text-xs text-slate-500">Mobile wallet active</p>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}