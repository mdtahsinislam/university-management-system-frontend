// //D:\university-management-system-frontend\src\app\dashboard\admin\students\page.tsx
// "use client";

// import { useEffect, useState } from "react";
// import { DashboardShell } from "@/components/layout/DashboardShell";
// import {
//   TrendingUp, Users, GraduationCap, BookOpen, Building2, Library,
//   ClipboardList, FileText, Wallet, Bell, Mail, Settings, UserCircle, Loader2,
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

// type Row = { name: string; email: string; studentId: string; courseCode: string };

// export default function AdminStudentsPage() {
//   const [rows, setRows] = useState<Row[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     (async () => {
//       try {
//         const res = await fetch("/api/v1/students/enrolled");
//         const json = await res.json();
//         if (res.ok) setRows(json.data || []);
//       } catch {}
//       finally { setLoading(false); }
//     })();
//   }, []);

//   return (
//     <DashboardShell title="Students" nav={adminNav} allowedRoles={["ADMIN", "SUPER_ADMIN"]}>
//       {loading ? (
//         <div className="py-16 flex justify-center"><Loader2 className="h-8 w-8 animate-spin text-indigo-500" /></div>
//       ) : (
//         <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
//           <table className="w-full text-sm">
//             <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
//               <tr>
//                 <th className="px-4 py-3">Name</th>
//                 <th className="px-4 py-3">Student ID</th>
//                 <th className="px-4 py-3">Email</th>
//                 <th className="px-4 py-3">Course</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-100 dark:divide-white/5">
//               {rows.length === 0 ? (
//                 <tr><td colSpan={4} className="px-4 py-10 text-center text-slate-500">No enrolled students.</td></tr>
//               ) : (
//                 rows.map((r, i) => (
//                   <tr key={`${r.email}-${r.courseCode}-${i}`}>
//                     <td className="px-4 py-3 font-medium">{r.name}</td>
//                     <td className="px-4 py-3 font-mono text-xs">{r.studentId}</td>
//                     <td className="px-4 py-3 text-xs text-slate-500">{r.email}</td>
//                     <td className="px-4 py-3 font-mono text-xs text-indigo-500">{r.courseCode}</td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </DashboardShell>
//   );
// }


//D:\university-management-system-frontend\src\app\dashboard\admin\students\page.tsx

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

type StudentRow = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  studentId?: string | null;
  avatar?: string | null;
  program?: string | null;
  createdAt?: string;
  courses: string[];
};

export default function AdminStudentsPage() {
  const { accessToken } = useAuthStore();
  const [rows, setRows] = useState<StudentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        // 1) All users with role STUDENT
        const usersRes = await fetch("/api/v1/admin/users", {
          headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
          cache: "no-store",
        });
        const usersJson = await usersRes.json();
        const students = (usersJson.data || []).filter(
          (u: { role: string }) => u.role === "STUDENT"
        );

        // 2) Enrollments → map userId → course codes
        const enrRes = await fetch("/api/v1/students/enrolled", {
          cache: "no-store",
        });
        const enrJson = await enrRes.json();
        const enrollments: {
          userId: string;
          courseCode: string;
          courseTitle?: string | null;
        }[] = enrJson.data || [];

        const courseMap = new Map<string, string[]>();
        for (const e of enrollments) {
          const label = e.courseTitle
            ? `${e.courseCode} (${e.courseTitle})`
            : e.courseCode;
          const list = courseMap.get(e.userId) || [];
          if (!list.includes(label)) list.push(label);
          courseMap.set(e.userId, list);
        }

        const merged: StudentRow[] = students.map(
          (u: {
            id: string;
            name: string;
            email: string;
            phone?: string | null;
            studentId?: string | null;
            avatar?: string | null;
            program?: string | null;
            createdAt?: string;
          }) => ({
            id: u.id,
            name: u.name,
            email: u.email,
            phone: u.phone,
            studentId: u.studentId,
            avatar: u.avatar,
            program: u.program,
            createdAt: u.createdAt,
            courses: courseMap.get(u.id) || [],
          })
        );

        setRows(merged);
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
        r.studentId?.toLowerCase().includes(s) ||
        r.phone?.toLowerCase().includes(s) ||
        r.courses.some((c) => c.toLowerCase().includes(s))
    );
  }, [rows, q]);

  return (
    <DashboardShell
      title="Students"
      nav={adminNav}
      allowedRoles={["ADMIN", "SUPER_ADMIN"]}
    >
      <p className="text-sm text-slate-500 mb-4">
        All users with role <span className="font-semibold text-indigo-500">STUDENT</span>
        {" · "}
        {rows.length} total
      </p>

      <div className="relative max-w-md mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          className="input pl-10"
          placeholder="Search name, email, student ID, course…"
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
          <table className="w-full text-sm min-w-[900px]">
            <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Student ID</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Program</th>
                <th className="px-4 py-3">Enrolled courses</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-12 text-center text-slate-500"
                  >
                    No STUDENT users found.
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
                          <div className="h-9 w-9 rounded-xl bg-indigo-500/15 flex items-center justify-center">
                            <UserCircle className="h-5 w-5 text-indigo-500" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="font-medium truncate max-w-[180px]">
                            {r.name}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate max-w-[180px]">
                            {r.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs">
                      {r.studentId || "—"}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {r.phone || "—"}
                    </td>
                    <td className="px-4 py-3 text-xs">
                      {r.program || "—"}
                    </td>
                    <td className="px-4 py-3">
                      {r.courses.length === 0 ? (
                        <span className="text-xs text-slate-400">None</span>
                      ) : (
                        <div className="flex flex-wrap gap-1.5">
                          {r.courses.map((c) => (
                            <span
                              key={c}
                              className="text-[11px] font-medium text-indigo-600 bg-indigo-500/10 px-2 py-0.5 rounded-full"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      )}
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