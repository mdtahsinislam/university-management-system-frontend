
// //D:\university-management-system-frontend\src\app\dashboard\admin\instructors\page.tsx
// "use client";

// import { DashboardShell } from "@/components/layout/DashboardShell";
// import {
//   TrendingUp, Users, GraduationCap, BookOpen, Building2, Library,
//   ClipboardList, FileText, Wallet, Bell, Mail, Settings, UserCircle,
// } from "lucide-react";

// const adminNav = [
//   { href: "/dashboard/admin", label: "Overview", icon: <TrendingUp size={15} /> },
//   { href: "/dashboard/admin/users", label: "All Users", icon: <Users size={15} /> },
//   { href: "/dashboard/admin/students", label: "Students", icon: <GraduationCap size={15} /> },
//   { href: "/dashboard/admin/instructors", label: "Instructors", icon: <BookOpen size={15} /> },
//   { href: "/dashboard/admin/departments", label: "Departments", icon: <Building2 size={15} /> },
//   { href: "/dashboard/admin/courses", label: "Courses", icon: <Library size={15} /> },
//   { href: "/dashboard/admin/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
//   { href: "/dashboard/admin/results", label: "Results", icon: <FileText size={15} /> },
//   { href: "/dashboard/admin/payments", label: "Payments", icon: <Wallet size={15} /> },
//   { href: "/dashboard/admin/notices", label: "Notices", icon: <Bell size={15} /> },
//   { href: "/dashboard/admin/contact", label: "Contact Msgs", icon: <Mail size={15} /> },
//   { href: "/dashboard/admin/settings", label: "Settings", icon: <Settings size={15} /> },
//   { href: "/dashboard/admin/profile", label: "Profile", icon: <UserCircle size={15} /> },
// ];

// const faculty = [
//   { name: "Dr. Rahman", email: "rahman@university.edu", dept: "CSE", courses: 2 },
//   { name: "Prof. Karim", email: "karim@university.edu", dept: "CSE", courses: 2 },
//   { name: "Dr. Sultana", email: "sultana@university.edu", dept: "EEE", courses: 3 },
//   { name: "Mr. Hasan", email: "hasan@university.edu", dept: "BBA", courses: 2 },
// ];

// export default function AdminInstructorsPage() {
//   return (
//     <DashboardShell title="Instructors" nav={adminNav} allowedRoles={["ADMIN", "SUPER_ADMIN"]}>
//       <p className="text-sm text-slate-500 mb-4">
//         Faculty roster. Role = INSTRUCTOR users also appear under All Users for role changes.
//       </p>
//       <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
//         <table className="w-full text-sm">
//           <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
//             <tr>
//               <th className="px-4 py-3">Name</th>
//               <th className="px-4 py-3">Email</th>
//               <th className="px-4 py-3">Dept</th>
//               <th className="px-4 py-3">Courses</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-slate-100 dark:divide-white/5">
//             {faculty.map((f) => (
//               <tr key={f.email}>
//                 <td className="px-4 py-3 font-medium">{f.name}</td>
//                 <td className="px-4 py-3 text-xs text-slate-500">{f.email}</td>
//                 <td className="px-4 py-3">{f.dept}</td>
//                 <td className="px-4 py-3">{f.courses}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </DashboardShell>
//   );
// }

//D:\university-management-system-frontend\src\app\dashboard\admin\instructors\page.tsx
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

type InstructorRow = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  avatar?: string | null;
  program?: string | null;
  studentId?: string | null;
  createdAt?: string;
};

export default function AdminInstructorsPage() {
  const { accessToken } = useAuthStore();
  const [rows, setRows] = useState<InstructorRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/v1/admin/users", {
          headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
          cache: "no-store",
        });
        const json = await res.json();
        if (res.ok) {
          const instructors = (json.data || []).filter(
            (u: { role: string }) => u.role === "INSTRUCTOR"
          );
          setRows(instructors);
        } else {
          setRows([]);
        }
      } catch {
        setRows([]);
      } finally {
        setLoading(false);
      }
    })();
  }, [accessToken]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return rows;
    return rows.filter(
      (r) =>
        r.name?.toLowerCase().includes(s) ||
        r.email?.toLowerCase().includes(s) ||
        r.phone?.toLowerCase().includes(s) ||
        r.program?.toLowerCase().includes(s)
    );
  }, [rows, q]);

  return (
    <DashboardShell
      title="Instructors"
      nav={adminNav}
      allowedRoles={["ADMIN", "SUPER_ADMIN"]}
    >
      <p className="text-sm text-slate-500 mb-4">
        All users with role{" "}
        <span className="font-semibold text-indigo-500">INSTRUCTOR</span>
        {" · "}
        {rows.length} total
      </p>

      <div className="relative max-w-md mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          className="input pl-10"
          placeholder="Search name, email, phone…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="py-16 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto">
          <table className="w-full text-sm min-w-[800px]">
            <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Instructor</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Department / Program</th>
                <th className="px-4 py-3">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-12 text-center text-slate-500"
                  >
                    No INSTRUCTOR users found.
                    <p className="text-xs mt-1">
                      Assign role from All Users, or register with INSTRUCTOR.
                    </p>
                  </td>
                </tr>
              ) : (
                filtered.map((r) => (
                  <tr
                    key={r.id}
                    className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02]"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {r.avatar ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={r.avatar}
                            alt=""
                            className="h-9 w-9 rounded-xl object-cover border border-slate-200 dark:border-white/10"
                          />
                        ) : (
                          <div className="h-9 w-9 rounded-xl bg-purple-500/15 flex items-center justify-center">
                            <UserCircle className="h-5 w-5 text-purple-500" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="font-medium truncate max-w-[200px]">
                            {r.name}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate max-w-[200px]">
                            {r.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {r.phone || "—"}
                    </td>
                    <td className="px-4 py-3 text-xs">
                      {r.program || "—"}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                      {r.createdAt
                        ? new Date(r.createdAt).toLocaleDateString("en-GB")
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