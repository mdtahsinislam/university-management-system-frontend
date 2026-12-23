//D:\university-management-system-frontend\src\app\dashboard\admin\enrollment\page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useAuthStore } from "@/store/authStore";
import {
  TrendingUp,
  Users,
  GraduationCap,
  BookOpen,
  Building2,
  Library,
  ClipboardList,
  FileText,
  Wallet,
  Bell,
  Mail,
  Settings,
  UserCircle,
  Loader2,
  Search,
  RefreshCw,
} from "lucide-react";

const adminNav = [
  { href: "/dashboard/admin", label: "Overview", icon: <TrendingUp size={15} /> },
  { href: "/dashboard/admin/users", label: "All Users", icon: <Users size={15} /> },
  { href: "/dashboard/admin/students", label: "Students", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/admin/instructors", label: "Instructors", icon: <BookOpen size={15} /> },
  { href: "/dashboard/admin/departments", label: "Departments", icon: <Building2 size={15} /> },
  { href: "/dashboard/admin/courses", label: "Courses", icon: <Library size={15} /> },
  { href: "/dashboard/admin/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
  { href: "/dashboard/admin/results", label: "Results", icon: <FileText size={15} /> },
  { href: "/dashboard/admin/payments", label: "Payments", icon: <Wallet size={15} /> },
  { href: "/dashboard/admin/notices", label: "Notices", icon: <Bell size={15} /> },
  { href: "/dashboard/admin/contact", label: "Contact Msgs", icon: <Mail size={15} /> },
  { href: "/dashboard/admin/settings", label: "Settings", icon: <Settings size={15} /> },
  { href: "/dashboard/admin/profile", label: "Profile", icon: <UserCircle size={15} /> },
];

type EnrollmentRow = {
  id: string;
  userId: string;
  email: string;
  studentId: string;
  courseCode: string;
  courseTitle?: string | null;
  date: string;
  status: string;
  createdAt: string;
};

function StatusBadge({ status }: { status: string }) {
  const s = (status || "").toUpperCase();
  const cls =
    s === "ENROLLED"
      ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
      : s === "DROPPED" || s === "CANCELLED"
        ? "bg-red-500/10 text-red-600 border-red-500/20"
        : "bg-slate-500/10 text-slate-600 border-slate-500/20";
  return (
    <span
      className={`inline-flex text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full border ${cls}`}
    >
      {status || "—"}
    </span>
  );
}

export default function AdminEnrollmentPage() {
  const { accessToken } = useAuthStore();
  const [rows, setRows] = useState<EnrollmentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");
  const [courseFilter, setCourseFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  async function load() {
    setLoading(true);
    setError("");
    try {
      // No userId filter → API returns latest enrollments (all, take 50+)
      // Fetch without limiting to one user: call without Bearer so GET returns all (take 50)
      // Better: always request with admin token but API currently filters by userId if token present.
      // So for admin list we call without forcing user scope — use a dedicated all fetch.
      const res = await fetch("/api/v1/enrollments?all=1", {
        headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
        cache: "no-store",
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.message || "Failed to load enrollments");
        setRows([]);
        return;
      }
      setRows(json.data || []);
    } catch {
      setError("Network error");
      setRows([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accessToken]);

  const courses = useMemo(() => {
    const set = new Set(rows.map((r) => r.courseCode).filter(Boolean));
    return ["ALL", ...Array.from(set).sort()];
  }, [rows]);

  const statuses = useMemo(() => {
    const set = new Set(rows.map((r) => r.status).filter(Boolean));
    return ["ALL", ...Array.from(set).sort()];
  }, [rows]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.filter((r) => {
      if (courseFilter !== "ALL" && r.courseCode !== courseFilter) return false;
      if (statusFilter !== "ALL" && r.status !== statusFilter) return false;
      if (!s) return true;
      return (
        r.email?.toLowerCase().includes(s) ||
        r.studentId?.toLowerCase().includes(s) ||
        r.courseCode?.toLowerCase().includes(s) ||
        r.courseTitle?.toLowerCase().includes(s) ||
        r.status?.toLowerCase().includes(s)
      );
    });
  }, [rows, q, courseFilter, statusFilter]);

  return (
    <DashboardShell
      title="Enrollment"
      nav={adminNav}
      allowedRoles={["ADMIN", "SUPER_ADMIN"]}
    >
      <p className="text-sm text-slate-500 mb-4">
        All course enrollments · {rows.length} records
        {filtered.length !== rows.length ? ` · showing ${filtered.length}` : ""}
      </p>

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            className="input pl-10"
            placeholder="Search email, student ID, course…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <select
          className="input max-w-[180px]"
          value={courseFilter}
          onChange={(e) => setCourseFilter(e.target.value)}
        >
          {courses.map((c) => (
            <option key={c} value={c}>
              {c === "ALL" ? "All courses" : c}
            </option>
          ))}
        </select>
        <select
          className="input max-w-[160px]"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          {statuses.map((st) => (
            <option key={st} value={st}>
              {st === "ALL" ? "All status" : st}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => load()}
          className="btn-secondary inline-flex items-center gap-2 text-sm"
        >
          <RefreshCw size={14} />
          Refresh
        </button>
      </div>

      {error && (
        <p className="mb-3 text-sm text-red-500">{error}</p>
      )}

      {loading ? (
        <div className="py-16 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto">
          <table className="w-full text-sm min-w-[1000px]">
            <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Student ID</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Enroll date</th>
                <th className="px-4 py-3">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-12 text-center text-slate-500"
                  >
                    No enrollments found.
                  </td>
                </tr>
              ) : (
                filtered.map((r) => (
                  <tr
                    key={r.id}
                    className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02]"
                  >
                    <td className="px-4 py-3 font-mono text-xs">
                      {r.studentId || "—"}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-300">
                      {r.email}
                    </td>
                    <td className="px-4 py-3 font-mono text-indigo-500 text-xs">
                      {r.courseCode}
                    </td>
                    <td className="px-4 py-3 text-sm max-w-[200px] truncate">
                      {r.courseTitle || "—"}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={r.status} />
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                      {r.date
                        ? new Date(r.date).toLocaleDateString("en-GB")
                        : "—"}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                      {r.createdAt
                        ? new Date(r.createdAt).toLocaleString("en-GB")
                        : "—"}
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