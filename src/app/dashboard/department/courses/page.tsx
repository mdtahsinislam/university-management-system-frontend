//D:\university-management-system-frontend\src\app\dashboard\department\courses\page.tsx
"use client";

import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  BookOpen, ClipboardList, Users, GraduationCap, Building2,
  FileText, Bell, UserCircle, TrendingUp,
} from "lucide-react";

const deptNav = [
  { href: "/dashboard/department", label: "Overview", icon: <TrendingUp size={15} /> },
  { href: "/dashboard/department/courses", label: "Courses", icon: <BookOpen size={15} /> },
  { href: "/dashboard/department/faculty", label: "Faculty", icon: <Users size={15} /> },
  { href: "/dashboard/department/students", label: "Students", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/department/sections", label: "Sections", icon: <Building2 size={15} /> },
  { href: "/dashboard/department/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
  { href: "/dashboard/department/results", label: "Results", icon: <FileText size={15} /> },
  { href: "/dashboard/department/notices", label: "Notices", icon: <Bell size={15} /> },
  { href: "/dashboard/department/profile", label: "Profile", icon: <UserCircle size={15} /> },
];

const courses = [
  { code: "CSE-110", title: "Intro to Programming", credit: 3, level: "1st Year", status: "Active" },
  { code: "CSE-210", title: "Data Structures", credit: 3, level: "2nd Year", status: "Active" },
  { code: "CSE-310", title: "Database Systems", credit: 3, level: "3rd Year", status: "Active" },
  { code: "CSE-320", title: "Software Engineering", credit: 3, level: "3rd Year", status: "Active" },
  { code: "CSE-410", title: "Machine Learning", credit: 3, level: "4th Year", status: "Active" },
  { code: "CSE-450", title: "Cloud Computing", credit: 3, level: "4th Year", status: "Draft" },
];

export default function DeptCoursesPage() {
  return (
    <DashboardShell title="Department Courses" nav={deptNav} allowedRoles={["DEPARTMENT_ADMIN"]}>
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Credit</th>
              <th className="px-4 py-3">Level</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {courses.map((c) => (
              <tr key={c.code} className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02]">
                <td className="px-4 py-3 font-mono text-indigo-500">{c.code}</td>
                <td className="px-4 py-3 font-medium">{c.title}</td>
                <td className="px-4 py-3">{c.credit}</td>
                <td className="px-4 py-3 text-slate-500">{c.level}</td>
                <td className="px-4 py-3">
                  <span
                    className={`text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full ${
                      c.status === "Active"
                        ? "text-emerald-600 bg-emerald-500/10"
                        : "text-amber-600 bg-amber-500/10"
                    }`}
                  >
                    {c.status}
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