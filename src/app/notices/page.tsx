

// //D:\university-management-system-frontend\src\app\notices\page.tsx
// "use client";

// import { Footer } from "@/components/layout/Footer";
// import { Navbar } from "@/components/layout/Navbar";
// import { Bell, Calendar, Pin, Tag } from "lucide-react";

// type Notice = {
//   id: string;
//   title: string;
//   summary: string;
//   date: string;
//   category: "Academic" | "Exam" | "Admission" | "General" | "Payment";
//   pinned?: boolean;
// };

// const notices: Notice[] = [
//   {
//     id: "1",
//     title: "Fall 2026 Semester Registration Open",
//     summary:
//       "Course registration for Fall 2026 is now open. Students must complete registration and fee payment by the deadline.",
//     date: "2026-10-20",
//     category: "Academic",
//     pinned: true,
//   },
//   {
//     id: "2",
//     title: "Midterm Examination Schedule Published",
//     summary:
//       "The midterm exam schedule for all departments has been published. Check your student portal for section-wise timings.",
//     date: "2026-10-18",
//     category: "Exam",
//     pinned: true,
//   },
//   {
//     id: "3",
//     title: "Undergraduate Admission — Fall Intake",
//     summary:
//       "Applications are open for undergraduate programs. Last date to apply and pay application fee: 15 November 2026.",
//     date: "2026-10-15",
//     category: "Admission",
//   },
//   {
//     id: "4",
//     title: "Tuition Fee Payment Deadline Extended",
//     summary:
//       "Semester fee payment deadline has been extended by 7 days. Pay via Stripe or bKash from the Fees section.",
//     date: "2026-10-12",
//     category: "Payment",
//   },
//   {
//     id: "5",
//     title: "Library Hours Updated",
//     summary:
//       "Central library will remain open until 10 PM on weekdays during the exam period.",
//     date: "2026-10-10",
//     category: "General",
//   },
//   {
//     id: "6",
//     title: "Make-up Class Notice — CSE Department",
//     summary:
//       "Make-up classes for CSE-2103 (Data Structures) will be held this Saturday. Details in the course section.",
//     date: "2026-10-08",
//     category: "Academic",
//   },
// ];

// const categoryColor: Record<Notice["category"], string> = {
//   Academic: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400",
//   Exam: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
//   Admission: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
//   General: "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300",
//   Payment: "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-400",
// };

// export default function NoticesPage() {
//   const pinned = notices.filter((n) => n.pinned);
//   const rest = notices.filter((n) => !n.pinned);

//   return (
//     <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] transition-colors">
//       <Navbar />
//       <main className="max-w-4xl mx-auto px-4 py-16">
//         <div className="mb-10">
//           <div className="inline-flex h-12 w-12 rounded-2xl bg-indigo-500/10 items-center justify-center mb-4">
//             <Bell className="h-6 w-6 text-indigo-500" />
//           </div>
//           <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Notices</h1>
//           <p className="mt-2 text-slate-600 dark:text-slate-400">
//             Official announcements, exam schedules, admission updates and more.
//           </p>
//         </div>

//         {pinned.length > 0 && (
//           <section className="mb-10">
//             <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
//               <Pin size={14} /> Pinned
//             </h2>
//             <div className="space-y-4">
//               {pinned.map((n) => (
//                 <article
//                   key={n.id}
//                   className="card p-5 border-indigo-200/80 dark:border-indigo-500/20 bg-indigo-50/30 dark:bg-indigo-500/5"
//                 >
//                   <div className="flex flex-wrap items-center gap-2 mb-2">
//                     <span
//                       className={`text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-md ${categoryColor[n.category]}`}
//                     >
//                       {n.category}
//                     </span>
//                     <span className="text-xs text-slate-500 flex items-center gap-1">
//                       <Calendar size={12} />
//                       {n.date}
//                     </span>
//                   </div>
//                   <h3 className="font-semibold text-lg">{n.title}</h3>
//                   <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
//                     {n.summary}
//                   </p>
//                 </article>
//               ))}
//             </div>
//           </section>
//         )}

//         <section>
//           <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
//             <Tag size={14} /> All notices
//           </h2>
//           <div className="space-y-3">
//             {rest.map((n) => (
//               <article key={n.id} className="card p-5">
//                 <div className="flex flex-wrap items-center gap-2 mb-2">
//                   <span
//                     className={`text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-md ${categoryColor[n.category]}`}
//                   >
//                     {n.category}
//                   </span>
//                   <span className="text-xs text-slate-500 flex items-center gap-1">
//                     <Calendar size={12} />
//                     {n.date}
//                   </span>
//                 </div>
//                 <h3 className="font-semibold">{n.title}</h3>
//                 <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
//                   {n.summary}
//                 </p>
//               </article>
//             ))}
//           </div>
//         </section>
//       </main>
//       <Footer />
//     </div>
//   );
// }

//D:\university-management-system-frontend\src\app\notices\page.tsx

"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Bell, ExternalLink, Loader2 } from "lucide-react";

type Notice = {
  id: string;
  title: string;
  tag: string;
  pdfUrl?: string | null;
  createdAt: string;
};

export default function PublicNoticesPage() {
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
    <div className="min-h-screen bg-slate-50 dark:bg-[#070b14]">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-16">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-12 w-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center">
            <Bell className="h-6 w-6 text-indigo-500" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Notices</h1>
            <p className="text-sm text-slate-500">Official university announcements</p>
          </div>
        </div>

        {loading ? (
          <div className="py-16 flex justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
          </div>
        ) : rows.length === 0 ? (
          <p className="text-center text-slate-500 py-12">No notices published.</p>
        ) : (
          <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Headline</th>
                  <th className="px-4 py-3">Tag</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">PDF</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                {rows.map((n) => (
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
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}