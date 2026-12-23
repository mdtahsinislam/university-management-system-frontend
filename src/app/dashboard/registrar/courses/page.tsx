//D:\university-management-system-frontend\src\app\dashboard\registrar\courses\page.tsx
"use client";

import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  BookOpen, ClipboardList, GraduationCap, FileText, UserPlus,
  Calendar, Bell, UserCircle, TrendingUp,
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

const courses = [
  { code: "CSE-310", title: "Database Systems", dept: "CSE", credit: 3, open: true },
  { code: "CSE-320", title: "Software Engineering", dept: "CSE", credit: 3, open: true },
  { code: "EEE-210", title: "Circuit Theory", dept: "EEE", credit: 3, open: true },
  { code: "BBA-101", title: "Principles of Management", dept: "BBA", credit: 3, open: false },
];

export default function RegistrarCoursesPage() {
  return (
    <DashboardShell title="Course Catalog" nav={registrarNav} allowedRoles={["REGISTRAR"]}>
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Dept</th>
              <th className="px-4 py-3">Credit</th>
              <th className="px-4 py-3">Registration</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {courses.map((c) => (
              <tr key={c.code}>
                <td className="px-4 py-3 font-mono text-indigo-500">{c.code}</td>
                <td className="px-4 py-3 font-medium">{c.title}</td>
                <td className="px-4 py-3">{c.dept}</td>
                <td className="px-4 py-3">{c.credit}</td>
                <td className="px-4 py-3">
                  <span
                    className={`text-[11px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                      c.open
                        ? "text-emerald-600 bg-emerald-500/10"
                        : "text-slate-500 bg-slate-500/10"
                    }`}
                  >
                    {c.open ? "Open" : "Closed"}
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