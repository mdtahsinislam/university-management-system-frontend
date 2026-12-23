"use client";

import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  BookOpen, ClipboardList, Calendar, GraduationCap, Users,
  Bell, UserCircle, TrendingUp, Building2,
} from "lucide-react";

const instructorNav = [
  { href: "/dashboard/instructor", label: "Overview", icon: <TrendingUp size={15} /> },
  { href: "/dashboard/instructor/courses", label: "My Courses", icon: <BookOpen size={15} /> },
  { href: "/dashboard/instructor/sections", label: "Sections", icon: <Building2 size={15} /> },
  { href: "/dashboard/instructor/students", label: "Students", icon: <Users size={15} /> },
  { href: "/dashboard/instructor/attendance", label: "Attendance", icon: <Calendar size={15} /> },
  { href: "/dashboard/instructor/exams", label: "Exams", icon: <ClipboardList size={15} /> },
  { href: "/dashboard/instructor/marks", label: "Marks Entry", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/instructor/notices", label: "Notices", icon: <Bell size={15} /> },
  { href: "/dashboard/instructor/profile", label: "Profile", icon: <UserCircle size={15} /> },
];

const exams = [
  { course: "CSE-310", type: "Midterm", date: "5 Dec 2026", status: "Scheduled" },
  { course: "CSE-320", type: "Midterm", date: "7 Dec 2026", status: "Scheduled" },
  { course: "CSE-410", type: "Quiz 2", date: "28 Nov 2026", status: "Completed" },
  { course: "CSE-310", type: "Lab Final", date: "20 Dec 2026", status: "Draft" },
];

export default function InstructorExamsPage() {
  return (
    <DashboardShell title="Exams" nav={instructorNav} allowedRoles={["INSTRUCTOR"]}>
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Course</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {exams.map((e) => (
              <tr key={e.course + e.type}>
                <td className="px-4 py-3 font-mono text-indigo-500">{e.course}</td>
                <td className="px-4 py-3 font-medium">{e.type}</td>
                <td className="px-4 py-3 text-slate-500">{e.date}</td>
                <td className="px-4 py-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-indigo-600 bg-indigo-500/10 px-2 py-0.5 rounded-full">
                    {e.status}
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