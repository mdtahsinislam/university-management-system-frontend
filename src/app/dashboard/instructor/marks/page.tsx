

// // // //D:\university-management-system-frontend\src\app\dashboard\instructor\marks\page.tsx
// // // "use client";

// // // import { useState } from "react";
// // // import { DashboardShell } from "@/components/layout/DashboardShell";
// // // import {
// // //   BookOpen, ClipboardList, Calendar, GraduationCap, Users,
// // //   Bell, UserCircle, TrendingUp, Building2,
// // // } from "lucide-react";

// // // const instructorNav = [
// // //   { href: "/dashboard/instructor", label: "Overview", icon: <TrendingUp size={15} /> },
// // //   { href: "/dashboard/instructor/courses", label: "My Courses", icon: <BookOpen size={15} /> },
// // //   { href: "/dashboard/instructor/sections", label: "Sections", icon: <Building2 size={15} /> },
// // //   { href: "/dashboard/instructor/students", label: "Students", icon: <Users size={15} /> },
// // //   { href: "/dashboard/instructor/attendance", label: "Attendance", icon: <Calendar size={15} /> },
// // //   { href: "/dashboard/instructor/exams", label: "Exams", icon: <ClipboardList size={15} /> },
// // //   { href: "/dashboard/instructor/marks", label: "Marks Entry", icon: <GraduationCap size={15} /> },
// // //   { href: "/dashboard/instructor/notices", label: "Notices", icon: <Bell size={15} /> },
// // //   { href: "/dashboard/instructor/profile", label: "Profile", icon: <UserCircle size={15} /> },
// // // ];

// // // type MarkRow = { id: string; name: string; marks: string };

// // // const initial: MarkRow[] = [
// // //   { id: "2024-001", name: "Rahim Ahmed", marks: "" },
// // //   { id: "2024-014", name: "Nusrat Jahan", marks: "" },
// // //   { id: "2024-022", name: "Karim Hasan", marks: "" },
// // //   { id: "2023-088", name: "Sadia Islam", marks: "" },
// // // ];

// // // export default function InstructorMarksPage() {
// // //   const [rows, setRows] = useState(initial);
// // //   const [saved, setSaved] = useState(false);

// // //   function update(id: string, marks: string) {
// // //     setRows((r) => r.map((x) => (x.id === id ? { ...x, marks } : x)));
// // //     setSaved(false);
// // //   }

// // //   function save() {
// // //     setSaved(true);
// // //   }

// // //   return (
// // //     <DashboardShell title="Marks Entry" nav={instructorNav} allowedRoles={["INSTRUCTOR"]}>
// // //       <div className="mb-4 flex flex-wrap gap-3 text-sm">
// // //         <span className="font-mono text-indigo-500">CSE-310</span>
// // //         <span className="text-slate-400">·</span>
// // //         <span>Midterm</span>
// // //         <span className="text-slate-400">·</span>
// // //         <span className="text-slate-500">Out of 30</span>
// // //       </div>

// // //       <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden mb-4">
// // //         <table className="w-full text-sm">
// // //           <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
// // //             <tr>
// // //               <th className="px-4 py-3">ID</th>
// // //               <th className="px-4 py-3">Name</th>
// // //               <th className="px-4 py-3 w-32">Marks</th>
// // //             </tr>
// // //           </thead>
// // //           <tbody className="divide-y divide-slate-100 dark:divide-white/5">
// // //             {rows.map((r) => (
// // //               <tr key={r.id}>
// // //                 <td className="px-4 py-3 font-mono text-xs">{r.id}</td>
// // //                 <td className="px-4 py-3 font-medium">{r.name}</td>
// // //                 <td className="px-4 py-3">
// // //                   <input
// // //                     type="number"
// // //                     min={0}
// // //                     max={30}
// // //                     className="input w-24 py-1.5 text-sm"
// // //                     placeholder="0–30"
// // //                     value={r.marks}
// // //                     onChange={(e) => update(r.id, e.target.value)}
// // //                   />
// // //                 </td>
// // //               </tr>
// // //             ))}
// // //           </tbody>
// // //         </table>
// // //       </div>

// // //       <div className="flex items-center gap-3">
// // //         <button type="button" onClick={save} className="btn-primary text-sm px-5 py-2.5">
// // //           Submit marks
// // //         </button>
// // //         {saved && <span className="text-sm text-emerald-600 font-medium">Submitted (demo)</span>}
// // //       </div>
// // //     </DashboardShell>
// // //   );
// // // }


// // //D:\university-management-system-frontend\src\app\dashboard\instructor\marks\page.tsx

// // "use client";

// // import { useEffect, useState } from "react";
// // import { DashboardShell } from "@/components/layout/DashboardShell";
// // import { useAuthStore } from "@/store/authStore";
// // import {
// //   BookOpen,
// //   ClipboardList,
// //   Calendar,
// //   GraduationCap,
// //   Users,
// //   Bell,
// //   UserCircle,
// //   TrendingUp,
// //   Building2,
// //   Loader2,
// //   Save,
// //   RefreshCw,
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

// // const COURSES = [
// //   { code: "CSE-310", title: "Database Systems" },
// //   { code: "CSE-320", title: "Software Engineering" },
// //   { code: "CSE-410", title: "Machine Learning" },
// //   { code: "CSE-210", title: "Data Structures" },
// //   { code: "CSE-220", title: "OOP" },
// // ];

// // const SEMESTERS = ["Spring 2026", "Fall 2025", "Spring 2025", "Fall 2024"];

// // type StudentMark = {
// //   email: string;
// //   studentId: string;
// //   name: string;
// //   midterm: string;
// //   final: string;
// //   assignment: string;
// //   ct: string;
// //   classMarks: string;
// //   total?: number;
// //   grade?: string;
// // };

// // function clamp(v: string, max: number) {
// //   const n = parseFloat(v);
// //   if (Number.isNaN(n)) return "";
// //   return String(Math.min(max, Math.max(0, n)));
// // }

// // export default function InstructorMarksPage() {
// //   const { accessToken } = useAuthStore();
// //   const [courseCode, setCourseCode] = useState("CSE-310");
// //   const [semester, setSemester] = useState("Spring 2026");
// //   const [rows, setRows] = useState<StudentMark[]>([]);
// //   const [loading, setLoading] = useState(false);
// //   const [saving, setSaving] = useState(false);
// //   const [message, setMessage] = useState("");
// //   const [error, setError] = useState("");

// //   const courseTitle = COURSES.find((c) => c.code === courseCode)?.title || courseCode;

// //   async function loadStudents() {
// //     setLoading(true);
// //     setError("");
// //     setMessage("");
// //     try {
// //       const [enrollRes, resultRes] = await Promise.all([
// //         fetch(`/api/v1/enrollments/by-course?courseCode=${encodeURIComponent(courseCode)}`),
// //         fetch(`/api/v1/results?courseCode=${encodeURIComponent(courseCode)}`, {
// //           headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
// //         }),
// //       ]);

// //       const enrollJson = await enrollRes.json();
// //       const resultJson = resultRes.ok ? await resultRes.json() : { data: [] };

// //       const enrollments: Array<{
// //         email: string;
// //         studentId: string;
// //         courseTitle?: string | null;
// //       }> = enrollJson.data || [];

// //       const existing: Array<{
// //         email: string;
// //         midterm: number;
// //         final: number;
// //         assignment: number;
// //         ct: number;
// //         classMarks: number;
// //         total: number;
// //         grade: string | null;
// //         semester: string;
// //       }> = (resultJson.data || []).filter(
// //         (r: { semester: string }) => r.semester === semester
// //       );

// //       const byEmail = new Map(existing.map((r) => [r.email, r]));

// //       if (enrollments.length === 0) {
// //         // Demo students if no enrollment yet
// //         setRows([
// //           {
// //             email: "student@university.edu",
// //             studentId: "2024-001",
// //             name: "Demo Student",
// //             midterm: "",
// //             final: "",
// //             assignment: "",
// //             ct: "",
// //             classMarks: "",
// //           },
// //           {
// //             email: "google.user@gmail.com",
// //             studentId: "2024-G01",
// //             name: "Google User",
// //             midterm: "",
// //             final: "",
// //             assignment: "",
// //             ct: "",
// //             classMarks: "",
// //           },
// //         ]);
// //       } else {
// //         setRows(
// //           enrollments.map((e) => {
// //             const ex = byEmail.get(e.email);
// //             return {
// //               email: e.email,
// //               studentId: e.studentId,
// //               name: e.email.split("@")[0],
// //               midterm: ex ? String(ex.midterm) : "",
// //               final: ex ? String(ex.final) : "",
// //               assignment: ex ? String(ex.assignment) : "",
// //               ct: ex ? String(ex.ct) : "",
// //               classMarks: ex ? String(ex.classMarks) : "",
// //               total: ex?.total,
// //               grade: ex?.grade || undefined,
// //             };
// //           })
// //         );
// //       }
// //     } catch (e) {
// //       setError("Failed to load enrolled students");
// //       console.error(e);
// //     } finally {
// //       setLoading(false);
// //     }
// //   }

// //   useEffect(() => {
// //     loadStudents();
// //     // eslint-disable-next-line react-hooks/exhaustive-deps
// //   }, [courseCode, semester]);

// //   function updateField(email: string, field: keyof StudentMark, value: string, max?: number) {
// //     setRows((prev) =>
// //       prev.map((r) =>
// //         r.email === email
// //           ? { ...r, [field]: max != null ? clamp(value, max) : value }
// //           : r
// //       )
// //     );
// //   }

// //   async function saveAll() {
// //     setSaving(true);
// //     setError("");
// //     setMessage("");
// //     try {
// //       let ok = 0;
// //       for (const r of rows) {
// //         const midterm = parseFloat(r.midterm) || 0;
// //         const final = parseFloat(r.final) || 0;
// //         const assignment = parseFloat(r.assignment) || 0;
// //         const ct = parseFloat(r.ct) || 0;
// //         const classMarks = parseFloat(r.classMarks) || 0;

// //         // skip completely empty rows
// //         if (!r.midterm && !r.final && !r.assignment && !r.ct && !r.classMarks) continue;

// //         const res = await fetch("/api/v1/results", {
// //           method: "POST",
// //           headers: {
// //             "Content-Type": "application/json",
// //             ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
// //           },
// //           body: JSON.stringify({
// //             studentEmail: r.email,
// //             studentId: r.studentId,
// //             courseCode,
// //             courseTitle,
// //             semester,
// //             midterm,
// //             final,
// //             assignment,
// //             ct,
// //             classMarks,
// //           }),
// //         });
// //         const data = await res.json();
// //         if (!res.ok) throw new Error(data.message || "Save failed");
// //         ok++;
// //       }
// //       setMessage(`${ok} student mark(s) saved to database.`);
// //       await loadStudents();
// //     } catch (e) {
// //       setError(e instanceof Error ? e.message : "Save failed");
// //     } finally {
// //       setSaving(false);
// //     }
// //   }

// //   return (
// //     <DashboardShell title="Marks Entry" nav={instructorNav} allowedRoles={["INSTRUCTOR"]}>
// //       {/* Filters */}
// //       <div className="mb-6 grid sm:grid-cols-3 gap-3">
// //         <div>
// //           <label className="block text-xs font-medium text-slate-500 mb-1.5">Course</label>
// //           <select
// //             className="input"
// //             value={courseCode}
// //             onChange={(e) => setCourseCode(e.target.value)}
// //           >
// //             {COURSES.map((c) => (
// //               <option key={c.code} value={c.code}>
// //                 {c.code} — {c.title}
// //               </option>
// //             ))}
// //           </select>
// //         </div>
// //         <div>
// //           <label className="block text-xs font-medium text-slate-500 mb-1.5">Semester</label>
// //           <select
// //             className="input"
// //             value={semester}
// //             onChange={(e) => setSemester(e.target.value)}
// //           >
// //             {SEMESTERS.map((s) => (
// //               <option key={s} value={s}>
// //                 {s}
// //               </option>
// //             ))}
// //           </select>
// //         </div>
// //         <div className="flex items-end">
// //           <button
// //             type="button"
// //             onClick={loadStudents}
// //             className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-white/10 px-4 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-white/5"
// //           >
// //             <RefreshCw size={15} /> Reload students
// //           </button>
// //         </div>
// //       </div>

// //       {/* Legend */}
// //       <div className="mb-4 flex flex-wrap gap-2 text-[11px] font-medium">
// //         <span className="rounded-full bg-indigo-500/10 text-indigo-600 px-2.5 py-1">Mid /20</span>
// //         <span className="rounded-full bg-purple-500/10 text-purple-600 px-2.5 py-1">Final /50</span>
// //         <span className="rounded-full bg-emerald-500/10 text-emerald-600 px-2.5 py-1">Assign /10</span>
// //         <span className="rounded-full bg-amber-500/10 text-amber-600 px-2.5 py-1">CT /10</span>
// //         <span className="rounded-full bg-sky-500/10 text-sky-600 px-2.5 py-1">Class /10</span>
// //         <span className="rounded-full bg-slate-500/10 text-slate-600 px-2.5 py-1">Total 100</span>
// //       </div>

// //       {error && (
// //         <p className="mb-3 text-sm text-red-600 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2">
// //           {error}
// //         </p>
// //       )}
// //       {message && (
// //         <p className="mb-3 text-sm text-emerald-600 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2">
// //           {message}
// //         </p>
// //       )}

// //       {loading ? (
// //         <div className="py-16 flex justify-center">
// //           <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
// //         </div>
// //       ) : (
// //         <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto bg-white dark:bg-white/[0.02]">
// //           <table className="w-full text-sm min-w-[900px]">
// //             <thead className="bg-slate-50 dark:bg-white/[0.04] text-left text-[11px] uppercase tracking-wide text-slate-500">
// //               <tr>
// //                 <th className="px-3 py-3">Student</th>
// //                 <th className="px-2 py-3 text-center">Mid<br /><span className="normal-case opacity-60">/20</span></th>
// //                 <th className="px-2 py-3 text-center">Final<br /><span className="normal-case opacity-60">/50</span></th>
// //                 <th className="px-2 py-3 text-center">Assign<br /><span className="normal-case opacity-60">/10</span></th>
// //                 <th className="px-2 py-3 text-center">CT<br /><span className="normal-case opacity-60">/10</span></th>
// //                 <th className="px-2 py-3 text-center">Class<br /><span className="normal-case opacity-60">/10</span></th>
// //                 <th className="px-3 py-3 text-center">Total</th>
// //                 <th className="px-3 py-3 text-center">Grade</th>
// //               </tr>
// //             </thead>
// //             <tbody className="divide-y divide-slate-100 dark:divide-white/5">
// //               {rows.map((r) => {
// //                 const mid = parseFloat(r.midterm) || 0;
// //                 const fin = parseFloat(r.final) || 0;
// //                 const asg = parseFloat(r.assignment) || 0;
// //                 const ct = parseFloat(r.ct) || 0;
// //                 const cls = parseFloat(r.classMarks) || 0;
// //                 const liveTotal = mid + fin + asg + ct + cls;
// //                 return (
// //                   <tr key={r.email} className="hover:bg-slate-50/50 dark:hover:bg-white/[0.02]">
// //                     <td className="px-3 py-2.5">
// //                       <p className="font-medium">{r.name}</p>
// //                       <p className="text-[11px] text-slate-500 font-mono">{r.studentId}</p>
// //                       <p className="text-[10px] text-slate-400">{r.email}</p>
// //                     </td>
// //                     {[
// //                       ["midterm", 20],
// //                       ["final", 50],
// //                       ["assignment", 10],
// //                       ["ct", 10],
// //                       ["classMarks", 10],
// //                     ].map(([field, max]) => (
// //                       <td key={field as string} className="px-2 py-2.5">
// //                         <input
// //                           type="number"
// //                           min={0}
// //                           max={max as number}
// //                           step={0.5}
// //                           className="w-16 mx-auto block rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-2 py-1.5 text-center text-sm outline-none focus:ring-2 focus:ring-indigo-500/40"
// //                           value={r[field as keyof StudentMark] as string}
// //                           onChange={(e) =>
// //                             updateField(r.email, field as keyof StudentMark, e.target.value, max as number)
// //                           }
// //                         />
// //                       </td>
// //                     ))}
// //                     <td className="px-3 py-2.5 text-center font-semibold">{liveTotal.toFixed(1)}</td>
// //                     <td className="px-3 py-2.5 text-center">
// //                       {r.grade ? (
// //                         <span className="text-xs font-bold text-indigo-600 bg-indigo-500/10 px-2 py-0.5 rounded-full">
// //                           {r.grade}
// //                         </span>
// //                       ) : (
// //                         <span className="text-slate-300">—</span>
// //                       )}
// //                     </td>
// //                   </tr>
// //                 );
// //               })}
// //             </tbody>
// //           </table>
// //         </div>
// //       )}

// //       <div className="mt-5 flex items-center gap-3">
// //         <button
// //           type="button"
// //           onClick={saveAll}
// //           disabled={saving || loading}
// //           className="btn-primary inline-flex items-center gap-2 text-sm px-5 py-2.5"
// //         >
// //           {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
// //           {saving ? "Saving…" : "Save all marks to database"}
// //         </button>
// //       </div>
// //     </DashboardShell>
// //   );
// // }


// "use client";

// import { useEffect, useState } from "react";
// import { DashboardShell } from "@/components/layout/DashboardShell";
// import { useAuthStore } from "@/store/authStore";
// import {
//   BookOpen,
//   ClipboardList,
//   Calendar,
//   GraduationCap,
//   Users,
//   Bell,
//   UserCircle,
//   TrendingUp,
//   Building2,
//   Loader2,
//   Save,
//   RefreshCw,
// } from "lucide-react";

// const instructorNav = [
//   { href: "/dashboard/instructor", label: "Overview", icon: <TrendingUp size={15} /> },
//   { href: "/dashboard/instructor/courses", label: "My Courses", icon: <BookOpen size={15} /> },
//   { href: "/dashboard/instructor/sections", label: "Sections", icon: <Building2 size={15} /> },
//   { href: "/dashboard/instructor/students", label: "Students", icon: <Users size={15} /> },
//   { href: "/dashboard/instructor/attendance", label: "Attendance", icon: <Calendar size={15} /> },
//   { href: "/dashboard/instructor/exams", label: "Exams", icon: <ClipboardList size={15} /> },
//   { href: "/dashboard/instructor/marks", label: "Marks Entry", icon: <GraduationCap size={15} /> },
//   { href: "/dashboard/instructor/notices", label: "Notices", icon: <Bell size={15} /> },
//   { href: "/dashboard/instructor/profile", label: "Profile", icon: <UserCircle size={15} /> },
// ];

// const FALLBACK_COURSES = [
//   { code: "CSE-310", title: "Database Systems" },
//   { code: "CSE-320", title: "Software Engineering" },
//   { code: "CSE-410", title: "Machine Learning" },
//   { code: "CSE-210", title: "Data Structures" },
//   { code: "CSE-220", title: "OOP" },
// ];

// const SEMESTERS = ["Spring 2026", "Fall 2025", "Spring 2025", "Fall 2024"];

// type CourseOpt = { code: string; title: string | null };
// type StudentMark = {
//   email: string;
//   studentId: string;
//   name: string;
//   midterm: string;
//   final: string;
//   assignment: string;
//   ct: string;
//   classMarks: string;
//   total?: number;
//   grade?: string;
// };

// function clamp(v: string, max: number) {
//   const n = parseFloat(v);
//   if (Number.isNaN(n)) return "";
//   return String(Math.min(max, Math.max(0, n)));
// }

// export default function InstructorMarksPage() {
//   const { accessToken } = useAuthStore();
//   const [courses, setCourses] = useState<CourseOpt[]>(FALLBACK_COURSES);
//   const [courseCode, setCourseCode] = useState("CSE-310");
//   const [semester, setSemester] = useState("Spring 2026");
//   const [rows, setRows] = useState<StudentMark[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   const courseTitle =
//     courses.find((c) => c.code === courseCode)?.title || courseCode;

//   /** Load course list from STUDENT enrollments */
//   async function loadCourses() {
//     try {
//       const res = await fetch("/api/v1/students/enrolled");
//       const json = await res.json();
//       if (res.ok && Array.isArray(json.data) && json.data.length > 0) {
//         const opts: CourseOpt[] = json.data.map(
//           (c: { courseCode: string; courseTitle?: string | null }) => ({
//             code: c.courseCode,
//             title: c.courseTitle || c.courseCode,
//           })
//         );
//         setCourses(opts);
//         if (!opts.find((o) => o.code === courseCode) && opts[0]) {
//           setCourseCode(opts[0].code);
//         }
//       }
//     } catch {
//       /* keep fallback */
//     }
//   }

//   /** Load STUDENT-role users enrolled in selected course + existing marks */
//   async function loadStudents() {
//     setLoading(true);
//     setError("");
//     setMessage("");
//     try {
//       const [enrollRes, resultRes] = await Promise.all([
//         fetch(
//           `/api/v1/students/enrolled?courseCode=${encodeURIComponent(courseCode)}`
//         ),
//         fetch(
//           `/api/v1/results?courseCode=${encodeURIComponent(courseCode)}`,
//           {
//             headers: accessToken
//               ? { Authorization: `Bearer ${accessToken}` }
//               : {},
//           }
//         ),
//       ]);

//       const enrollJson = await enrollRes.json();
//       const resultJson = resultRes.ok ? await resultRes.json() : { data: [] };

//       const enrollments: Array<{
//         email: string;
//         studentId: string;
//         name?: string;
//       }> = enrollJson.data || [];

//       const existing: Array<{
//         email: string;
//         midterm: number;
//         final: number;
//         assignment: number;
//         ct: number;
//         classMarks: number;
//         total: number;
//         grade: string | null;
//         semester: string;
//       }> = (resultJson.data || []).filter(
//         (r: { semester: string }) => r.semester === semester
//       );

//       const byEmail = new Map(existing.map((r) => [r.email, r]));

//       if (enrollments.length === 0) {
//         setRows([]);
//         setError(
//           "No STUDENT enrollments for this course yet. Students must enroll first (role = STUDENT / Google login)."
//         );
//       } else {
//         setRows(
//           enrollments.map((e) => {
//             const ex = byEmail.get(e.email);
//             return {
//               email: e.email,
//               studentId: e.studentId,
//               name: e.name || e.email.split("@")[0],
//               midterm: ex ? String(ex.midterm) : "",
//               final: ex ? String(ex.final) : "",
//               assignment: ex ? String(ex.assignment) : "",
//               ct: ex ? String(ex.ct) : "",
//               classMarks: ex ? String(ex.classMarks) : "",
//               total: ex?.total,
//               grade: ex?.grade || undefined,
//             };
//           })
//         );
//       }
//     } catch (e) {
//       setError("Failed to load enrolled STUDENT users");
//       console.error(e);
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     loadCourses();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   useEffect(() => {
//     loadStudents();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [courseCode, semester]);

//   function updateField(
//     email: string,
//     field: keyof StudentMark,
//     value: string,
//     max?: number
//   ) {
//     setRows((prev) =>
//       prev.map((r) =>
//         r.email === email
//           ? { ...r, [field]: max != null ? clamp(value, max) : value }
//           : r
//       )
//     );
//   }

//   async function saveAll() {
//     setSaving(true);
//     setError("");
//     setMessage("");
//     try {
//       let ok = 0;
//       for (const r of rows) {
//         if (!r.midterm && !r.final && !r.assignment && !r.ct && !r.classMarks) {
//           continue;
//         }

//         const res = await fetch("/api/v1/results", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
//           },
//           body: JSON.stringify({
//             studentEmail: r.email,
//             studentId: r.studentId,
//             courseCode,
//             courseTitle,
//             semester,
//             midterm: parseFloat(r.midterm) || 0,
//             final: parseFloat(r.final) || 0,
//             assignment: parseFloat(r.assignment) || 0,
//             ct: parseFloat(r.ct) || 0,
//             classMarks: parseFloat(r.classMarks) || 0,
//           }),
//         });
//         const data = await res.json();
//         if (!res.ok) throw new Error(data.message || "Save failed");
//         ok++;
//       }
//       setMessage(`${ok} student mark(s) saved to database.`);
//       await loadStudents();
//     } catch (e) {
//       setError(e instanceof Error ? e.message : "Save failed");
//     } finally {
//       setSaving(false);
//     }
//   }

//   return (
//     <DashboardShell
//       title="Marks Entry"
//       nav={instructorNav}
//       allowedRoles={["INSTRUCTOR"]}
//     >
//       <p className="text-sm text-slate-500 mb-4">
//         Only <strong className="text-indigo-500">STUDENT</strong> role users
//         (including Google login) who enrolled in the selected course are listed.
//       </p>

//       <div className="mb-6 grid sm:grid-cols-3 gap-3">
//         <div>
//           <label className="block text-xs font-medium text-slate-500 mb-1.5">
//             Course (from enrollments)
//           </label>
//           <select
//             className="input"
//             value={courseCode}
//             onChange={(e) => setCourseCode(e.target.value)}
//           >
//             {courses.map((c) => (
//               <option key={c.code} value={c.code}>
//                 {c.code}
//                 {c.title ? ` — ${c.title}` : ""}
//               </option>
//             ))}
//           </select>
//         </div>
//         <div>
//           <label className="block text-xs font-medium text-slate-500 mb-1.5">
//             Semester
//           </label>
//           <select
//             className="input"
//             value={semester}
//             onChange={(e) => setSemester(e.target.value)}
//           >
//             {SEMESTERS.map((s) => (
//               <option key={s} value={s}>
//                 {s}
//               </option>
//             ))}
//           </select>
//         </div>
//         <div className="flex items-end">
//           <button
//             type="button"
//             onClick={() => {
//               loadCourses();
//               loadStudents();
//             }}
//             className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-white/10 px-4 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-white/5"
//           >
//             <RefreshCw size={15} /> Reload
//           </button>
//         </div>
//       </div>

//       <div className="mb-4 flex flex-wrap gap-2 text-[11px] font-medium">
//         <span className="rounded-full bg-indigo-500/10 text-indigo-600 px-2.5 py-1">
//           Mid /20
//         </span>
//         <span className="rounded-full bg-purple-500/10 text-purple-600 px-2.5 py-1">
//           Final /50
//         </span>
//         <span className="rounded-full bg-emerald-500/10 text-emerald-600 px-2.5 py-1">
//           Assign /10
//         </span>
//         <span className="rounded-full bg-amber-500/10 text-amber-600 px-2.5 py-1">
//           CT /10
//         </span>
//         <span className="rounded-full bg-sky-500/10 text-sky-600 px-2.5 py-1">
//           Class /10
//         </span>
//         <span className="rounded-full bg-slate-500/10 text-slate-600 px-2.5 py-1">
//           Total 100
//         </span>
//       </div>

//       {error && (
//         <p className="mb-3 text-sm text-red-600 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2">
//           {error}
//         </p>
//       )}
//       {message && (
//         <p className="mb-3 text-sm text-emerald-600 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2">
//           {message}
//         </p>
//       )}

//       {loading ? (
//         <div className="py-16 flex justify-center">
//           <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
//         </div>
//       ) : rows.length === 0 ? (
//         <div className="py-14 text-center text-sm text-slate-500 border border-dashed border-slate-200 dark:border-white/10 rounded-2xl">
//           No enrolled STUDENT users for <span className="font-mono text-indigo-500">{courseCode}</span>.
//           <br />
//           Ask students to enroll from their dashboard first.
//         </div>
//       ) : (
//         <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto bg-white dark:bg-white/[0.02]">
//           <table className="w-full text-sm min-w-[900px]">
//             <thead className="bg-slate-50 dark:bg-white/[0.04] text-left text-[11px] uppercase tracking-wide text-slate-500">
//               <tr>
//                 <th className="px-3 py-3">Student (STUDENT role)</th>
//                 <th className="px-2 py-3 text-center">
//                   Mid
//                   <br />
//                   <span className="normal-case opacity-60">/20</span>
//                 </th>
//                 <th className="px-2 py-3 text-center">
//                   Final
//                   <br />
//                   <span className="normal-case opacity-60">/50</span>
//                 </th>
//                 <th className="px-2 py-3 text-center">
//                   Assign
//                   <br />
//                   <span className="normal-case opacity-60">/10</span>
//                 </th>
//                 <th className="px-2 py-3 text-center">
//                   CT
//                   <br />
//                   <span className="normal-case opacity-60">/10</span>
//                 </th>
//                 <th className="px-2 py-3 text-center">
//                   Class
//                   <br />
//                   <span className="normal-case opacity-60">/10</span>
//                 </th>
//                 <th className="px-3 py-3 text-center">Total</th>
//                 <th className="px-3 py-3 text-center">Grade</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-100 dark:divide-white/5">
//               {rows.map((r) => {
//                 const liveTotal =
//                   (parseFloat(r.midterm) || 0) +
//                   (parseFloat(r.final) || 0) +
//                   (parseFloat(r.assignment) || 0) +
//                   (parseFloat(r.ct) || 0) +
//                   (parseFloat(r.classMarks) || 0);
//                 return (
//                   <tr
//                     key={r.email}
//                     className="hover:bg-slate-50/50 dark:hover:bg-white/[0.02]"
//                   >
//                     <td className="px-3 py-2.5">
//                       <p className="font-medium">{r.name}</p>
//                       <p className="text-[11px] text-slate-500 font-mono">
//                         {r.studentId}
//                       </p>
//                       <p className="text-[10px] text-slate-400">{r.email}</p>
//                     </td>
//                     {(
//                       [
//                         ["midterm", 20],
//                         ["final", 50],
//                         ["assignment", 10],
//                         ["ct", 10],
//                         ["classMarks", 10],
//                       ] as const
//                     ).map(([field, max]) => (
//                       <td key={field} className="px-2 py-2.5">
//                         <input
//                           type="number"
//                           min={0}
//                           max={max}
//                           step={0.5}
//                           className="w-16 mx-auto block rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-2 py-1.5 text-center text-sm outline-none focus:ring-2 focus:ring-indigo-500/40"
//                           value={r[field]}
//                           onChange={(e) =>
//                             updateField(r.email, field, e.target.value, max)
//                           }
//                         />
//                       </td>
//                     ))}
//                     <td className="px-3 py-2.5 text-center font-semibold">
//                       {liveTotal.toFixed(1)}
//                     </td>
//                     <td className="px-3 py-2.5 text-center">
//                       {r.grade ? (
//                         <span className="text-xs font-bold text-indigo-600 bg-indigo-500/10 px-2 py-0.5 rounded-full">
//                           {r.grade}
//                         </span>
//                       ) : (
//                         <span className="text-slate-300">—</span>
//                       )}
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       )}

//       <div className="mt-5 flex items-center gap-3">
//         <button
//           type="button"
//           onClick={saveAll}
//           disabled={saving || loading || rows.length === 0}
//           className="btn-primary inline-flex items-center gap-2 text-sm px-5 py-2.5"
//         >
//           {saving ? (
//             <Loader2 size={16} className="animate-spin" />
//           ) : (
//             <Save size={16} />
//           )}
//           {saving ? "Saving…" : "Save all marks to database"}
//         </button>
//       </div>
//     </DashboardShell>
//   );
// }

//D:\university-management-system-frontend\src\app\dashboard\instructor\marks\page.tsx

"use client";

import { useEffect, useMemo, useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useAuthStore } from "@/store/authStore";
import {
  BookOpen,
  ClipboardList,
  Calendar,
  GraduationCap,
  Users,
  Bell,
  UserCircle,
  TrendingUp,
  Building2,
  Loader2,
  Save,
  RefreshCw,
  Filter,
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

const SEMESTERS = [
  "All Semesters",
  "Spring 2026",
  "Fall 2025",
  "Spring 2025",
  "Fall 2024",
];

type EnrolledRow = {
  userId: string;
  name: string;
  email: string;
  studentId: string;
  courseCode: string;
  courseTitle: string | null;
  role: string;
};

type MarkFields = {
  midterm: string;
  final: string;
  assignment: string;
  ct: string;
  classMarks: string;
  grade?: string;
  total?: number;
};

function clamp(v: string, max: number) {
  if (v === "") return "";
  const n = parseFloat(v);
  if (Number.isNaN(n)) return "";
  return String(Math.min(max, Math.max(0, n)));
}

function rowKey(email: string, courseCode: string) {
  return `${email}::${courseCode}`;
}

export default function InstructorMarksPage() {
  const { accessToken } = useAuthStore();

  const [courseFilter, setCourseFilter] = useState("ALL");
  const [semester, setSemester] = useState("Spring 2026");
  const [studentFilter, setStudentFilter] = useState("ALL");

  const [enrolled, setEnrolled] = useState<EnrolledRow[]>([]);
  const [courseOptions, setCourseOptions] = useState<
    { courseCode: string; courseTitle: string | null }[]
  >([]);
  const [marks, setMarks] = useState<Record<string, MarkFields>>({});

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadData() {
    setLoading(true);
    setError("");
    setMessage("");
    try {
      const qs =
        courseFilter !== "ALL"
          ? `?courseCode=${encodeURIComponent(courseFilter)}`
          : "";

      const [enrollRes, resultRes] = await Promise.all([
        fetch(`/api/v1/students/enrolled${qs}`),
        fetch(
          `/api/v1/results${
            courseFilter !== "ALL"
              ? `?courseCode=${encodeURIComponent(courseFilter)}`
              : ""
          }`,
          {
            headers: accessToken
              ? { Authorization: `Bearer ${accessToken}` }
              : {},
          }
        ),
      ]);

      const enrollJson = await enrollRes.json();
      if (!enrollRes.ok) {
        throw new Error(enrollJson.message || "Failed to load enrolled students");
      }

      const list: EnrolledRow[] = enrollJson.data || [];
      setEnrolled(list);
      setCourseOptions(enrollJson.courses || []);

      const resultJson = resultRes.ok ? await resultRes.json() : { data: [] };
      const existing: Array<{
        email: string;
        courseCode: string;
        semester: string;
        midterm: number;
        final: number;
        assignment: number;
        ct: number;
        classMarks: number;
        total: number;
        grade: string | null;
      }> = resultJson.data || [];

      const map: Record<string, MarkFields> = {};
      for (const e of list) {
        const key = rowKey(e.email, e.courseCode);
        const found = existing.find(
          (r) =>
            r.email === e.email &&
            r.courseCode === e.courseCode &&
            (semester === "All Semesters" || r.semester === semester)
        );
        map[key] = found
          ? {
              midterm: String(found.midterm),
              final: String(found.final),
              assignment: String(found.assignment),
              ct: String(found.ct),
              classMarks: String(found.classMarks),
              total: found.total,
              grade: found.grade || undefined,
            }
          : {
              midterm: "",
              final: "",
              assignment: "",
              ct: "",
              classMarks: "",
            };
      }
      setMarks(map);
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : "Failed to load data");
      setEnrolled([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseFilter, semester]);

  const studentOptions = useMemo(() => {
    const map = new Map<string, { email: string; name: string; studentId: string }>();
    for (const e of enrolled) {
      if (!map.has(e.email)) {
        map.set(e.email, {
          email: e.email,
          name: e.name,
          studentId: e.studentId,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
  }, [enrolled]);

  const visibleRows = useMemo(() => {
    return enrolled.filter((e) => {
      if (studentFilter !== "ALL" && e.email !== studentFilter) return false;
      if (courseFilter !== "ALL" && e.courseCode !== courseFilter) return false;
      return true;
    });
  }, [enrolled, studentFilter, courseFilter]);

  function updateField(
    email: string,
    courseCode: string,
    field: keyof MarkFields,
    value: string,
    max?: number
  ) {
    const key = rowKey(email, courseCode);
    setMarks((prev) => ({
      ...prev,
      [key]: {
        ...(prev[key] || {
          midterm: "",
          final: "",
          assignment: "",
          ct: "",
          classMarks: "",
        }),
        [field]: max != null ? clamp(value, max) : value,
      },
    }));
  }

  async function saveAll() {
    if (semester === "All Semesters") {
      setError("Please select a specific semester before saving marks.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");
    try {
      let ok = 0;
      for (const e of visibleRows) {
        const key = rowKey(e.email, e.courseCode);
        const m = marks[key];
        if (!m) continue;

        const empty =
          !m.midterm && !m.final && !m.assignment && !m.ct && !m.classMarks;
        if (empty) continue;

        const res = await fetch("/api/v1/results", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
          },
          body: JSON.stringify({
            studentEmail: e.email,
            studentId: e.studentId,
            courseCode: e.courseCode,
            courseTitle: e.courseTitle || e.courseCode,
            semester,
            midterm: parseFloat(m.midterm) || 0,
            final: parseFloat(m.final) || 0,
            assignment: parseFloat(m.assignment) || 0,
            ct: parseFloat(m.ct) || 0,
            classMarks: parseFloat(m.classMarks) || 0,
          }),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Save failed");
        ok++;
      }

      setMessage(`${ok} student mark(s) saved to database.`);
      await loadData();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <DashboardShell
      title="Marks Entry"
      nav={instructorNav}
      allowedRoles={["INSTRUCTOR"]}
    >
      {/* Filters */}
      <div className="mb-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-4">
        <div className="flex items-center gap-2 mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
          <Filter size={14} />
          Filters — only STUDENT role (enrolled courses)
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              Course
            </label>
            <select
              className="input"
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
            >
              <option value="ALL">All courses</option>
              {courseOptions.map((c) => (
                <option key={c.courseCode} value={c.courseCode}>
                  {c.courseCode}
                  {c.courseTitle ? ` — ${c.courseTitle}` : ""}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              Semester
            </label>
            <select
              className="input"
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
            >
              {SEMESTERS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              Student (STUDENT role)
            </label>
            <select
              className="input"
              value={studentFilter}
              onChange={(e) => setStudentFilter(e.target.value)}
            >
              <option value="ALL">All students</option>
              {studentOptions.map((s) => (
                <option key={s.email} value={s.email}>
                  {s.name} ({s.studentId})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="button"
              onClick={loadData}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-white/10 px-4 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-white/5 w-full justify-center"
            >
              <RefreshCw size={15} />
              Reload
            </button>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mb-4 flex flex-wrap gap-2 text-[11px] font-medium">
        <span className="rounded-full bg-indigo-500/10 text-indigo-600 px-2.5 py-1">
          Mid /20
        </span>
        <span className="rounded-full bg-purple-500/10 text-purple-600 px-2.5 py-1">
          Final /50
        </span>
        <span className="rounded-full bg-emerald-500/10 text-emerald-600 px-2.5 py-1">
          Assign /10
        </span>
        <span className="rounded-full bg-amber-500/10 text-amber-600 px-2.5 py-1">
          CT /10
        </span>
        <span className="rounded-full bg-sky-500/10 text-sky-600 px-2.5 py-1">
          Class /10
        </span>
        <span className="rounded-full bg-slate-500/10 text-slate-600 px-2.5 py-1">
          Total 100
        </span>
      </div>

      {error && (
        <p className="mb-3 text-sm text-red-600 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2">
          {error}
        </p>
      )}
      {message && (
        <p className="mb-3 text-sm text-emerald-600 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2">
          {message}
        </p>
      )}

      {loading ? (
        <div className="py-16 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
        </div>
      ) : visibleRows.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 dark:border-white/10 py-14 text-center">
          <Users className="h-10 w-10 text-slate-300 mx-auto mb-3" />
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            No enrolled STUDENT found
          </p>
          <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
            Students must enroll in a course first (Student → Enrollment). Only
            users with role <strong>STUDENT</strong> appear here.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto bg-white dark:bg-white/[0.02]">
          <table className="w-full text-sm min-w-[980px]">
            <thead className="bg-slate-50 dark:bg-white/[0.04] text-left text-[11px] uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-3 py-3">Student</th>
                <th className="px-3 py-3">Course</th>
                <th className="px-2 py-3 text-center">
                  Mid
                  <br />
                  <span className="normal-case opacity-60">/20</span>
                </th>
                <th className="px-2 py-3 text-center">
                  Final
                  <br />
                  <span className="normal-case opacity-60">/50</span>
                </th>
                <th className="px-2 py-3 text-center">
                  Assign
                  <br />
                  <span className="normal-case opacity-60">/10</span>
                </th>
                <th className="px-2 py-3 text-center">
                  CT
                  <br />
                  <span className="normal-case opacity-60">/10</span>
                </th>
                <th className="px-2 py-3 text-center">
                  Class
                  <br />
                  <span className="normal-case opacity-60">/10</span>
                </th>
                <th className="px-3 py-3 text-center">Total</th>
                <th className="px-3 py-3 text-center">Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {visibleRows.map((e) => {
                const key = rowKey(e.email, e.courseCode);
                const m = marks[key] || {
                  midterm: "",
                  final: "",
                  assignment: "",
                  ct: "",
                  classMarks: "",
                };
                const liveTotal =
                  (parseFloat(m.midterm) || 0) +
                  (parseFloat(m.final) || 0) +
                  (parseFloat(m.assignment) || 0) +
                  (parseFloat(m.ct) || 0) +
                  (parseFloat(m.classMarks) || 0);

                return (
                  <tr
                    key={key}
                    className="hover:bg-slate-50/50 dark:hover:bg-white/[0.02]"
                  >
                    <td className="px-3 py-2.5">
                      <p className="font-medium">{e.name}</p>
                      <p className="text-[11px] text-slate-500 font-mono">
                        {e.studentId}
                      </p>
                      <p className="text-[10px] text-slate-400">{e.email}</p>
                      <span className="text-[9px] uppercase font-semibold text-emerald-600 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                        STUDENT
                      </span>
                    </td>
                    <td className="px-3 py-2.5">
                      <p className="font-mono text-xs text-indigo-500">
                        {e.courseCode}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {e.courseTitle || "—"}
                      </p>
                    </td>
                    {(
                      [
                        ["midterm", 20],
                        ["final", 50],
                        ["assignment", 10],
                        ["ct", 10],
                        ["classMarks", 10],
                      ] as const
                    ).map(([field, max]) => (
                      <td key={field} className="px-2 py-2.5">
                        <input
                          type="number"
                          min={0}
                          max={max}
                          step={0.5}
                          className="w-16 mx-auto block rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-2 py-1.5 text-center text-sm outline-none focus:ring-2 focus:ring-indigo-500/40"
                          value={m[field]}
                          onChange={(ev) =>
                            updateField(
                              e.email,
                              e.courseCode,
                              field,
                              ev.target.value,
                              max
                            )
                          }
                        />
                      </td>
                    ))}
                    <td className="px-3 py-2.5 text-center font-semibold">
                      {liveTotal.toFixed(1)}
                    </td>
                    <td className="px-3 py-2.5 text-center">
                      {m.grade ? (
                        <span className="text-xs font-bold text-indigo-600 bg-indigo-500/10 px-2 py-0.5 rounded-full">
                          {m.grade}
                        </span>
                      ) : (
                        <span className="text-slate-300">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={saveAll}
          disabled={saving || loading || visibleRows.length === 0}
          className="btn-primary inline-flex items-center gap-2 text-sm px-5 py-2.5"
        >
          {saving ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Save size={16} />
          )}
          {saving ? "Saving…" : "Save marks to database"}
        </button>
        <p className="text-xs text-slate-500">
          Showing {visibleRows.length} enrollment row(s). Empty rows are skipped
          on save.
        </p>
      </div>
    </DashboardShell>
  );
}