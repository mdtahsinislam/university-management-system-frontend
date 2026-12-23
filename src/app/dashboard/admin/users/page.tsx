// // // // //D:\university-management-system-frontend\src\app\dashboard\admin\users\page.tsx
// // // // "use client";

// // // // import { useEffect, useMemo, useState } from "react";
// // // // import { DashboardShell } from "@/components/layout/DashboardShell";
// // // // import { useAuthStore } from "@/store/authStore";
// // // // import {
// // // //   TrendingUp, Users, GraduationCap, BookOpen, Building2, Library,
// // // //   ClipboardList, FileText, Wallet, Bell, Mail, Settings, UserCircle,
// // // //   Loader2, Search, Shield,
// // // // } from "lucide-react";
// // // // import type { UserRole } from "@/types";

// // // // const adminNav = [
// // // //   { href: "/dashboard/admin", label: "Overview", icon: <TrendingUp size={15} /> },
// // // //   { href: "/dashboard/admin/users", label: "All Users", icon: <Users size={15} /> },
// // // //   { href: "/dashboard/admin/students", label: "Students", icon: <GraduationCap size={15} /> },
// // // //   { href: "/dashboard/admin/instructors", label: "Instructors", icon: <BookOpen size={15} /> },
// // // //   { href: "/dashboard/admin/departments", label: "Departments", icon: <Building2 size={15} /> },
// // // //   { href: "/dashboard/admin/courses", label: "Courses", icon: <Library size={15} /> },
// // // //   { href: "/dashboard/admin/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
// // // //   { href: "/dashboard/admin/results", label: "Results", icon: <FileText size={15} /> },
// // // //   { href: "/dashboard/admin/payments", label: "Payments", icon: <Wallet size={15} /> },
// // // //   { href: "/dashboard/admin/notices", label: "Notices", icon: <Bell size={15} /> },
// // // //   { href: "/dashboard/admin/contact", label: "Contact Msgs", icon: <Mail size={15} /> },
// // // //   { href: "/dashboard/admin/settings", label: "Settings", icon: <Settings size={15} /> },
// // // //   { href: "/dashboard/admin/profile", label: "Profile", icon: <UserCircle size={15} /> },
// // // // ];

// // // // const ROLES: UserRole[] = [
// // // //   "STUDENT",
// // // //   "INSTRUCTOR",
// // // //   "DEPARTMENT_ADMIN",
// // // //   "REGISTRAR",
// // // //   "FINANCE",
// // // //   "ADMIN",
// // // //   "SUPER_ADMIN",
// // // // ];

// // // // type UserRow = {
// // // //   id: string;
// // // //   name: string;
// // // //   email: string;
// // // //   role: UserRole;
// // // //   phone?: string | null;
// // // //   studentId?: string | null;
// // // //   avatar?: string | null;
// // // //   createdAt?: string;
// // // // };

// // // // export default function AdminUsersPage() {
// // // //   const { accessToken } = useAuthStore();
// // // //   const [rows, setRows] = useState<UserRow[]>([]);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [q, setQ] = useState("");
// // // //   const [roleFilter, setRoleFilter] = useState<string>("all");
// // // //   const [msg, setMsg] = useState("");

// // // //   async function load() {
// // // //     setLoading(true);
// // // //     try {
// // // //       const res = await fetch("/api/v1/admin/users", {
// // // //         headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
// // // //       });
// // // //       const json = await res.json();
// // // //       if (res.ok) setRows(json.data || []);
// // // //       else setRows([]);
// // // //     } catch {
// // // //       setRows([]);
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   }

// // // //   useEffect(() => {
// // // //     load();
// // // //     // eslint-disable-next-line react-hooks/exhaustive-deps
// // // //   }, [accessToken]);

// // // //   const filtered = useMemo(() => {
// // // //     const s = q.trim().toLowerCase();
// // // //     return rows.filter((u) => {
// // // //       if (roleFilter !== "all" && u.role !== roleFilter) return false;
// // // //       if (!s) return true;
// // // //       return (
// // // //         u.name?.toLowerCase().includes(s) ||
// // // //         u.email?.toLowerCase().includes(s) ||
// // // //         u.studentId?.toLowerCase().includes(s) ||
// // // //         u.role?.toLowerCase().includes(s)
// // // //       );
// // // //     });
// // // //   }, [rows, q, roleFilter]);

// // // //   async function changeRole(userId: string, role: UserRole) {
// // // //     setMsg("");
// // // //     try {
// // // //       const res = await fetch("/api/v1/admin/users", {
// // // //         method: "PATCH",
// // // //         headers: {
// // // //           "Content-Type": "application/json",
// // // //           ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
// // // //         },
// // // //         body: JSON.stringify({ userId, role }),
// // // //       });
// // // //       const json = await res.json();
// // // //       if (!res.ok) {
// // // //         setMsg(json.error || "Failed to update role");
// // // //         return;
// // // //       }
// // // //       setMsg("Role updated");
// // // //       setRows((prev) => prev.map((u) => (u.id === userId ? { ...u, role } : u)));
// // // //     } catch {
// // // //       setMsg("Network error");
// // // //     }
// // // //   }

// // // //   return (
// // // //     <DashboardShell title="All Users" nav={adminNav} allowedRoles={["ADMIN", "SUPER_ADMIN"]}>
// // // //       <div className="flex flex-col sm:flex-row gap-3 mb-4">
// // // //         <div className="relative flex-1 max-w-md">
// // // //           <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
// // // //           <input
// // // //             className="input pl-10"
// // // //             placeholder="Search name, email, student ID…"
// // // //             value={q}
// // // //             onChange={(e) => setQ(e.target.value)}
// // // //           />
// // // //         </div>
// // // //         <select
// // // //           className="input w-full sm:w-48"
// // // //           value={roleFilter}
// // // //           onChange={(e) => setRoleFilter(e.target.value)}
// // // //         >
// // // //           <option value="all">All roles</option>
// // // //           {ROLES.map((r) => (
// // // //             <option key={r} value={r}>
// // // //               {r.replace(/_/g, " ")}
// // // //             </option>
// // // //           ))}
// // // //         </select>
// // // //       </div>

// // // //       {msg && (
// // // //         <p className="mb-3 text-sm text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
// // // //           <Shield size={14} /> {msg}
// // // //         </p>
// // // //       )}

// // // //       {loading ? (
// // // //         <div className="py-16 flex justify-center">
// // // //           <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
// // // //         </div>
// // // //       ) : (
// // // //         <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto">
// // // //           <table className="w-full text-sm min-w-[900px]">
// // // //             <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
// // // //               <tr>
// // // //                 <th className="px-4 py-3">User</th>
// // // //                 <th className="px-4 py-3">Student ID</th>
// // // //                 <th className="px-4 py-3">Current role</th>
// // // //                 <th className="px-4 py-3">Change role</th>
// // // //               </tr>
// // // //             </thead>
// // // //             <tbody className="divide-y divide-slate-100 dark:divide-white/5">
// // // //               {filtered.length === 0 ? (
// // // //                 <tr>
// // // //                   <td colSpan={4} className="px-4 py-12 text-center text-slate-500">
// // // //                     No users found. Create `/api/v1/admin/users` or seed the database.
// // // //                   </td>
// // // //                 </tr>
// // // //               ) : (
// // // //                 filtered.map((u) => (
// // // //                   <tr key={u.id} className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02]">
// // // //                     <td className="px-4 py-3">
// // // //                       <div className="flex items-center gap-3">
// // // //                         {u.avatar ? (
// // // //                           // eslint-disable-next-line @next/next/no-img-element
// // // //                           <img src={u.avatar} alt="" className="h-9 w-9 rounded-xl object-cover" />
// // // //                         ) : (
// // // //                           <div className="h-9 w-9 rounded-xl bg-indigo-500/15 flex items-center justify-center">
// // // //                             <UserCircle className="h-5 w-5 text-indigo-500" />
// // // //                           </div>
// // // //                         )}
// // // //                         <div className="min-w-0">
// // // //                           <p className="font-medium truncate">{u.name}</p>
// // // //                           <p className="text-[11px] text-slate-500 truncate">{u.email}</p>
// // // //                         </div>
// // // //                       </div>
// // // //                     </td>
// // // //                     <td className="px-4 py-3 font-mono text-xs">{u.studentId || "—"}</td>
// // // //                     <td className="px-4 py-3">
// // // //                       <span className="text-[11px] font-semibold uppercase tracking-wide text-indigo-600 bg-indigo-500/10 px-2 py-0.5 rounded-full">
// // // //                         {u.role.replace(/_/g, " ")}
// // // //                       </span>
// // // //                     </td>
// // // //                     <td className="px-4 py-3">
// // // //                       <select
// // // //                         className="input py-1.5 text-xs max-w-[180px]"
// // // //                         value={u.role}
// // // //                         onChange={(e) => changeRole(u.id, e.target.value as UserRole)}
// // // //                       >
// // // //                         {ROLES.map((r) => (
// // // //                           <option key={r} value={r}>
// // // //                             {r.replace(/_/g, " ")}
// // // //                           </option>
// // // //                         ))}
// // // //                       </select>
// // // //                     </td>
// // // //                   </tr>
// // // //                 ))
// // // //               )}
// // // //             </tbody>
// // // //           </table>
// // // //         </div>
// // // //       )}
// // // //     </DashboardShell>
// // // //   );
// // // // }

// // // //D:\university-management-system-frontend\src\app\dashboard\admin\users\page.tsx

// // // "use client";

// // // import { useEffect, useMemo, useState } from "react";
// // // import { DashboardShell } from "@/components/layout/DashboardShell";
// // // import { useAuthStore } from "@/store/authStore";
// // // import {
// // //   TrendingUp, Users, GraduationCap, BookOpen, Building2, Library,
// // //   ClipboardList, FileText, Wallet, Bell, Mail, Settings, UserCircle,
// // //   Loader2, Search, Shield,
// // // } from "lucide-react";
// // // import type { UserRole } from "@/types";

// // // const adminNav = [
// // //   { href: "/dashboard/admin", label: "Overview", icon: <TrendingUp size={15} /> },
// // //   { href: "/dashboard/admin/users", label: "All Users", icon: <Users size={15} /> },
// // //   { href: "/dashboard/admin/students", label: "Students", icon: <GraduationCap size={15} /> },
// // //   { href: "/dashboard/admin/instructors", label: "Instructors", icon: <BookOpen size={15} /> },
// // //   { href: "/dashboard/admin/departments", label: "Departments", icon: <Building2 size={15} /> },
// // //   { href: "/dashboard/admin/courses", label: "Courses", icon: <Library size={15} /> },
// // //   { href: "/dashboard/admin/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
// // //   { href: "/dashboard/admin/results", label: "Results", icon: <FileText size={15} /> },
// // //   { href: "/dashboard/admin/payments", label: "Payments", icon: <Wallet size={15} /> },
// // //   { href: "/dashboard/admin/notices", label: "Notices", icon: <Bell size={15} /> },
// // //   { href: "/dashboard/admin/contact", label: "Contact Msgs", icon: <Mail size={15} /> },
// // //   { href: "/dashboard/admin/settings", label: "Settings", icon: <Settings size={15} /> },
// // //   { href: "/dashboard/admin/profile", label: "Profile", icon: <UserCircle size={15} /> },
// // // ];

// // // const ROLES: UserRole[] = [
// // //   "STUDENT",
// // //   "INSTRUCTOR",
// // //   "DEPARTMENT_ADMIN",
// // //   "REGISTRAR",
// // //   "FINANCE",
// // //   "ADMIN",
// // //   "SUPER_ADMIN",
// // // ];

// // // type UserRow = {
// // //   id: string;
// // //   name: string;
// // //   email: string;
// // //   role: UserRole;
// // //   phone?: string | null;
// // //   studentId?: string | null;
// // //   avatar?: string | null;
// // //   createdAt?: string;
// // // };

// // // export default function AdminUsersPage() {
// // //   const { accessToken } = useAuthStore();
// // //   const [rows, setRows] = useState<UserRow[]>([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [q, setQ] = useState("");
// // //   const [roleFilter, setRoleFilter] = useState<string>("all");
// // //   const [msg, setMsg] = useState("");

// // //   async function load() {
// // //     setLoading(true);
// // //     try {
// // //       const res = await fetch("/api/v1/admin/users", {
// // //         headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
// // //       });
// // //       const json = await res.json();
// // //       if (res.ok) setRows(json.data || []);
// // //       else setRows([]);
// // //     } catch {
// // //       setRows([]);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   }

// // //   useEffect(() => {
// // //     load();
// // //     // eslint-disable-next-line react-hooks/exhaustive-deps
// // //   }, [accessToken]);

// // //   const filtered = useMemo(() => {
// // //     const s = q.trim().toLowerCase();
// // //     return rows.filter((u) => {
// // //       if (roleFilter !== "all" && u.role !== roleFilter) return false;
// // //       if (!s) return true;
// // //       return (
// // //         u.name?.toLowerCase().includes(s) ||
// // //         u.email?.toLowerCase().includes(s) ||
// // //         u.studentId?.toLowerCase().includes(s) ||
// // //         u.role?.toLowerCase().includes(s)
// // //       );
// // //     });
// // //   }, [rows, q, roleFilter]);

// // //   async function changeRole(userId: string, role: UserRole) {
// // //     setMsg("");
// // //     try {
// // //       const res = await fetch("/api/v1/admin/users", {
// // //         method: "PATCH",
// // //         headers: {
// // //           "Content-Type": "application/json",
// // //           ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
// // //         },
// // //         body: JSON.stringify({ userId, role }),
// // //       });
// // //       const json = await res.json();
// // //       if (!res.ok) {
// // //         setMsg(json.error || "Failed to update role");
// // //         return;
// // //       }
// // //       setMsg("Role updated");
// // //       setRows((prev) => prev.map((u) => (u.id === userId ? { ...u, role } : u)));
// // //     } catch {
// // //       setMsg("Network error");
// // //     }
// // //   }

// // //   return (
// // //     <DashboardShell title="All Users" nav={adminNav} allowedRoles={["ADMIN", "SUPER_ADMIN"]}>
// // //       <div className="flex flex-col sm:flex-row gap-3 mb-4">
// // //         <div className="relative flex-1 max-w-md">
// // //           <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
// // //           <input
// // //             className="input pl-10"
// // //             placeholder="Search name, email, student ID…"
// // //             value={q}
// // //             onChange={(e) => setQ(e.target.value)}
// // //           />
// // //         </div>
// // //         <select
// // //           className="input w-full sm:w-48"
// // //           value={roleFilter}
// // //           onChange={(e) => setRoleFilter(e.target.value)}
// // //         >
// // //           <option value="all">All roles</option>
// // //           {ROLES.map((r) => (
// // //             <option key={r} value={r}>
// // //               {r.replace(/_/g, " ")}
// // //             </option>
// // //           ))}
// // //         </select>
// // //       </div>

// // //       {msg && (
// // //         <p className="mb-3 text-sm text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
// // //           <Shield size={14} /> {msg}
// // //         </p>
// // //       )}

// // //       {loading ? (
// // //         <div className="py-16 flex justify-center">
// // //           <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
// // //         </div>
// // //       ) : (
// // //         <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto">
// // //           <table className="w-full text-sm min-w-[900px]">
// // //             <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
// // //               <tr>
// // //                 <th className="px-4 py-3">User</th>
// // //                 <th className="px-4 py-3">Student ID</th>
// // //                 <th className="px-4 py-3">Current role</th>
// // //                 <th className="px-4 py-3">Change role</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody className="divide-y divide-slate-100 dark:divide-white/5">
// // //               {filtered.length === 0 ? (
// // //                 <tr>
// // //                   <td colSpan={4} className="px-4 py-12 text-center text-slate-500">
// // //                     No users found. Create `/api/v1/admin/users` or seed the database.
// // //                   </td>
// // //                 </tr>
// // //               ) : (
// // //                 filtered.map((u) => (
// // //                   <tr key={u.id} className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02]">
// // //                     <td className="px-4 py-3">
// // //                       <div className="flex items-center gap-3">
// // //                         {u.avatar ? (
// // //                           // eslint-disable-next-line @next/next/no-img-element
// // //                           <img src={u.avatar} alt="" className="h-9 w-9 rounded-xl object-cover" />
// // //                         ) : (
// // //                           <div className="h-9 w-9 rounded-xl bg-indigo-500/15 flex items-center justify-center">
// // //                             <UserCircle className="h-5 w-5 text-indigo-500" />
// // //                           </div>
// // //                         )}
// // //                         <div className="min-w-0">
// // //                           <p className="font-medium truncate">{u.name}</p>
// // //                           <p className="text-[11px] text-slate-500 truncate">{u.email}</p>
// // //                         </div>
// // //                       </div>
// // //                     </td>
// // //                     <td className="px-4 py-3 font-mono text-xs">{u.studentId || "—"}</td>
// // //                     <td className="px-4 py-3">
// // //                       <span className="text-[11px] font-semibold uppercase tracking-wide text-indigo-600 bg-indigo-500/10 px-2 py-0.5 rounded-full">
// // //                         {u.role.replace(/_/g, " ")}
// // //                       </span>
// // //                     </td>
// // //                     <td className="px-4 py-3">
// // //                       <select
// // //                         className="input py-1.5 text-xs max-w-[180px]"
// // //                         value={u.role}
// // //                         onChange={(e) => changeRole(u.id, e.target.value as UserRole)}
// // //                       >
// // //                         {ROLES.map((r) => (
// // //                           <option key={r} value={r}>
// // //                             {r.replace(/_/g, " ")}
// // //                           </option>
// // //                         ))}
// // //                       </select>
// // //                     </td>
// // //                   </tr>
// // //                 ))
// // //               )}
// // //             </tbody>
// // //           </table>
// // //         </div>
// // //       )}
// // //     </DashboardShell>
// // //   );
// // // }

// // //D:\university-management-system-frontend\src\app\dashboard\admin\users\page.tsx

// // "use client";

// // import { useEffect, useMemo, useState } from "react";
// // import { DashboardShell } from "@/components/layout/DashboardShell";
// // import { useAuthStore } from "@/store/authStore";
// // import {
// //   TrendingUp,
// //   Users,
// //   GraduationCap,
// //   BookOpen,
// //   Building2,
// //   Library,
// //   ClipboardList,
// //   FileText,
// //   Wallet,
// //   Bell,
// //   Mail,
// //   Settings,
// //   UserCircle,
// //   Loader2,
// //   Search,
// //   Shield,
// //   Trash2,
// // } from "lucide-react";
// // import type { UserRole } from "@/types";

// // const adminNav = [
// //   { href: "/dashboard/admin", label: "Overview", icon: <TrendingUp size={15} /> },
// //   { href: "/dashboard/admin/users", label: "All Users", icon: <Users size={15} /> },
// //   { href: "/dashboard/admin/students", label: "Students", icon: <GraduationCap size={15} /> },
// //   { href: "/dashboard/admin/instructors", label: "Instructors", icon: <BookOpen size={15} /> },
// //   { href: "/dashboard/admin/departments", label: "Departments", icon: <Building2 size={15} /> },
// //   { href: "/dashboard/admin/courses", label: "Courses", icon: <Library size={15} /> },
// //   { href: "/dashboard/admin/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
// //   { href: "/dashboard/admin/results", label: "Results", icon: <FileText size={15} /> },
// //   { href: "/dashboard/admin/payments", label: "Payments", icon: <Wallet size={15} /> },
// //   { href: "/dashboard/admin/notices", label: "Notices", icon: <Bell size={15} /> },
// //   { href: "/dashboard/admin/contact", label: "Contact Msgs", icon: <Mail size={15} /> },
// //   { href: "/dashboard/admin/settings", label: "Settings", icon: <Settings size={15} /> },
// //   { href: "/dashboard/admin/profile", label: "Profile", icon: <UserCircle size={15} /> },
// // ];

// // const ROLES: UserRole[] = [
// //   "STUDENT",
// //   "INSTRUCTOR",
// //   "DEPARTMENT_ADMIN",
// //   "REGISTRAR",
// //   "FINANCE",
// //   "ADMIN",
// //   "SUPER_ADMIN",
// // ];

// // type UserRow = {
// //   id: string;
// //   name: string;
// //   email: string;
// //   role: UserRole;
// //   phone?: string | null;
// //   studentId?: string | null;
// //   avatar?: string | null;
// //   createdAt?: string;
// // };

// // export default function AdminUsersPage() {
// //   const { accessToken, user: me } = useAuthStore();
// //   const [rows, setRows] = useState<UserRow[]>([]);
// //   const [loading, setLoading] = useState(true);
// //   const [q, setQ] = useState("");
// //   const [roleFilter, setRoleFilter] = useState("all");
// //   const [msg, setMsg] = useState("");
// //   const [busyId, setBusyId] = useState<string | null>(null);

// //   async function load() {
// //     setLoading(true);
// //     try {
// //       const res = await fetch("/api/v1/admin/users", {
// //         headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
// //         cache: "no-store",
// //       });
// //       const json = await res.json();
// //       if (res.ok) setRows(json.data || []);
// //       else {
// //         setRows([]);
// //         setMsg(json.error || "Failed to load users");
// //       }
// //     } catch {
// //       setRows([]);
// //       setMsg("Network error");
// //     } finally {
// //       setLoading(false);
// //     }
// //   }

// //   useEffect(() => {
// //     load();
// //     // eslint-disable-next-line react-hooks/exhaustive-deps
// //   }, [accessToken]);

// //   const filtered = useMemo(() => {
// //     const s = q.trim().toLowerCase();
// //     return rows.filter((u) => {
// //       if (roleFilter !== "all" && u.role !== roleFilter) return false;
// //       if (!s) return true;
// //       return (
// //         u.name?.toLowerCase().includes(s) ||
// //         u.email?.toLowerCase().includes(s) ||
// //         u.studentId?.toLowerCase().includes(s) ||
// //         u.role?.toLowerCase().includes(s)
// //       );
// //     });
// //   }, [rows, q, roleFilter]);

// //   async function changeRole(userId: string, role: UserRole) {
// //     setMsg("");
// //     setBusyId(userId);
// //     try {
// //       const res = await fetch("/api/v1/admin/users", {
// //         method: "PATCH",
// //         headers: {
// //           "Content-Type": "application/json",
// //           ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
// //         },
// //         body: JSON.stringify({ userId, role }),
// //       });
// //       const json = await res.json();
// //       if (!res.ok) {
// //         setMsg(json.error || "Failed to update role");
// //         return;
// //       }
// //       setMsg(`Role updated → ${role.replace(/_/g, " ")}`);
// //       setRows((prev) => prev.map((u) => (u.id === userId ? { ...u, role } : u)));
// //     } catch {
// //       setMsg("Network error");
// //     } finally {
// //       setBusyId(null);
// //     }
// //   }

// //   async function deleteUser(u: UserRow) {
// //     if (me?.id && u.id === me.id) {
// //       setMsg("You cannot delete your own account");
// //       return;
// //     }
// //     const ok = window.confirm(
// //       `Delete user "${u.name}" (${u.email})?\nThis cannot be undone.`
// //     );
// //     if (!ok) return;

// //     setMsg("");
// //     setBusyId(u.id);
// //     try {
// //       const res = await fetch("/api/v1/admin/users", {
// //         method: "DELETE",
// //         headers: {
// //           "Content-Type": "application/json",
// //           ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
// //         },
// //         body: JSON.stringify({ userId: u.id }),
// //       });
// //       const json = await res.json();
// //       if (!res.ok) {
// //         setMsg(json.error || "Failed to delete user");
// //         return;
// //       }
// //       setMsg(`Deleted ${u.email}`);
// //       setRows((prev) => prev.filter((x) => x.id !== u.id));
// //     } catch {
// //       setMsg("Network error");
// //     } finally {
// //       setBusyId(null);
// //     }
// //   }

// //   return (
// //     <DashboardShell
// //       title="All Users"
// //       nav={adminNav}
// //       allowedRoles={["ADMIN", "SUPER_ADMIN"]}
// //     >
// //       <div className="flex flex-col sm:flex-row gap-3 mb-4">
// //         <div className="relative flex-1 max-w-md">
// //           <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
// //           <input
// //             className="input pl-10"
// //             placeholder="Search name, email, student ID…"
// //             value={q}
// //             onChange={(e) => setQ(e.target.value)}
// //           />
// //         </div>
// //         <select
// //           className="input w-full sm:w-48"
// //           value={roleFilter}
// //           onChange={(e) => setRoleFilter(e.target.value)}
// //         >
// //           <option value="all">All roles</option>
// //           {ROLES.map((r) => (
// //             <option key={r} value={r}>
// //               {r.replace(/_/g, " ")}
// //             </option>
// //           ))}
// //         </select>
// //       </div>

// //       {msg && (
// //         <p className="mb-3 text-sm text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
// //           <Shield size={14} /> {msg}
// //         </p>
// //       )}

// //       {loading ? (
// //         <div className="py-16 flex justify-center">
// //           <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
// //         </div>
// //       ) : (
// //         <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto">
// //           <table className="w-full text-sm min-w-[960px]">
// //             <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
// //               <tr>
// //                 <th className="px-4 py-3">User</th>
// //                 <th className="px-4 py-3">Phone</th>
// //                 <th className="px-4 py-3">Student ID</th>
// //                 <th className="px-4 py-3">Role</th>
// //                 <th className="px-4 py-3">Change role</th>
// //                 <th className="px-4 py-3">Actions</th>
// //               </tr>
// //             </thead>
// //             <tbody className="divide-y divide-slate-100 dark:divide-white/5">
// //               {filtered.length === 0 ? (
// //                 <tr>
// //                   <td colSpan={6} className="px-4 py-12 text-center text-slate-500">
// //                     No users found.
// //                   </td>
// //                 </tr>
// //               ) : (
// //                 filtered.map((u) => (
// //                   <tr
// //                     key={u.id}
// //                     className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02]"
// //                   >
// //                     <td className="px-4 py-3">
// //                       <div className="flex items-center gap-3">
// //                         {u.avatar ? (
// //                           // eslint-disable-next-line @next/next/no-img-element
// //                           <img
// //                             src={u.avatar}
// //                             alt=""
// //                             className="h-9 w-9 rounded-xl object-cover border border-slate-200 dark:border-white/10"
// //                           />
// //                         ) : (
// //                           <div className="h-9 w-9 rounded-xl bg-indigo-500/15 flex items-center justify-center">
// //                             <UserCircle className="h-5 w-5 text-indigo-500" />
// //                           </div>
// //                         )}
// //                         <div className="min-w-0">
// //                           <p className="font-medium truncate max-w-[180px]">
// //                             {u.name}
// //                           </p>
// //                           <p className="text-[11px] text-slate-500 truncate max-w-[180px]">
// //                             {u.email}
// //                           </p>
// //                         </div>
// //                       </div>
// //                     </td>
// //                     <td className="px-4 py-3 text-xs text-slate-500">
// //                       {u.phone || "—"}
// //                     </td>
// //                     <td className="px-4 py-3 font-mono text-xs">
// //                       {u.studentId || "—"}
// //                     </td>
// //                     <td className="px-4 py-3">
// //                       <span className="text-[11px] font-semibold uppercase tracking-wide text-indigo-600 bg-indigo-500/10 px-2 py-0.5 rounded-full whitespace-nowrap">
// //                         {u.role.replace(/_/g, " ")}
// //                       </span>
// //                     </td>
// //                     <td className="px-4 py-3">
// //                       <select
// //                         className="input py-1.5 text-xs max-w-[170px]"
// //                         value={u.role}
// //                         disabled={busyId === u.id}
// //                         onChange={(e) =>
// //                           changeRole(u.id, e.target.value as UserRole)
// //                         }
// //                       >
// //                         {ROLES.map((r) => (
// //                           <option key={r} value={r}>
// //                             {r.replace(/_/g, " ")}
// //                           </option>
// //                         ))}
// //                       </select>
// //                     </td>
// //                     <td className="px-4 py-3">
// //                       <button
// //                         type="button"
// //                         disabled={busyId === u.id || u.id === me?.id}
// //                         onClick={() => deleteUser(u)}
// //                         className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10 px-2.5 py-1.5 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-500/20 disabled:opacity-40 disabled:cursor-not-allowed"
// //                         title={
// //                           u.id === me?.id
// //                             ? "Cannot delete yourself"
// //                             : "Delete user"
// //                         }
// //                       >
// //                         {busyId === u.id ? (
// //                           <Loader2 size={14} className="animate-spin" />
// //                         ) : (
// //                           <Trash2 size={14} />
// //                         )}
// //                         Delete
// //                       </button>
// //                     </td>
// //                   </tr>
// //                 ))
// //               )}
// //             </tbody>
// //           </table>
// //         </div>
// //       )}
// //     </DashboardShell>
// //   );
// // }

// //D:\university-management-system-frontend\src\app\dashboard\admin\users\page.tsx

// "use client";

// import { useEffect, useMemo, useState } from "react";
// import { DashboardShell } from "@/components/layout/DashboardShell";
// import { useAuthStore } from "@/store/authStore";
// import {
//   TrendingUp,
//   Users,
//   GraduationCap,
//   BookOpen,
//   Building2,
//   Library,
//   ClipboardList,
//   FileText,
//   Wallet,
//   Bell,
//   Mail,
//   Settings,
//   UserCircle,
//   Loader2,
//   Search,
//   Shield,
//   Trash2,
// } from "lucide-react";
// import type { UserRole } from "@/types";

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

// const ROLES: UserRole[] = [
//   "STUDENT",
//   "INSTRUCTOR",
//   "DEPARTMENT_ADMIN",
//   "REGISTRAR",
//   "FINANCE",
//   "ADMIN",
//   "SUPER_ADMIN",
// ];

// type UserRow = {
//   id: string;
//   name: string;
//   email: string;
//   role: UserRole;
//   phone?: string | null;
//   studentId?: string | null;
//   avatar?: string | null;
//   createdAt?: string;
// };

// export default function AdminUsersPage() {
//   const { accessToken, user: me } = useAuthStore();
//   const [rows, setRows] = useState<UserRow[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [q, setQ] = useState("");
//   const [roleFilter, setRoleFilter] = useState("all");
//   const [msg, setMsg] = useState("");
//   const [busyId, setBusyId] = useState<string | null>(null);

//   async function load() {
//     setLoading(true);
//     try {
//       const res = await fetch("/api/v1/admin/users", {
//         headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
//         cache: "no-store",
//       });
//       const json = await res.json();
//       if (res.ok) setRows(json.data || []);
//       else {
//         setRows([]);
//         setMsg(json.error || "Failed to load users");
//       }
//     } catch {
//       setRows([]);
//       setMsg("Network error");
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     load();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [accessToken]);

//   const filtered = useMemo(() => {
//     const s = q.trim().toLowerCase();
//     return rows.filter((u) => {
//       if (roleFilter !== "all" && u.role !== roleFilter) return false;
//       if (!s) return true;
//       return (
//         u.name?.toLowerCase().includes(s) ||
//         u.email?.toLowerCase().includes(s) ||
//         u.studentId?.toLowerCase().includes(s) ||
//         u.role?.toLowerCase().includes(s)
//       );
//     });
//   }, [rows, q, roleFilter]);

//   async function changeRole(userId: string, role: UserRole) {
//     setMsg("");
//     setBusyId(userId);
//     try {
//       const res = await fetch("/api/v1/admin/users", {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//           ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
//         },
//         body: JSON.stringify({ userId, role }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         setMsg(json.error || "Failed to update role");
//         return;
//       }
//       setMsg(`Role updated → ${role.replace(/_/g, " ")}`);
//       setRows((prev) =>
//         prev.map((u) => (u.id === userId ? { ...u, role } : u))
//       );
//     } catch {
//       setMsg("Network error");
//     } finally {
//       setBusyId(null);
//     }
//   }

//   async function deleteUser(u: UserRow) {
//     if (me?.id && u.id === me.id) {
//       setMsg("You cannot delete your own account");
//       return;
//     }
//     const ok = window.confirm(
//       `Delete user "${u.name}" (${u.email})?\nThis cannot be undone.`
//     );
//     if (!ok) return;

//     setMsg("");
//     setBusyId(u.id);
//     try {
//       const res = await fetch("/api/v1/admin/users", {
//         method: "DELETE",
//         headers: {
//           "Content-Type": "application/json",
//           ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
//         },
//         body: JSON.stringify({ userId: u.id }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         setMsg(json.error || "Failed to delete user");
//         return;
//       }
//       setMsg(`Deleted ${u.email}`);
//       setRows((prev) => prev.filter((x) => x.id !== u.id));
//     } catch {
//       setMsg("Network error");
//     } finally {
//       setBusyId(null);
//     }
//   }

//   return (
//     <DashboardShell
//       title="All Users"
//       nav={adminNav}
//       allowedRoles={["ADMIN", "SUPER_ADMIN"]}
//     >
//       <div className="flex flex-col sm:flex-row gap-3 mb-4">
//         <div className="relative flex-1 max-w-md">
//           <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
//           <input
//             className="input pl-10"
//             placeholder="Search name, email, student ID…"
//             value={q}
//             onChange={(e) => setQ(e.target.value)}
//           />
//         </div>
//         <select
//           className="input w-full sm:w-48"
//           value={roleFilter}
//           onChange={(e) => setRoleFilter(e.target.value)}
//         >
//           <option value="all">All roles</option>
//           {ROLES.map((r) => (
//             <option key={r} value={r}>
//               {r.replace(/_/g, " ")}
//             </option>
//           ))}
//         </select>
//       </div>

//       {msg && (
//         <p className="mb-3 text-sm text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
//           <Shield size={14} /> {msg}
//         </p>
//       )}

//       {loading ? (
//         <div className="py-16 flex justify-center">
//           <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
//         </div>
//       ) : (
//         <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto">
//           <table className="w-full text-sm min-w-[960px]">
//             <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
//               <tr>
//                 <th className="px-4 py-3">User</th>
//                 <th className="px-4 py-3">Phone</th>
//                 <th className="px-4 py-3">Student ID</th>
//                 <th className="px-4 py-3">Role</th>
//                 <th className="px-4 py-3">Change role</th>
//                 <th className="px-4 py-3">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-100 dark:divide-white/5">
//               {filtered.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="px-4 py-12 text-center text-slate-500"
//                   >
//                     No users found.
//                   </td>
//                 </tr>
//               ) : (
//                 filtered.map((u) => (
//                   <tr
//                     key={u.id}
//                     className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02]"
//                   >
//                     <td className="px-4 py-3">
//                       <div className="flex items-center gap-3">
//                         {u.avatar ? (
//                           // eslint-disable-next-line @next/next/no-img-element
//                           <img
//                             src={u.avatar}
//                             alt=""
//                             className="h-9 w-9 rounded-xl object-cover border border-slate-200 dark:border-white/10"
//                           />
//                         ) : (
//                           <div className="h-9 w-9 rounded-xl bg-indigo-500/15 flex items-center justify-center">
//                             <UserCircle className="h-5 w-5 text-indigo-500" />
//                           </div>
//                         )}
//                         <div className="min-w-0">
//                           <p className="font-medium truncate max-w-[180px]">
//                             {u.name}
//                           </p>
//                           <p className="text-[11px] text-slate-500 truncate max-w-[180px]">
//                             {u.email}
//                           </p>
//                         </div>
//                       </div>
//                     </td>
//                     <td className="px-4 py-3 text-xs text-slate-500">
//                       {u.phone || "—"}
//                     </td>
//                     <td className="px-4 py-3 font-mono text-xs">
//                       {u.studentId || "—"}
//                     </td>
//                     <td className="px-4 py-3">
//                       <span className="text-[11px] font-semibold uppercase tracking-wide text-indigo-600 bg-indigo-500/10 px-2 py-0.5 rounded-full whitespace-nowrap">
//                         {u.role.replace(/_/g, " ")}
//                       </span>
//                     </td>
//                     <td className="px-4 py-3">
//                       <select
//                         className="input py-1.5 text-xs max-w-[170px]"
//                         value={u.role}
//                         disabled={busyId === u.id}
//                         onChange={(e) =>
//                           changeRole(u.id, e.target.value as UserRole)
//                         }
//                       >
//                         {ROLES.map((r) => (
//                           <option key={r} value={r}>
//                             {r.replace(/_/g, " ")}
//                           </option>
//                         ))}
//                       </select>
//                     </td>
//                     <td className="px-4 py-3">
//                       <button
//                         type="button"
//                         disabled={busyId === u.id || u.id === me?.id}
//                         onClick={() => deleteUser(u)}
//                         className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10 px-2.5 py-1.5 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-500/20 disabled:opacity-40 disabled:cursor-not-allowed"
//                         title={
//                           u.id === me?.id
//                             ? "Cannot delete yourself"
//                             : "Delete user"
//                         }
//                       >
//                         {busyId === u.id ? (
//                           <Loader2 size={14} className="animate-spin" />
//                         ) : (
//                           <Trash2 size={14} />
//                         )}
//                         Delete
//                       </button>
//                     </td>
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

//D:\university-management-system-frontend\src\app\dashboard\admin\users\page.tsx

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
  Trash2,
  X,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import type { UserRole } from "@/types";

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

const ROLES: UserRole[] = [
  "STUDENT",
  "INSTRUCTOR",
  "DEPARTMENT_ADMIN",
  "REGISTRAR",
  "FINANCE",
  "ADMIN",
  "SUPER_ADMIN",
];

type UserRow = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string | null;
  studentId?: string | null;
  avatar?: string | null;
  createdAt?: string;
};

type Toast = {
  type: "success" | "error";
  text: string;
};

export default function AdminUsersPage() {
  const { accessToken, user: me } = useAuthStore();
  const [rows, setRows] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<UserRow | null>(null);

  function showToast(type: Toast["type"], text: string) {
    setToast({ type, text });
    window.setTimeout(() => setToast(null), 3200);
  }

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/admin/users", {
        headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
        cache: "no-store",
      });
      const json = await res.json();
      if (res.ok) setRows(json.data || []);
      else {
        setRows([]);
        showToast("error", json.error || "Failed to load users");
      }
    } catch {
      setRows([]);
      showToast("error", "Network error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accessToken]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.filter((u) => {
      if (roleFilter !== "all" && u.role !== roleFilter) return false;
      if (!s) return true;
      return (
        u.name?.toLowerCase().includes(s) ||
        u.email?.toLowerCase().includes(s) ||
        u.studentId?.toLowerCase().includes(s) ||
        u.role?.toLowerCase().includes(s)
      );
    });
  }, [rows, q, roleFilter]);

  async function changeRole(userId: string, role: UserRole) {
    setBusyId(userId);
    try {
      const res = await fetch("/api/v1/admin/users", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
        body: JSON.stringify({ userId, role }),
      });
      const json = await res.json();
      if (!res.ok) {
        showToast("error", json.error || "Failed to update role");
        return;
      }
      setRows((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, role } : u))
      );
      showToast("success", `Role updated → ${role.replace(/_/g, " ")}`);
    } catch {
      showToast("error", "Network error");
    } finally {
      setBusyId(null);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    const u = deleteTarget;

    if (me?.id && u.id === me.id) {
      setDeleteTarget(null);
      showToast("error", "You cannot delete your own account");
      return;
    }

    setBusyId(u.id);
    try {
      const res = await fetch("/api/v1/admin/users", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
        body: JSON.stringify({ userId: u.id }),
      });
      const json = await res.json();
      if (!res.ok) {
        showToast("error", json.error || "Failed to delete user");
        return;
      }
      setRows((prev) => prev.filter((x) => x.id !== u.id));
      showToast("success", `Deleted ${u.email}`);
      setDeleteTarget(null);
    } catch {
      showToast("error", "Network error");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <DashboardShell
      title="All Users"
      nav={adminNav}
      allowedRoles={["ADMIN", "SUPER_ADMIN"]}
    >
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-[120] animate-in fade-in slide-in-from-bottom-2">
          <div
            className={`flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-xl backdrop-blur-md min-w-[260px] max-w-sm ${
              toast.type === "success"
                ? "border-emerald-500/30 bg-emerald-50/95 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-200"
                : "border-red-500/30 bg-red-50/95 dark:bg-red-500/15 text-red-800 dark:text-red-200"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
            ) : (
              <AlertTriangle className="h-5 w-5 shrink-0 text-red-500" />
            )}
            <p className="text-sm font-medium flex-1">{toast.text}</p>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="rounded-lg p-1 opacity-60 hover:opacity-100"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Delete confirm modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setDeleteTarget(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0f1525] p-6 shadow-2xl"
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/10">
              <Trash2 className="h-7 w-7 text-red-500" />
            </div>
            <h3 className="text-center text-lg font-semibold">Delete user?</h3>
            <p className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400">
              This will permanently remove{" "}
              <span className="font-medium text-slate-800 dark:text-slate-200">
                {deleteTarget.name}
              </span>{" "}
              ({deleteTarget.email}) and related records. This cannot be undone.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                disabled={busyId === deleteTarget.id}
                className="flex-1 rounded-xl border border-slate-200 dark:border-white/10 py-2.5 text-sm font-medium hover:bg-slate-50 dark:hover:bg-white/5 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={busyId === deleteTarget.id}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 text-white py-2.5 text-sm font-semibold disabled:opacity-50"
              >
                {busyId === deleteTarget.id ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Trash2 size={16} />
                )}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            className="input pl-10"
            placeholder="Search name, email, student ID…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <select
          className="input w-full sm:w-48"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="all">All roles</option>
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {r.replace(/_/g, " ")}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="py-16 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto">
          <table className="w-full text-sm min-w-[960px]">
            <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Student ID</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Change role</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-12 text-center text-slate-500"
                  >
                    No users found.
                  </td>
                </tr>
              ) : (
                filtered.map((u) => (
                  <tr
                    key={u.id}
                    className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02]"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {u.avatar ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={u.avatar}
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
                            {u.name}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate max-w-[180px]">
                            {u.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {u.phone || "—"}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs">
                      {u.studentId || "—"}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-indigo-600 bg-indigo-500/10 px-2 py-0.5 rounded-full whitespace-nowrap">
                        {u.role.replace(/_/g, " ")}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        className="input py-1.5 text-xs max-w-[170px]"
                        value={u.role}
                        disabled={busyId === u.id}
                        onChange={(e) =>
                          changeRole(u.id, e.target.value as UserRole)
                        }
                      >
                        {ROLES.map((r) => (
                          <option key={r} value={r}>
                            {r.replace(/_/g, " ")}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        disabled={busyId === u.id || u.id === me?.id}
                        onClick={() => setDeleteTarget(u)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10 px-2.5 py-1.5 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-500/20 disabled:opacity-40 disabled:cursor-not-allowed"
                        title={
                          u.id === me?.id
                            ? "Cannot delete yourself"
                            : "Delete user"
                        }
                      >
                        {busyId === u.id ? (
                          <Loader2 size={14} className="animate-spin" />
                        ) : (
                          <Trash2 size={14} />
                        )}
                        Delete
                      </button>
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

