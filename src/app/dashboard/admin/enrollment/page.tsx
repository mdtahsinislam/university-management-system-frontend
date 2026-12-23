// //D:\university-management-system-frontend\src\app\dashboard\admin\enrollment\page.tsx


// "use client";

// import { useEffect, useMemo, useState } from "react";
// import {
//   Search,
//   RefreshCw,
//   Users,
//   BookOpen,
//   GraduationCap,
//   ClipboardList,
//   CalendarDays,
//   Mail,
//   Hash,
//   Filter,
//   AlertCircle,
//   CheckCircle2,
//   Clock,
//   XCircle,
// } from "lucide-react";

// import { useAuthStore } from "@/store/authStore";

// interface Enrollment {
//   id: string;
//   userId: string;
//   email: string;
//   studentId: string;
//   courseCode: string;
//   courseTitle: string | null;
//   date: string;
//   status: string;
//   createdAt: string;
//   user?: {
//     id: string;
//     name: string;
//     email: string;
//     role: string;
//   };
// }

// interface ApiResponse {
//   success: boolean;
//   message: string;
//   data: Enrollment[];
// }

// export default function AdminEnrollmentPage() {
//   const { accessToken, isHydrated } = useAuthStore();

//   const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
//   const [search, setSearch] = useState("");
//   const [courseFilter, setCourseFilter] = useState("ALL");
//   const [statusFilter, setStatusFilter] = useState("ALL");

//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [error, setError] = useState("");

//   const API_URL =
//     process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/v1";

//   const fetchEnrollments = async (refresh = false) => {
//     if (!accessToken) {
//       setError("Please login to access enrollment information.");
//       setLoading(false);
//       return;
//     }

//     if (refresh) {
//       setRefreshing(true);
//     } else {
//       setLoading(true);
//     }

//     setError("");

//     try {
//       const response = await fetch(`${API_URL}/enrollments`, {
//         method: "GET",
//         headers: {
//           Authorization: `Bearer ${accessToken}`,
//           "Content-Type": "application/json",
//         },
//         cache: "no-store",
//       });

//       const result: ApiResponse = await response.json();

//       if (!response.ok || !result.success) {
//         throw new Error(result.message || "Failed to load enrollments");
//       }

//       setEnrollments(Array.isArray(result.data) ? result.data : []);
//     } catch (err) {
//       console.error("Enrollment fetch error:", err);
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Unable to load enrollment information."
//       );
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   useEffect(() => {
//     if (!isHydrated) return;

//     fetchEnrollments();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [isHydrated, accessToken]);

//   // Unique courses
//   const courses = useMemo(() => {
//     return Array.from(
//       new Map(
//         enrollments.map((item) => [
//           item.courseCode,
//           {
//             code: item.courseCode,
//             title: item.courseTitle,
//           },
//         ])
//       ).values()
//     ).sort((a, b) => a.code.localeCompare(b.code));
//   }, [enrollments]);

//   // Statistics
//   const stats = useMemo(() => {
//     const uniqueStudents = new Set(
//       enrollments.map((item) => item.studentId)
//     ).size;

//     const uniqueCourses = new Set(
//       enrollments.map((item) => item.courseCode)
//     ).size;

//     const active = enrollments.filter(
//       (item) => item.status.toUpperCase() === "ENROLLED"
//     ).length;

//     return {
//       total: enrollments.length,
//       students: uniqueStudents,
//       courses: uniqueCourses,
//       active,
//     };
//   }, [enrollments]);

//   // Search and filtering
//   const filteredEnrollments = useMemo(() => {
//     return enrollments.filter((item) => {
//       const studentName = item.user?.name || "";

//       const searchText = [
//         studentName,
//         item.studentId,
//         item.email,
//         item.courseCode,
//         item.courseTitle || "",
//       ]
//         .join(" ")
//         .toLowerCase();

//       const matchesSearch = searchText.includes(search.toLowerCase());

//       const matchesCourse =
//         courseFilter === "ALL" || item.courseCode === courseFilter;

//       const matchesStatus =
//         statusFilter === "ALL" ||
//         item.status.toUpperCase() === statusFilter;

//       return matchesSearch && matchesCourse && matchesStatus;
//     });
//   }, [enrollments, search, courseFilter, statusFilter]);

//   const formatDate = (date: string) => {
//     if (!date) return "N/A";

//     const parsed = new Date(date);

//     if (Number.isNaN(parsed.getTime())) return "N/A";

//     return parsed.toLocaleDateString("en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   const getStatusStyle = (status: string) => {
//     switch (status.toUpperCase()) {
//       case "ENROLLED":
//         return {
//           style: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
//           icon: CheckCircle2,
//         };

//       case "PENDING":
//         return {
//           style: "bg-amber-500/10 text-amber-400 border-amber-500/20",
//           icon: Clock,
//         };

//       case "CANCELLED":
//         return {
//           style: "bg-red-500/10 text-red-400 border-red-500/20",
//           icon: XCircle,
//         };

//       default:
//         return {
//           style: "bg-slate-500/10 text-slate-400 border-slate-500/20",
//           icon: AlertCircle,
//         };
//     }
//   };

//   if (!isHydrated || loading) {
//     return (
//       <div className="min-h-screen bg-slate-950 flex items-center justify-center">
//         <div className="text-center">
//           <RefreshCw className="w-9 h-9 text-blue-500 animate-spin mx-auto mb-4" />
//           <p className="text-slate-400">Loading enrollment information...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-slate-950 text-white p-4 sm:p-6 lg:p-8">
//       <div className="max-w-[1600px] mx-auto space-y-7">

//         {/* Header */}
//         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//           <div>
//             <div className="flex items-center gap-2 text-blue-400 text-sm mb-2">
//               <GraduationCap size={18} />
//               <span>Administration / Enrollment Management</span>
//             </div>

//             <h1 className="text-2xl sm:text-3xl font-bold text-white">
//               Enrollment Management
//             </h1>

//             <p className="text-slate-400 mt-2">
//               View and manage all student course enrollment information.
//             </p>
//           </div>

//           <button
//             onClick={() => fetchEnrollments(true)}
//             disabled={refreshing}
//             className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 transition font-medium"
//           >
//             <RefreshCw
//               size={17}
//               className={refreshing ? "animate-spin" : ""}
//             />
//             {refreshing ? "Refreshing..." : "Refresh Data"}
//           </button>
//         </div>

//         {/* Error */}
//         {error && (
//           <div className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-300">
//             <AlertCircle size={20} className="shrink-0 mt-0.5" />
//             <div>
//               <p className="font-semibold">Unable to load enrollments</p>
//               <p className="text-sm mt-1">{error}</p>
//               <button
//                 onClick={() => fetchEnrollments()}
//                 className="text-sm underline mt-2"
//               >
//                 Try again
//               </button>
//             </div>
//           </div>
//         )}

//         {/* Statistics */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

//           <StatCard
//             title="Total Enrollments"
//             value={stats.total}
//             icon={ClipboardList}
//             color="blue"
//             description="All course registrations"
//           />

//           <StatCard
//             title="Total Students"
//             value={stats.students}
//             icon={Users}
//             color="purple"
//             description="Unique enrolled students"
//           />

//           <StatCard
//             title="Total Courses"
//             value={stats.courses}
//             icon={BookOpen}
//             color="cyan"
//             description="Courses with enrollments"
//           />

//           <StatCard
//             title="Active Enrollments"
//             value={stats.active}
//             icon={GraduationCap}
//             color="emerald"
//             description="Currently enrolled"
//           />

//         </div>

//         {/* Table Container */}
//         <div className="rounded-2xl border border-slate-800 bg-slate-900 shadow-xl overflow-hidden">

//           {/* Table Header */}
//           <div className="p-5 sm:p-6 border-b border-slate-800">
//             <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

//               <div>
//                 <h2 className="text-lg font-bold">
//                   All Student Enrollments
//                 </h2>

//                 <p className="text-sm text-slate-400 mt-1">
//                   {filteredEnrollments.length} of {enrollments.length} records
//                 </p>
//               </div>

//               {/* Search */}
//               <div className="relative w-full lg:max-w-sm">
//                 <Search
//                   size={19}
//                   className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
//                 />

//                 <input
//                   type="text"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder="Search student, ID, email, course..."
//                   className="w-full bg-slate-950 border border-slate-700 rounded-xl py-3 pl-11 pr-4 text-sm text-white outline-none focus:border-blue-500 transition"
//                 />
//               </div>
//             </div>

//             {/* Filters */}
//             <div className="flex flex-col sm:flex-row gap-3 mt-5">

//               <div className="flex items-center gap-2 text-slate-400 text-sm">
//                 <Filter size={17} />
//                 Filters:
//               </div>

//               <select
//                 value={courseFilter}
//                 onChange={(e) => setCourseFilter(e.target.value)}
//                 className="bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-slate-200 outline-none focus:border-blue-500"
//               >
//                 <option value="ALL">All Courses</option>
//                 {courses.map((course) => (
//                   <option key={course.code} value={course.code}>
//                     {course.code} - {course.title || "Course"}
//                   </option>
//                 ))}
//               </select>

//               <select
//                 value={statusFilter}
//                 onChange={(e) => setStatusFilter(e.target.value)}
//                 className="bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-slate-200 outline-none focus:border-blue-500"
//               >
//                 <option value="ALL">All Statuses</option>
//                 <option value="ENROLLED">Enrolled</option>
//                 <option value="PENDING">Pending</option>
//                 <option value="CANCELLED">Cancelled</option>
//               </select>

//               <button
//                 onClick={() => {
//                   setSearch("");
//                   setCourseFilter("ALL");
//                   setStatusFilter("ALL");
//                 }}
//                 className="text-sm text-blue-400 hover:text-blue-300 px-3 py-2"
//               >
//                 Clear Filters
//               </button>

//             </div>
//           </div>

//           {/* Table */}
//           {filteredEnrollments.length === 0 ? (
//             <div className="py-16 text-center">
//               <ClipboardList
//                 size={45}
//                 className="mx-auto text-slate-600 mb-4"
//               />

//               <h3 className="text-lg font-semibold text-slate-300">
//                 No Enrollment Records Found
//               </h3>

//               <p className="text-sm text-slate-500 mt-2">
//                 No records match your search or selected filters.
//               </p>
//             </div>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="w-full min-w-[1150px] text-left">

//                 <thead className="bg-slate-950/80 text-xs uppercase tracking-wider text-slate-400">
//                   <tr>
//                     <th className="px-5 py-4">#</th>
//                     <th className="px-5 py-4">Student Information</th>
//                     <th className="px-5 py-4">Student ID</th>
//                     <th className="px-5 py-4">Email Address</th>
//                     <th className="px-5 py-4">Course Code</th>
//                     <th className="px-5 py-4">Course Title</th>
//                     <th className="px-5 py-4">Enrollment Date</th>
//                     <th className="px-5 py-4">Status</th>
//                   </tr>
//                 </thead>

//                 <tbody className="divide-y divide-slate-800">

//                   {filteredEnrollments.map((item, index) => {
//                     const status = getStatusStyle(item.status);
//                     const StatusIcon = status.icon;

//                     const studentName =
//                       item.user?.name ||
//                       item.email.split("@")[0] ||
//                       "Student";

//                     return (
//                       <tr
//                         key={item.id}
//                         className="hover:bg-slate-800/50 transition"
//                       >
//                         <td className="px-5 py-4 text-sm text-slate-500">
//                           {index + 1}
//                         </td>

//                         <td className="px-5 py-4">
//                           <div className="flex items-center gap-3">
//                             <div className="w-10 h-10 rounded-full bg-blue-500/15 text-blue-400 flex items-center justify-center font-bold uppercase">
//                               {studentName.charAt(0)}
//                             </div>

//                             <div>
//                               <p className="text-sm font-semibold text-white">
//                                 {studentName}
//                               </p>
//                               <p className="text-xs text-slate-500">
//                                 {item.user?.role || "STUDENT"}
//                               </p>
//                             </div>
//                           </div>
//                         </td>

//                         <td className="px-5 py-4">
//                           <div className="flex items-center gap-2 text-sm text-slate-300">
//                             <Hash size={14} className="text-slate-500" />
//                             {item.studentId}
//                           </div>
//                         </td>

//                         <td className="px-5 py-4">
//                           <div className="flex items-center gap-2 text-sm text-slate-400">
//                             <Mail size={14} className="shrink-0" />
//                             {item.email}
//                           </div>
//                         </td>

//                         <td className="px-5 py-4">
//                           <span className="px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-bold">
//                             {item.courseCode}
//                           </span>
//                         </td>

//                         <td className="px-5 py-4 text-sm text-slate-300">
//                           {item.courseTitle || "N/A"}
//                         </td>

//                         <td className="px-5 py-4">
//                           <div className="flex items-center gap-2 text-sm text-slate-400">
//                             <CalendarDays size={15} className="text-slate-500" />
//                             {formatDate(item.date)}
//                           </div>
//                         </td>

//                         <td className="px-5 py-4">
//                           <span
//                             className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold ${status.style}`}
//                           >
//                             <StatusIcon size={13} />
//                             {item.status}
//                           </span>
//                         </td>
//                       </tr>
//                     );
//                   })}

//                 </tbody>
//               </table>
//             </div>
//           )}

//           {/* Footer */}
//           <div className="px-5 py-4 border-t border-slate-800 flex flex-col sm:flex-row sm:justify-between gap-2 text-xs text-slate-500">
//             <span>
//               Showing {filteredEnrollments.length} enrollment records
//             </span>

//             <span>
//               University Management System
//             </span>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }

// // Statistics Card Component
// function StatCard({
//   title,
//   value,
//   icon: Icon,
//   color,
//   description,
// }: {
//   title: string;
//   value: number;
//   icon: React.ElementType;
//   color: string;
//   description: string;
// }) {
//   const colors: Record<string, string> = {
//     blue: "bg-blue-500/10 text-blue-400",
//     purple: "bg-purple-500/10 text-purple-400",
//     cyan: "bg-cyan-500/10 text-cyan-400",
//     emerald: "bg-emerald-500/10 text-emerald-400",
//   };

//   return (
//     <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition">
//       <div className="flex items-center justify-between mb-4">
//         <p className="text-sm text-slate-400 font-medium">{title}</p>

//         <div className={`p-3 rounded-xl ${colors[color] || colors.blue}`}>
//           <Icon size={21} />
//         </div>
//       </div>

//       <h3 className="text-3xl font-bold text-white">
//         {value.toLocaleString()}
//       </h3>

//       <p className="text-xs text-slate-500 mt-2">
//         {description}
//       </p>
//     </div>
//   );
// }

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