

//D:\university-management-system-frontend\src\app\dashboard\department\results\page.tsx
"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useAuthStore } from "@/store/authStore";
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

type ResultRow = {
  id: string;
  email: string;
  studentId: string;
  courseCode: string;
  courseTitle: string | null;
  semester: string;
  total: number;
  grade: string | null;
  gradePoint: number | null;
};

export default function DeptResultsPage() {
  const { accessToken } = useAuthStore();
  const [rows, setRows] = useState<ResultRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/v1/results", {
          headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
        });
        const json = await res.json();
        if (res.ok) setRows(json.data || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [accessToken]);

  return (
    <DashboardShell title="Department Results" nav={deptNav} allowedRoles={["DEPARTMENT_ADMIN"]}>
      <p className="text-sm text-slate-500 mb-4">
        Grades entered by instructors (from Result table).
      </p>
      {loading ? (
        <div className="py-16 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto">
          <table className="w-full text-sm min-w-[700px]">
            <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Semester</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Grade</th>
                <th className="px-4 py-3">GP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                    No results published yet.
                  </td>
                </tr>
              ) : (
                rows.map((r) => (
                  <tr key={r.id}>
                    <td className="px-4 py-3">
                      <p className="font-mono text-xs">{r.studentId}</p>
                      <p className="text-[11px] text-slate-500">{r.email}</p>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-indigo-500">
                      {r.courseCode}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">{r.semester}</td>
                    <td className="px-4 py-3 font-semibold">{r.total}</td>
                    <td className="px-4 py-3 font-bold text-indigo-600">{r.grade}</td>
                    <td className="px-4 py-3">{r.gradePoint?.toFixed(2)}</td>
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