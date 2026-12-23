//D:\university-management-system-frontend\src\app\dashboard\registrar\students\page.tsx
"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  BookOpen, ClipboardList, GraduationCap, FileText, UserPlus,
  Calendar, Bell, UserCircle, TrendingUp, Loader2, Search,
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

type Row = {
  name: string;
  email: string;
  studentId: string;
  courseCode: string;
  courseTitle: string | null;
};

export default function RegistrarStudentsPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");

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

  const filtered = rows.filter((r) => {
    const s = q.toLowerCase();
    if (!s) return true;
    return (
      r.name?.toLowerCase().includes(s) ||
      r.email?.toLowerCase().includes(s) ||
      r.studentId?.toLowerCase().includes(s) ||
      r.courseCode?.toLowerCase().includes(s)
    );
  });

  return (
    <DashboardShell title="Student Records" nav={registrarNav} allowedRoles={["REGISTRAR"]}>
      <div className="mb-4 relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          className="input pl-10"
          placeholder="Search name, ID, email, course…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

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
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-10 text-center text-slate-500">
                    No student records found.
                  </td>
                </tr>
              ) : (
                filtered.map((r, i) => (
                  <tr key={`${r.email}-${r.courseCode}-${i}`}>
                    <td className="px-4 py-3 font-medium">{r.name}</td>
                    <td className="px-4 py-3 font-mono text-xs">{r.studentId}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">{r.email}</td>
                    <td className="px-4 py-3 font-mono text-xs text-indigo-500">{r.courseCode}</td>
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