
// // //D:\university-management-system-frontend\src\app\dashboard\instructor\notices\page.tsx
// // "use client";

// // import { DashboardShell } from "@/components/layout/DashboardShell";
// // import {
// //   BookOpen, ClipboardList, Calendar, GraduationCap, Users,
// //   Bell, UserCircle, TrendingUp, Building2,
// // } from "lucide-react";

// // const instructorNav = [
// //   { href: "/dashboard/instructor", label: "Overview", icon: <TrendingUp size={15} /> },
// //   { href: "/dashboard/instructor/courses", label: "My Courses", icon: <BookOpen size={15} /> },
// //   { href: "/dashboard/instructor/sections", label: "Sections", icon: <Building2 size={15} /> },
// //   { href: "/dashboard/instructor/students", label: "Students", icon: <Users size={15} /> },
// //   { href: "/dashboard/instructor/attendance", label: "Attendance", icon: <Calendar size={15} /> },
// //   { href: "/dashboard/instructor/exams", label: "Exams", icon: <ClipboardList size={15} /> },
// //   { href: "/dashboard/instructor/marks", label: "Marks Entry", icon: <GraduationCap size={15} /> },
// //   { href: "/dashboard/instructor/notices", label: "Notices", icon: <Bell size={15} /> },
// //   { href: "/dashboard/instructor/profile", label: "Profile", icon: <UserCircle size={15} /> },
// // ];

// // const notices = [
// //   { title: "Submit midterm marks by 12 Dec", date: "28 Nov 2026", tag: "Academic" },
// //   { title: "Faculty meeting — CSE Department", date: "2 Dec 2026", tag: "Meeting" },
// //   { title: "Exam invigilation duty roster", date: "25 Nov 2026", tag: "Exam" },
// // ];

// // export default function InstructorNoticesPage() {
// //   return (
// //     <DashboardShell title="Notices" nav={instructorNav} allowedRoles={["INSTRUCTOR"]}>
// //       <div className="space-y-3">
// //         {notices.map((n) => (
// //           <div
// //             key={n.title}
// //             className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] px-5 py-4"
// //           >
// //             <div className="flex items-center justify-between gap-2 mb-1">
// //               <span className="text-[10px] uppercase font-semibold tracking-wide text-indigo-500 bg-indigo-500/10 px-2 py-0.5 rounded-full">
// //                 {n.tag}
// //               </span>
// //               <span className="text-xs text-slate-500">{n.date}</span>
// //             </div>
// //             <p className="font-medium">{n.title}</p>
// //           </div>
// //         ))}
// //       </div>
// //     </DashboardShell>
// //   );
// // }

// // example: src/app/dashboard/student/notices/page.tsx
// "use client";

// import { useEffect, useState } from "react";
// import { DashboardShell } from "@/components/layout/DashboardShell";
// // ... your studentNav icons ...
// import { ExternalLink, Loader2 } from "lucide-react";

// // paste studentNav array you already use

// type Notice = {
//   id: string;
//   title: string;
//   tag: string;
//   pdfUrl?: string | null;
//   createdAt: string;
// };

// export default function StudentNoticesPage() {
//   const [rows, setRows] = useState<Notice[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     (async () => {
//       try {
//         const res = await fetch("/api/v1/notices", { cache: "no-store" });
//         const json = await res.json();
//         setRows(json.data || []);
//       } catch {
//         setRows([]);
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, []);

//   return (
//     <DashboardShell title="Notices" nav={studentNav} allowedRoles={["STUDENT"]}>
//       {loading ? (
//         <div className="py-16 flex justify-center">
//           <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
//         </div>
//       ) : (
//         <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto">
//           <table className="w-full text-sm min-w-[640px]">
//             <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase text-slate-500">
//               <tr>
//                 <th className="px-4 py-3">Headline</th>
//                 <th className="px-4 py-3">Tag</th>
//                 <th className="px-4 py-3">Date</th>
//                 <th className="px-4 py-3">PDF</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-100 dark:divide-white/5">
//               {rows.length === 0 ? (
//                 <tr>
//                   <td colSpan={4} className="px-4 py-12 text-center text-slate-500">
//                     No notices.
//                   </td>
//                 </tr>
//               ) : (
//                 rows.map((n) => (
//                   <tr key={n.id}>
//                     <td className="px-4 py-3 font-medium">{n.title}</td>
//                     <td className="px-4 py-3">
//                       <span className="text-[10px] uppercase font-semibold text-indigo-500 bg-indigo-500/10 px-2 py-0.5 rounded-full">
//                         {n.tag}
//                       </span>
//                     </td>
//                     <td className="px-4 py-3 text-xs text-slate-500">
//                       {new Date(n.createdAt).toLocaleDateString("en-GB")}
//                     </td>
//                     <td className="px-4 py-3">
//                       {n.pdfUrl ? (
//                         <a
//                           href={n.pdfUrl}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="inline-flex items-center gap-1 text-indigo-600 text-xs"
//                         >
//                           <ExternalLink size={14} /> PDF
//                         </a>
//                       ) : (
//                         "—"
//                       )}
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

"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  TrendingUp,
  BookOpen,
  Building2,
  Users,
  Calendar,
  ClipboardList,
  GraduationCap,
  Bell,
  UserCircle,
  ExternalLink,
  Loader2,
} from "lucide-react";

const instructorNav = [
  { href: "/dashboard/instructor", label: "Overview", icon: <TrendingUp size={15} /> },
  { href: "/dashboard/instructor/courses", label: "My Courses", icon: <BookOpen size={15} /> },
  { href: "/dashboard/instructor/sections", label: "Sections", icon: <Building2 size={15} /> },
  { href: "/dashboard/instructor/students", label: "Students", icon: <Users size={15} /> },
  { href: "/dashboard/instructor/attendance", label: "Attendance", icon: <Calendar size={15} /> },
  { href: "/dashboard/instructor/exams", label: "Exams", icon: <ClipboardList size={15} /> },
  { href: "/dashboard/instructor/marks", label: "Marks Entry", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/instructor/notices", label: "Notices", icon: <Bell size={15} /> },
  { href: "/dashboard/instructor/profile", label: "Profile", icon: <UserCircle size={15} /> },
];

type Notice = {
  id: string;
  title: string;
  tag: string;
  pdfUrl?: string | null;
  createdAt: string;
};

export default function InstructorNoticesPage() {
  const [rows, setRows] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/v1/notices", { cache: "no-store" });
        const json = await res.json();
        setRows(json.data || []);
      } catch {
        setRows([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <DashboardShell
      title="Notices"
      nav={instructorNav}
      allowedRoles={["INSTRUCTOR"]}
    >
      {loading ? (
        <div className="py-16 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Headline</th>
                <th className="px-4 py-3">Tag</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">PDF</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-12 text-center text-slate-500">
                    No notices.
                  </td>
                </tr>
              ) : (
                rows.map((n) => (
                  <tr key={n.id}>
                    <td className="px-4 py-3 font-medium">{n.title}</td>
                    <td className="px-4 py-3">
                      <span className="text-[10px] uppercase font-semibold text-indigo-500 bg-indigo-500/10 px-2 py-0.5 rounded-full">
                        {n.tag}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {new Date(n.createdAt).toLocaleDateString("en-GB")}
                    </td>
                    <td className="px-4 py-3">
                      {n.pdfUrl ? (
                        <a
                          href={n.pdfUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-indigo-600 text-xs font-medium"
                        >
                          <ExternalLink size={14} /> PDF
                        </a>
                      ) : (
                        "—"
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