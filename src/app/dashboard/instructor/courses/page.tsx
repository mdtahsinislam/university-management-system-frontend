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

const courses = [
  { code: "CSE-310", title: "Database Systems", credit: 3, sections: 2, students: 58 },
  { code: "CSE-320", title: "Software Engineering", credit: 3, sections: 2, students: 52 },
  { code: "CSE-410", title: "Machine Learning", credit: 3, sections: 1, students: 32 },
];

export default function InstructorCoursesPage() {
  return (
    <DashboardShell title="My Courses" nav={instructorNav} allowedRoles={["INSTRUCTOR"]}>
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Credit</th>
              <th className="px-4 py-3">Sections</th>
              <th className="px-4 py-3">Students</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {courses.map((c) => (
              <tr key={c.code} className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02]">
                <td className="px-4 py-3 font-mono text-indigo-500">{c.code}</td>
                <td className="px-4 py-3 font-medium">{c.title}</td>
                <td className="px-4 py-3">{c.credit}</td>
                <td className="px-4 py-3">{c.sections}</td>
                <td className="px-4 py-3">{c.students}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}