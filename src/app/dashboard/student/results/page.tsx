// //D:\university-management-system-frontend\src\app\dashboard\student\results\page.tsx
// "use client";

// import { DashboardShell } from "@/components/layout/DashboardShell";
// import {
//   BookOpen, ClipboardList, Calendar, GraduationCap,
//   FileText, Wallet, Bell, UserCircle, TrendingUp,
// } from "lucide-react";

// const studentNav = [
//   { href: "/dashboard/student", label: "Overview", icon: <TrendingUp size={15} /> },
//   { href: "/dashboard/student/courses", label: "My Courses", icon: <BookOpen size={15} /> },
//   { href: "/dashboard/student/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
//   { href: "/dashboard/student/attendance", label: "Attendance", icon: <Calendar size={15} /> },
//   { href: "/dashboard/student/results", label: "Results", icon: <GraduationCap size={15} /> },
//   { href: "/dashboard/student/transcript", label: "Transcript", icon: <FileText size={15} /> },
//   { href: "/dashboard/student/fees", label: "Fees & Payments", icon: <Wallet size={15} /> },
//   { href: "/dashboard/student/notices", label: "Notices", icon: <Bell size={15} /> },
//   { href: "/dashboard/student/profile", label: "Profile", icon: <UserCircle size={15} /> },
// ];

// const results = [
//   { course: "CSE-210", title: "Data Structures", grade: "A", point: 4.0 },
//   { course: "CSE-220", title: "OOP", grade: "A-", point: 3.7 },
//   { course: "MAT-120", title: "Calculus II", grade: "B+", point: 3.3 },
// ];

// export default function StudentResultsPage() {
//   return (
//     <DashboardShell title="Results" nav={studentNav} allowedRoles={["STUDENT"]}>
//       <div className="mb-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 px-4 py-3 text-sm">
//         Current CGPA: <strong className="text-indigo-600 dark:text-indigo-400">3.65</strong>
//       </div>
//       <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
//         <table className="w-full text-sm">
//           <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
//             <tr>
//               <th className="px-4 py-3">Code</th>
//               <th className="px-4 py-3">Course</th>
//               <th className="px-4 py-3">Grade</th>
//               <th className="px-4 py-3">Point</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-slate-100 dark:divide-white/5">
//             {results.map((r) => (
//               <tr key={r.course}>
//                 <td className="px-4 py-3 font-mono text-indigo-500">{r.course}</td>
//                 <td className="px-4 py-3">{r.title}</td>
//                 <td className="px-4 py-3 font-semibold">{r.grade}</td>
//                 <td className="px-4 py-3">{r.point.toFixed(1)}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </DashboardShell>
//   );
// }


//D:\university-management-system-frontend\src\app\dashboard\student\results\page.tsx
"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useAuthStore } from "@/store/authStore";
import {
  BookOpen, ClipboardList, Calendar, GraduationCap,
  FileText, Wallet, Bell, UserCircle, TrendingUp, Loader2,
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

type ResultRow = {
  id: string;
  courseCode: string;
  courseTitle: string | null;
  semester: string;
  midterm: number;
  final: number;
  assignment: number;
  ct: number;
  classMarks: number;
  total: number;
  grade: string | null;
  gradePoint: number | null;
};

export default function StudentResultsPage() {
  const { accessToken, isHydrated } = useAuthStore();
  const [rows, setRows] = useState<ResultRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isHydrated) return;
    (async () => {
      setLoading(true);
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
  }, [isHydrated, accessToken]);

  const withPoints = rows.filter((r) => r.gradePoint != null && r.grade !== "F");
  const cgpa =
    withPoints.length > 0
      ? withPoints.reduce((s, r) => s + (r.gradePoint || 0), 0) / withPoints.length
      : null;

  return (
    <DashboardShell title="Results" nav={studentNav} allowedRoles={["STUDENT"]}>
      <div className="mb-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 px-4 py-3 text-sm">
        Current CGPA:{" "}
        <strong className="text-indigo-600 dark:text-indigo-400">
          {cgpa != null ? cgpa.toFixed(2) : "—"}
        </strong>
        <span className="text-slate-500 text-xs ml-2">
          (from {rows.length} published course result{rows.length !== 1 ? "s" : ""})
        </span>
      </div>

      {loading ? (
        <div className="py-16 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
        </div>
      ) : rows.length === 0 ? (
        <p className="text-sm text-slate-500 py-10 text-center">
          No results published yet. Your instructor will enter marks after exams.
        </p>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto">
          <table className="w-full text-sm min-w-[800px]">
            <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-3 py-3">Course</th>
                <th className="px-3 py-3">Semester</th>
                <th className="px-2 py-3 text-center">Mid</th>
                <th className="px-2 py-3 text-center">Final</th>
                <th className="px-2 py-3 text-center">Asg</th>
                <th className="px-2 py-3 text-center">CT</th>
                <th className="px-2 py-3 text-center">Class</th>
                <th className="px-2 py-3 text-center">Total</th>
                <th className="px-3 py-3 text-center">Grade</th>
                <th className="px-3 py-3 text-center">GP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="px-3 py-3">
                    <span className="font-mono text-indigo-500 text-xs">{r.courseCode}</span>
                    <p className="text-xs text-slate-500">{r.courseTitle}</p>
                  </td>
                  <td className="px-3 py-3 text-xs text-slate-500">{r.semester}</td>
                  <td className="px-2 py-3 text-center">{r.midterm}</td>
                  <td className="px-2 py-3 text-center">{r.final}</td>
                  <td className="px-2 py-3 text-center">{r.assignment}</td>
                  <td className="px-2 py-3 text-center">{r.ct}</td>
                  <td className="px-2 py-3 text-center">{r.classMarks}</td>
                  <td className="px-2 py-3 text-center font-semibold">{r.total}</td>
                  <td className="px-3 py-3 text-center font-bold text-indigo-600">{r.grade}</td>
                  <td className="px-3 py-3 text-center">{r.gradePoint?.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardShell>
  );
}