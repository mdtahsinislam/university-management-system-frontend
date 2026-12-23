//D:\university-management-system-frontend\src\app\dashboard\student\courses\page.tsx
"use client";

import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  BookOpen, ClipboardList, Calendar, GraduationCap,
  FileText, Wallet, Bell, UserCircle, TrendingUp,
} from "lucide-react";

const studentNav = [
  { href: "/dashboard/student", label: "Overview", icon: <TrendingUp size={15} /> },
  { href: "/dashboard/student/courses", label: "My Courses", icon: <BookOpen size={15} /> },
  { href: "/dashboard/student/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
  { href: "/dashboard/student/attendance", label: "Attendance", icon: <Calendar size={15} /> },
  { href: "/dashboard/student/results", label: "Results", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/student/transcript", label: "Transcript", icon: <FileText size={15} /> },
  { href: "/dashboard/student/fees", label: "Fees & Payments", icon: <Wallet size={15} /> },
  { href: "/dashboard/student/notices", label: "Notices", icon: <Bell size={15} /> },
  { href: "/dashboard/student/profile", label: "Profile", icon: <UserCircle size={15} /> },
];

const courses = [
  { code: "CSE-310", title: "Database Systems", credit: 3, instructor: "Dr. Rahman", status: "Enrolled" },
  { code: "CSE-320", title: "Software Engineering", credit: 3, instructor: "Prof. Karim", status: "Enrolled" },
  { code: "CSE-301", title: "Algorithms", credit: 3, instructor: "Dr. Sultana", status: "Enrolled" },
  { code: "MAT-201", title: "Linear Algebra", credit: 3, instructor: "Mr. Hasan", status: "Enrolled" },
  { code: "ENG-102", title: "Technical Writing", credit: 2, instructor: "Ms. Akter", status: "Enrolled" },
];

export default function StudentCoursesPage() {
  return (
    <DashboardShell title="My Courses" nav={studentNav} allowedRoles={["STUDENT"]}>
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Course</th>
              <th className="px-4 py-3">Credit</th>
              <th className="px-4 py-3">Instructor</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {courses.map((c) => (
              <tr key={c.code} className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02]">
                <td className="px-4 py-3 font-mono text-indigo-500">{c.code}</td>
                <td className="px-4 py-3 font-medium">{c.title}</td>
                <td className="px-4 py-3">{c.credit}</td>
                <td className="px-4 py-3 text-slate-500">{c.instructor}</td>
                <td className="px-4 py-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full">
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