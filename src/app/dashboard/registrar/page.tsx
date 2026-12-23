//D:\university-management-system-frontend\src\app\dashboard\registrar\page.tsx
"use client";

import Link from "next/link";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  BookOpen,
  ClipboardList,
  GraduationCap,
  FileText,
  UserPlus,
  Calendar,
  Bell,
  UserCircle,
  TrendingUp,
  Clock,
} from "lucide-react";

const registrarNav = [
  { href: "/dashboard/registrar", label: "Overview", icon: <TrendingUp size={15} /> },
  { href: "/dashboard/registrar/students", label: "Students", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/registrar/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
  { href: "/dashboard/registrar/transcripts", label: "Transcripts", icon: <FileText size={15} /> },
  { href: "/dashboard/registrar/admissions", label: "Admissions", icon: <UserPlus size={15} /> },
  { href: "/dashboard/registrar/courses", label: "Courses", icon: <BookOpen size={15} /> },
  { href: "/dashboard/registrar/calendar", label: "Calendar", icon: <Calendar size={15} /> },
  { href: "/dashboard/registrar/notices", label: "Notices", icon: <Bell size={15} /> },
  { href: "/dashboard/registrar/profile", label: "Profile", icon: <UserCircle size={15} /> },
];

const stats = [
  { label: "Active Students", value: "2,840", sub: "All programs", icon: GraduationCap, color: "text-indigo-500" },
  { label: "Pending Enrollment", value: "56", sub: "Needs approval", icon: ClipboardList, color: "text-amber-500" },
  { label: "Transcript Requests", value: "12", sub: "This week", icon: FileText, color: "text-purple-500" },
  { label: "New Admissions", value: "38", sub: "Fall intake", icon: UserPlus, color: "text-emerald-500" },
];

const queue = [
  { title: "Approve late enrollment — CSE-310", type: "Enrollment" },
  { title: "Sealed transcript — ID 2022-118", type: "Transcript" },
  { title: "Verify transfer credit — EEE", type: "Admission" },
];

export default function RegistrarDashboardPage() {
  return (
    <DashboardShell title="Registrar Overview" nav={registrarNav} allowedRoles={["REGISTRAR"]}>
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
            <Link href="/dashboard/registrar/enrollment" className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-colors">
              <ClipboardList className="h-5 w-5 text-amber-500" />
              <div>
                <p className="text-sm font-medium">Review enrollment</p>
                <p className="text-xs text-slate-500">Approve / reject requests</p>
              </div>
            </Link>
            <Link href="/dashboard/registrar/transcripts" className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-colors">
              <FileText className="h-5 w-5 text-purple-500" />
              <div>
                <p className="text-sm font-medium">Transcripts</p>
                <p className="text-xs text-slate-500">Issue official copies</p>
              </div>
            </Link>
            <Link href="/dashboard/registrar/students" className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-colors">
              <GraduationCap className="h-5 w-5 text-indigo-500" />
              <div>
                <p className="text-sm font-medium">Student records</p>
                <p className="text-xs text-slate-500">Search & update profiles</p>
              </div>
            </Link>
            <Link href="/dashboard/registrar/admissions" className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-colors">
              <UserPlus className="h-5 w-5 text-emerald-500" />
              <div>
                <p className="text-sm font-medium">Admissions</p>
                <p className="text-xs text-slate-500">New intake processing</p>
              </div>
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6">
          <h2 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Clock size={16} className="text-slate-400" />
            Queue
          </h2>
          <ul className="space-y-3">
            {queue.map((q) => (
              <li key={q.title} className="rounded-xl bg-slate-50 dark:bg-white/[0.03] px-3 py-2.5">
                <p className="text-sm font-medium">{q.title}</p>
                <p className="text-[10px] uppercase tracking-wide text-indigo-500 font-semibold mt-0.5">
                  {q.type}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </DashboardShell>
  );
}