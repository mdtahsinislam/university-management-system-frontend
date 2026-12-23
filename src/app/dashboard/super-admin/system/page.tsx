"use client";

import { useState } from "react";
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
  Shield,
  Database,
  Server,
  Key,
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

export default function SuperAdminSystemPage() {
  const [maintenance, setMaintenance] = useState(false);
  const [regOpen, setRegOpen] = useState(true);

  return (
    <DashboardShell
      title="System Settings"
      nav={superNav}
      allowedRoles={["SUPER_ADMIN"]}
    >
      <p className="text-sm text-slate-500 mb-6">
        Super Admin only · Platform flags & environment overview
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5 flex gap-4">
          <div className="h-11 w-11 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
            <Server className="h-5 w-5 text-indigo-500" />
          </div>
          <div>
            <p className="font-semibold">Runtime</p>
            <p className="text-xs text-slate-500 mt-1">
              Next.js App Router · Prisma · PostgreSQL
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5 flex gap-4">
          <div className="h-11 w-11 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
            <Database className="h-5 w-5 text-emerald-500" />
          </div>
          <div>
            <p className="font-semibold">Database</p>
            <p className="text-xs text-slate-500 mt-1">Pooled Prisma Postgres · synced</p>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5 flex gap-4">
          <div className="h-11 w-11 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
            <Key className="h-5 w-5 text-amber-500" />
          </div>
          <div>
            <p className="font-semibold">Auth</p>
            <p className="text-xs text-slate-500 mt-1">JWT + Google OAuth · role guards</p>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5 flex gap-4">
          <div className="h-11 w-11 rounded-xl bg-sky-500/10 flex items-center justify-center shrink-0">
            <Shield className="h-5 w-5 text-sky-500" />
          </div>
          <div>
            <p className="font-semibold">Gateways</p>
            <p className="text-xs text-slate-500 mt-1">Stripe test + bKash sandbox</p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6 space-y-5 max-w-xl">
        <h2 className="font-semibold">Feature flags</h2>

        <label className="flex items-center justify-between gap-4 cursor-pointer">
          <div>
            <p className="text-sm font-medium">Maintenance mode</p>
            <p className="text-xs text-slate-500">Block student portal actions (UI flag)</p>
          </div>
          <button
            type="button"
            onClick={() => setMaintenance((v) => !v)}
            className={`relative h-7 w-12 rounded-full transition ${
              maintenance ? "bg-amber-500" : "bg-slate-300 dark:bg-white/20"
            }`}
          >
            <span
              className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition ${
                maintenance ? "left-5" : "left-0.5"
              }`}
            />
          </button>
        </label>

        <label className="flex items-center justify-between gap-4 cursor-pointer">
          <div>
            <p className="text-sm font-medium">Open registration</p>
            <p className="text-xs text-slate-500">Allow public sign-up</p>
          </div>
          <button
            type="button"
            onClick={() => setRegOpen((v) => !v)}
            className={`relative h-7 w-12 rounded-full transition ${
              regOpen ? "bg-emerald-500" : "bg-slate-300 dark:bg-white/20"
            }`}
          >
            <span
              className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition ${
                regOpen ? "left-5" : "left-0.5"
              }`}
            />
          </button>
        </label>

        <p className="text-[11px] text-slate-400">
          Flags are client-side demo state. Wire to DB / env for production.
        </p>
      </div>
    </DashboardShell>
  );
}