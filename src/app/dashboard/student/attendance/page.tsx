// "use client";

// import { useState } from "react";
// import { DashboardShell } from "@/components/layout/DashboardShell";
// import { useAuthStore } from "@/store/authStore";
// import { attendanceApi } from "@/lib/api";
// import { ClipboardCheck, Loader2, CheckCircle2 } from "lucide-react";

// const nav = [
//   { href: "/dashboard/student", label: "Overview" },
//   { href: "/dashboard/student/attendance", label: "Attendance" },
// ];

// export default function AttendancePage() {
//   const user = useAuthStore((s) => s.user);

//   const [email] = useState(user?.email || "");
//   const [studentId, setStudentId] = useState(user?.studentId || "");
//   const [date, setDate] = useState(() => {
//     const d = new Date();
//     return d.toISOString().slice(0, 10);
//   });
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   async function handlePresent(e: React.FormEvent) {
//     e.preventDefault();
//     setError("");
//     setMessage("");

//     if (!studentId.trim()) {
//       setError("Please enter your Student ID");
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await attendanceApi.markPresent({
//         email,
//         studentId: studentId.trim(),
//         date,
//         status: "PRESENT",
//       });
//       setMessage(res.data.message || "Marked present successfully");
//     } catch (err: unknown) {
//       const msg =
//         (err as { response?: { data?: { message?: string } } })?.response?.data
//           ?.message || "Failed to mark attendance. Is API running?";
//       setError(msg);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <DashboardShell
//       title="Attendance"
//       nav={nav}
//       allowedRoles={["STUDENT", "ADMIN", "SUPER_ADMIN"]}
//     >
//       <div className="max-w-lg">
//         <div className="card p-6 sm:p-8">
//           <div className="flex items-center gap-3 mb-6">
//             <div className="h-11 w-11 rounded-xl bg-emerald-500/10 flex items-center justify-center">
//               <ClipboardCheck className="h-5 w-5 text-emerald-500" />
//             </div>
//             <div>
//               <h2 className="font-semibold text-lg">Mark Present</h2>
//               <p className="text-sm text-slate-500">
//                 Submit today&apos;s attendance
//               </p>
//             </div>
//           </div>

//           <form onSubmit={handlePresent} className="space-y-4">
//             {error && (
//               <div className="rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-300 text-sm px-4 py-3">
//                 {error}
//               </div>
//             )}
//             {message && (
//               <div className="rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-sm px-4 py-3 flex items-center gap-2">
//                 <CheckCircle2 size={16} />
//                 {message}
//               </div>
//             )}

//             {/* Email — auto filled */}
//             <div>
//               <label className="block text-sm font-medium mb-1.5">Email</label>
//               <input
//                 type="email"
//                 className="input bg-slate-50 dark:bg-white/5"
//                 value={email}
//                 readOnly
//               />
//             </div>

//             {/* Student ID */}
//             <div>
//               <label className="block text-sm font-medium mb-1.5">
//                 Student ID
//               </label>
//               <input
//                 className="input"
//                 placeholder="e.g. 2024-001"
//                 value={studentId}
//                 onChange={(e) => setStudentId(e.target.value)}
//                 required
//               />
//             </div>

//             {/* Date calendar */}
//             <div>
//               <label className="block text-sm font-medium mb-1.5">Date</label>
//               <input
//                 type="date"
//                 className="input"
//                 value={date}
//                 onChange={(e) => setDate(e.target.value)}
//                 required
//               />
//             </div>

//             <button
//               type="submit"
//               disabled={loading}
//               className="btn-primary w-full py-3 bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/25"
//             >
//               {loading ? (
//                 <Loader2 className="h-4 w-4 animate-spin" />
//               ) : (
//                 "Present"
//               )}
//             </button>
//           </form>
//         </div>
//       </div>
//     </DashboardShell>
//   );
// }



"use client";

import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  BookOpen, ClipboardList, Calendar, GraduationCap,
  FileText, Wallet, Bell, UserCircle, TrendingUp,
} from "lucide-react";

const studentNav = [
  { href: "/dashboard/student", label: "Overview", icon: <TrendingUp size={15} /> },
  { href: "/dashboard/student/courses", label: "My Courses", icon: <BookOpen size={15} /> },
  { href: "/dashboard/student/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
  { href: "/dashboard/student/attendance", label: "Attendance", icon: <Calendar size={15} /> },
  { href: "/dashboard/student/results", label: "Results", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/student/transcript", label: "Transcript", icon: <FileText size={15} /> },
  { href: "/dashboard/student/fees", label: "Fees & Payments", icon: <Wallet size={15} /> },
  { href: "/dashboard/student/notices", label: "Notices", icon: <Bell size={15} /> },
  { href: "/dashboard/student/profile", label: "Profile", icon: <UserCircle size={15} /> },
];

const rows = [
  { course: "CSE-310", present: 18, total: 20, pct: "90%" },
  { course: "CSE-320", present: 19, total: 20, pct: "95%" },
  { course: "CSE-301", present: 17, total: 20, pct: "85%" },
  { course: "MAT-201", present: 20, total: 20, pct: "100%" },
];

export default function StudentAttendancePage() {
  return (
    <DashboardShell title="Attendance" nav={studentNav} allowedRoles={["STUDENT"]}>
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Course</th>
              <th className="px-4 py-3">Present</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Percentage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {rows.map((r) => (
              <tr key={r.course}>
                <td className="px-4 py-3 font-mono text-indigo-500">{r.course}</td>
                <td className="px-4 py-3">{r.present}</td>
                <td className="px-4 py-3">{r.total}</td>
                <td className="px-4 py-3 font-semibold text-emerald-600">{r.pct}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}