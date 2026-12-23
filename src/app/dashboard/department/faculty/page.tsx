//D:\university-management-system-frontend\src\app\dashboard\department\faculty\page.tsx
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

const faculty = [
  { name: "Dr. Rahman", email: "rahman@university.edu", designation: "Professor", courses: 2 },
  { name: "Prof. Karim", email: "karim@university.edu", designation: "Associate Professor", courses: 2 },
  { name: "Dr. Sultana", email: "sultana@university.edu", designation: "Assistant Professor", courses: 3 },
  { name: "Mr. Hasan", email: "hasan@university.edu", designation: "Lecturer", courses: 2 },
];

export default function DeptFacultyPage() {
  return (
    <DashboardShell title="Faculty" nav={deptNav} allowedRoles={["DEPARTMENT_ADMIN"]}>
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Designation</th>
              <th className="px-4 py-3">Courses</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {faculty.map((f) => (
              <tr key={f.email}>
                <td className="px-4 py-3 font-medium">{f.name}</td>
                <td className="px-4 py-3 text-slate-500 text-xs">{f.email}</td>
                <td className="px-4 py-3">{f.designation}</td>
                <td className="px-4 py-3">{f.courses}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}