//D:\university-management-system-frontend\src\app\dashboard\department\students\page.tsx
"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  BookOpen, ClipboardList, Users, GraduationCap, Building2,
  FileText, Bell, UserCircle, TrendingUp, Loader2,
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

type Row = {
  name: string;
  email: string;
  studentId: string;
  courseCode: string;
  courseTitle: string | null;
};

export default function DeptStudentsPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/v1/students/enrolled");
        const json = await res.json();
        if (res.ok) setRows(json.data || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <DashboardShell title="Department Students" nav={deptNav} allowedRoles={["DEPARTMENT_ADMIN"]}>
      <p className="text-sm text-slate-500 mb-4">
        Students with role <strong>STUDENT</strong> and active enrollments.
      </p>
      {loading ? (
        <div className="py-16 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Student ID</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Course</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-10 text-center text-slate-500">
                    No enrolled students yet.
                  </td>
                </tr>
              ) : (
                rows.map((r, i) => (
                  <tr key={`${r.email}-${r.courseCode}-${i}`}>
                    <td className="px-4 py-3 font-medium">{r.name}</td>
                    <td className="px-4 py-3 font-mono text-xs">{r.studentId}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">{r.email}</td>
                    <td className="px-4 py-3 font-mono text-xs text-indigo-500">
                      {r.courseCode}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </DashboardShell>
  );
}