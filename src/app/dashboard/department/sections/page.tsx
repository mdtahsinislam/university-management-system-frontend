//D:\university-management-system-frontend\src\app\dashboard\department\sections\page.tsx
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

const sections = [
  { course: "CSE-310", section: "A", faculty: "Dr. Rahman", room: "Lab-3", seats: "30/30" },
  { course: "CSE-310", section: "B", faculty: "Dr. Rahman", room: "Lab-3", seats: "28/30" },
  { course: "CSE-320", section: "A", faculty: "Prof. Karim", room: "R-204", seats: "26/30" },
  { course: "CSE-410", section: "A", faculty: "Dr. Sultana", room: "R-301", seats: "32/35" },
];

export default function DeptSectionsPage() {
  return (
    <DashboardShell title="Sections" nav={deptNav} allowedRoles={["DEPARTMENT_ADMIN"]}>
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Course</th>
              <th className="px-4 py-3">Section</th>
              <th className="px-4 py-3">Faculty</th>
              <th className="px-4 py-3">Room</th>
              <th className="px-4 py-3">Seats</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {sections.map((s) => (
              <tr key={`${s.course}-${s.section}`}>
                <td className="px-4 py-3 font-mono text-indigo-500">{s.course}</td>
                <td className="px-4 py-3 font-semibold">{s.section}</td>
                <td className="px-4 py-3">{s.faculty}</td>
                <td className="px-4 py-3 text-slate-500">{s.room}</td>
                <td className="px-4 py-3">{s.seats}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}