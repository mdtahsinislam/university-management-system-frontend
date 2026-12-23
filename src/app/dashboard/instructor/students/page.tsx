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

const students = [
  { id: "2024-001", name: "Rahim Ahmed", course: "CSE-310", section: "A", email: "rahim@student.edu" },
  { id: "2024-014", name: "Nusrat Jahan", course: "CSE-310", section: "A", email: "nusrat@student.edu" },
  { id: "2024-022", name: "Karim Hasan", course: "CSE-320", section: "B", email: "karim@student.edu" },
  { id: "2023-088", name: "Sadia Islam", course: "CSE-410", section: "A", email: "sadia@student.edu" },
];

export default function InstructorStudentsPage() {
  return (
    <DashboardShell title="Students" nav={instructorNav} allowedRoles={["INSTRUCTOR"]}>
      <p className="text-sm text-slate-500 mb-4">Students enrolled in your sections.</p>
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Course</th>
              <th className="px-4 py-3">Section</th>
              <th className="px-4 py-3">Email</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {students.map((s) => (
              <tr key={s.id + s.course}>
                <td className="px-4 py-3 font-mono text-xs">{s.id}</td>
                <td className="px-4 py-3 font-medium">{s.name}</td>
                <td className="px-4 py-3 text-indigo-500 font-mono text-xs">{s.course}</td>
                <td className="px-4 py-3">{s.section}</td>
                <td className="px-4 py-3 text-slate-500 text-xs">{s.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}