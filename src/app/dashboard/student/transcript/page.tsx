

// // // // //D:\university-management-system-frontend\src\app\dashboard\student\transcript\page.tsx
// // // // "use client";

// // // // import { DashboardShell } from "@/components/layout/DashboardShell";
// // // // import {
// // // //   BookOpen, ClipboardList, Calendar, GraduationCap,
// // // //   FileText, Wallet, Bell, UserCircle, TrendingUp,
// // // // } from "lucide-react";

// // // // const studentNav = [
// // // //   { href: "/dashboard/student", label: "Overview", icon: <TrendingUp size={15} /> },
// // // //   { href: "/dashboard/student/courses", label: "My Courses", icon: <BookOpen size={15} /> },
// // // //   { href: "/dashboard/student/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
// // // //   { href: "/dashboard/student/attendance", label: "Attendance", icon: <Calendar size={15} /> },
// // // //   { href: "/dashboard/student/results", label: "Results", icon: <GraduationCap size={15} /> },
// // // //   { href: "/dashboard/student/transcript", label: "Transcript", icon: <FileText size={15} /> },
// // // //   { href: "/dashboard/student/fees", label: "Fees & Payments", icon: <Wallet size={15} /> },
// // // //   { href: "/dashboard/student/notices", label: "Notices", icon: <Bell size={15} /> },
// // // //   { href: "/dashboard/student/profile", label: "Profile", icon: <UserCircle size={15} /> },
// // // // ];

// // // // export default function StudentTranscriptPage() {
// // // //   return (
// // // //     <DashboardShell title="Transcript" nav={studentNav} allowedRoles={["STUDENT"]}>
// // // //       <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6 max-w-2xl">
// // // //         <h2 className="text-lg font-semibold mb-1">Official Transcript (Preview)</h2>
// // // //         <p className="text-sm text-slate-500 mb-6">
// // // //           Full academic record. Request sealed copy from Registrar when needed.
// // // //         </p>
// // // //         <div className="space-y-2 text-sm">
// // // //           <div className="flex justify-between border-b border-slate-100 dark:border-white/5 py-2">
// // // //             <span className="text-slate-500">Student ID</span>
// // // //             <span className="font-medium">2024-001</span>
// // // //           </div>
// // // //           <div className="flex justify-between border-b border-slate-100 dark:border-white/5 py-2">
// // // //             <span className="text-slate-500">Program</span>
// // // //             <span className="font-medium">B.Sc. in CSE</span>
// // // //           </div>
// // // //           <div className="flex justify-between border-b border-slate-100 dark:border-white/5 py-2">
// // // //             <span className="text-slate-500">CGPA</span>
// // // //             <span className="font-medium text-indigo-500">3.65 / 4.00</span>
// // // //           </div>
// // // //           <div className="flex justify-between py-2">
// // // //             <span className="text-slate-500">Credits completed</span>
// // // //             <span className="font-medium">78</span>
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     </DashboardShell>
// // // //   );
// // // // }

// // // //D:\university-management-system-frontend\src\app\dashboard\student\transcript\page.tsx

// // // "use client";

// // // import { useState } from "react";
// // // import { DashboardShell } from "@/components/layout/DashboardShell";
// // // import { useAuthStore } from "@/store/authStore";
// // // import {
// // //   BookOpen,
// // //   ClipboardList,
// // //   Calendar,
// // //   GraduationCap,
// // //   FileText,
// // //   Wallet,
// // //   Bell,
// // //   UserCircle,
// // //   TrendingUp,
// // //   Download,
// // //   Loader2,
// // //   Printer,
// // // } from "lucide-react";

// // // const studentNav = [
// // //   { href: "/dashboard/student", label: "Overview", icon: <TrendingUp size={15} /> },
// // //   { href: "/dashboard/student/courses", label: "My Courses", icon: <BookOpen size={15} /> },
// // //   { href: "/dashboard/student/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
// // //   { href: "/dashboard/student/attendance", label: "Attendance", icon: <Calendar size={15} /> },
// // //   { href: "/dashboard/student/results", label: "Results", icon: <GraduationCap size={15} /> },
// // //   { href: "/dashboard/student/transcript", label: "Transcript", icon: <FileText size={15} /> },
// // //   { href: "/dashboard/student/fees", label: "Fees & Payments", icon: <Wallet size={15} /> },
// // //   { href: "/dashboard/student/notices", label: "Notices", icon: <Bell size={15} /> },
// // //   { href: "/dashboard/student/profile", label: "Profile", icon: <UserCircle size={15} /> },
// // // ];

// // // type CourseRow = {
// // //   code: string;
// // //   title: string;
// // //   credit: number;
// // //   grade: string;
// // //   point: number;
// // //   semester: string;
// // // };

// // // const COURSES: CourseRow[] = [
// // //   { code: "CSE-110", title: "Introduction to Programming", credit: 3, grade: "A", point: 4.0, semester: "Spring 2024" },
// // //   { code: "MAT-110", title: "Calculus I", credit: 3, grade: "A-", point: 3.7, semester: "Spring 2024" },
// // //   { code: "ENG-101", title: "English Composition", credit: 2, grade: "B+", point: 3.3, semester: "Spring 2024" },
// // //   { code: "CSE-210", title: "Data Structures", credit: 3, grade: "A", point: 4.0, semester: "Fall 2024" },
// // //   { code: "CSE-220", title: "Object Oriented Programming", credit: 3, grade: "A-", point: 3.7, semester: "Fall 2024" },
// // //   { code: "MAT-120", title: "Calculus II", credit: 3, grade: "B+", point: 3.3, semester: "Fall 2024" },
// // //   { code: "CSE-310", title: "Database Systems", credit: 3, grade: "A", point: 4.0, semester: "Spring 2025" },
// // //   { code: "CSE-320", title: "Software Engineering", credit: 3, grade: "A-", point: 3.7, semester: "Spring 2025" },
// // // ];

// // // const CGPA = 3.65;
// // // const CREDITS = 78;
// // // const STUDENT_ID = "2024-001";
// // // const PROGRAM = "B.Sc. in Computer Science & Engineering";

// // // export default function StudentTranscriptPage() {
// // //   const user = useAuthStore((s) => s.user);
// // //   const [downloading, setDownloading] = useState(false);

// // //   async function downloadPdf() {
// // //     setDownloading(true);
// // //     try {
// // //       const { jsPDF } = await import("jspdf");
// // //       const doc = new jsPDF({ unit: "mm", format: "a4" });
// // //       const pageW = doc.internal.pageSize.getWidth();
// // //       let y = 18;

// // //       // Header
// // //       doc.setFont("helvetica", "bold");
// // //       doc.setFontSize(16);
// // //       doc.text("UniPortal University", pageW / 2, y, { align: "center" });
// // //       y += 7;
// // //       doc.setFontSize(11);
// // //       doc.setFont("helvetica", "normal");
// // //       doc.text("Official Academic Transcript", pageW / 2, y, { align: "center" });
// // //       y += 5;
// // //       doc.setFontSize(9);
// // //       doc.setTextColor(100);
// // //       doc.text("Dhaka, Bangladesh", pageW / 2, y, { align: "center" });
// // //       doc.setTextColor(0);
// // //       y += 8;

// // //       // Line
// // //       doc.setDrawColor(80, 80, 180);
// // //       doc.setLineWidth(0.4);
// // //       doc.line(14, y, pageW - 14, y);
// // //       y += 10;

// // //       // Student info
// // //       doc.setFontSize(10);
// // //       doc.setFont("helvetica", "bold");
// // //       doc.text("Student Information", 14, y);
// // //       y += 7;
// // //       doc.setFont("helvetica", "normal");
// // //       doc.setFontSize(9);

// // //       const info = [
// // //         ["Name", user?.name || "Demo Student"],
// // //         ["Student ID", STUDENT_ID],
// // //         ["Email", user?.email || "student@university.edu"],
// // //         ["Program", PROGRAM],
// // //         ["Credits Completed", String(CREDITS)],
// // //         ["CGPA", `${CGPA.toFixed(2)} / 4.00`],
// // //         ["Issued On", new Date().toLocaleDateString("en-GB")],
// // //       ];

// // //       info.forEach(([label, value]) => {
// // //         doc.setFont("helvetica", "normal");
// // //         doc.setTextColor(90);
// // //         doc.text(`${label}:`, 14, y);
// // //         doc.setTextColor(0);
// // //         doc.setFont("helvetica", "bold");
// // //         doc.text(String(value), 55, y);
// // //         y += 6;
// // //       });

// // //       y += 4;
// // //       doc.setDrawColor(200);
// // //       doc.setLineWidth(0.2);
// // //       doc.line(14, y, pageW - 14, y);
// // //       y += 8;

// // //       // Course table header
// // //       doc.setFont("helvetica", "bold");
// // //       doc.setFontSize(10);
// // //       doc.setTextColor(0);
// // //       doc.text("Course Record", 14, y);
// // //       y += 7;

// // //       doc.setFontSize(8);
// // //       doc.setFillColor(79, 70, 229); // indigo
// // //       doc.rect(14, y - 4, pageW - 28, 7, "F");
// // //       doc.setTextColor(255);
// // //       doc.text("Code", 16, y);
// // //       doc.text("Course Title", 40, y);
// // //       doc.text("Cr.", 120, y);
// // //       doc.text("Grade", 135, y);
// // //       doc.text("Point", 155, y);
// // //       doc.text("Semester", 172, y);
// // //       y += 6;
// // //       doc.setTextColor(0);

// // //       doc.setFont("helvetica", "normal");
// // //       COURSES.forEach((c, i) => {
// // //         if (y > 270) {
// // //           doc.addPage();
// // //           y = 20;
// // //         }
// // //         if (i % 2 === 0) {
// // //           doc.setFillColor(248, 250, 252);
// // //           doc.rect(14, y - 4, pageW - 28, 6.5, "F");
// // //         }
// // //         doc.text(c.code, 16, y);
// // //         doc.text(c.title.substring(0, 42), 40, y);
// // //         doc.text(String(c.credit), 122, y);
// // //         doc.text(c.grade, 137, y);
// // //         doc.text(c.point.toFixed(1), 157, y);
// // //         doc.text(c.semester, 172, y);
// // //         y += 6.5;
// // //       });

// // //       y += 8;
// // //       doc.setDrawColor(80, 80, 180);
// // //       doc.setLineWidth(0.3);
// // //       doc.line(14, y, pageW - 14, y);
// // //       y += 8;

// // //       doc.setFont("helvetica", "bold");
// // //       doc.setFontSize(10);
// // //       doc.text(`Cumulative GPA: ${CGPA.toFixed(2)} / 4.00`, 14, y);
// // //       y += 6;
// // //       doc.setFont("helvetica", "normal");
// // //       doc.setFontSize(8);
// // //       doc.setTextColor(100);
// // //       doc.text(
// // //         "This is a system-generated transcript preview. For sealed official copy, contact the Registrar Office.",
// // //         14,
// // //         y,
// // //         { maxWidth: pageW - 28 }
// // //       );
// // //       y += 12;
// // //       doc.setTextColor(0);
// // //       doc.text("_________________________", 14, y);
// // //       y += 5;
// // //       doc.setFontSize(8);
// // //       doc.text("Registrar / Authorized Signature", 14, y);

// // //       // Footer
// // //       doc.setFontSize(7);
// // //       doc.setTextColor(150);
// // //       doc.text(
// // //         `Generated by UniPortal • ${new Date().toISOString()}`,
// // //         pageW / 2,
// // //         290,
// // //         { align: "center" }
// // //       );

// // //       const fileName = `Transcript_${STUDENT_ID}_${user?.name?.replace(/\s+/g, "_") || "Student"}.pdf`;
// // //       doc.save(fileName);
// // //     } catch (err) {
// // //       console.error(err);
// // //       alert("Could not generate PDF. Make sure jspdf is installed: npm install jspdf");
// // //     } finally {
// // //       setDownloading(false);
// // //     }
// // //   }

// // //   function printTranscript() {
// // //     window.print();
// // //   }

// // //   return (
// // //     <DashboardShell title="Transcript" nav={studentNav} allowedRoles={["STUDENT"]}>
// // //       {/* Actions */}
// // //       <div className="flex flex-wrap gap-3 mb-6 print:hidden">
        
// // //       </div>

// // //       {/* Preview card */}
// // //       <div
// // //         id="transcript-preview"
// // //         className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6 sm:p-8 max-w-3xl"
// // //       >
// // //         <div className="text-center mb-6 pb-4 border-b border-slate-100 dark:border-white/10">
// // //           <h2 className="text-xl font-bold tracking-tight">UniPortal University</h2>
// // //           <p className="text-sm text-slate-500 mt-1">Official Academic Transcript</p>
// // //           <p className="text-xs text-slate-400 mt-0.5">Dhaka, Bangladesh</p>
// // //         </div>

// // //         <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm mb-6">
// // //           <div className="flex justify-between sm:block border-b border-slate-50 dark:border-white/5 py-2 sm:border-0 sm:py-1">
// // //             <span className="text-slate-500">Name</span>
// // //             <p className="font-medium sm:mt-0.5">{user?.name || "Demo Student"}</p>
// // //           </div>
// // //           <div className="flex justify-between sm:block border-b border-slate-50 dark:border-white/5 py-2 sm:border-0 sm:py-1">
// // //             <span className="text-slate-500">Student ID</span>
// // //             <p className="font-medium sm:mt-0.5">{STUDENT_ID}</p>
// // //           </div>
// // //           <div className="flex justify-between sm:block border-b border-slate-50 dark:border-white/5 py-2 sm:border-0 sm:py-1">
// // //             <span className="text-slate-500">Program</span>
// // //             <p className="font-medium sm:mt-0.5">{PROGRAM}</p>
// // //           </div>
// // //           <div className="flex justify-between sm:block border-b border-slate-50 dark:border-white/5 py-2 sm:border-0 sm:py-1">
// // //             <span className="text-slate-500">CGPA</span>
// // //             <p className="font-medium text-indigo-600 dark:text-indigo-400 sm:mt-0.5">
// // //               {CGPA.toFixed(2)} / 4.00
// // //             </p>
// // //           </div>
// // //           <div className="flex justify-between sm:block py-2 sm:py-1">
// // //             <span className="text-slate-500">Credits completed</span>
// // //             <p className="font-medium sm:mt-0.5">{CREDITS}</p>
// // //           </div>
// // //         </div>

// // //         <div className="overflow-x-auto rounded-xl border border-slate-100 dark:border-white/10">
// // //           <table className="w-full text-sm">
// // //             <thead className="bg-slate-50 dark:bg-white/[0.04] text-left text-[11px] uppercase tracking-wide text-slate-500">
// // //               <tr>
// // //                 <th className="px-3 py-2.5">Code</th>
// // //                 <th className="px-3 py-2.5">Course</th>
// // //                 <th className="px-3 py-2.5">Cr.</th>
// // //                 <th className="px-3 py-2.5">Grade</th>
// // //                 <th className="px-3 py-2.5">Point</th>
// // //                 <th className="px-3 py-2.5">Semester</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody className="divide-y divide-slate-100 dark:divide-white/5">
// // //               {COURSES.map((c) => (
// // //                 <tr key={c.code + c.semester}>
// // //                   <td className="px-3 py-2 font-mono text-indigo-500 text-xs">{c.code}</td>
// // //                   <td className="px-3 py-2">{c.title}</td>
// // //                   <td className="px-3 py-2">{c.credit}</td>
// // //                   <td className="px-3 py-2 font-semibold">{c.grade}</td>
// // //                   <td className="px-3 py-2">{c.point.toFixed(1)}</td>
// // //                   <td className="px-3 py-2 text-xs text-slate-500">{c.semester}</td>
// // //                 </tr>
// // //               ))}
// // //             </tbody>
// // //           </table>
// // //         </div>

// // //         {/* <p className="mt-6 text-[11px] text-slate-400 leading-relaxed">
// // //           This is a system-generated transcript preview. For a sealed official copy,
// // //           please contact the Registrar Office. Generated on{" "}
// // //           {new Date().toLocaleDateString("en-GB")}.
// // //         </p> */}
// // //          <button
// // //           type="button"
// // //           onClick={downloadPdf}
// // //           disabled={downloading}
// // //           className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold px-5 py-2.5 transition-colors"
// // //         >
// // //           {downloading ? (
// // //             <Loader2 size={16} className="animate-spin" />
// // //           ) : (
// // //             <Download size={16} />
// // //           )}
// // //           {downloading ? "Generating PDF…" : "Download PDF"}
// // //         </button>
// // //       </div>
// // //     </DashboardShell>
// // //   );
// // // }

// // // state
// // //D:\university-management-system-frontend\src\app\dashboard\student\transcript\page.tsx
// // "use client";

// // import { useState, useEffect } from "react";
// // import { useAuthStore } from "@/store/authStore";
// // const [courses, setCourses] = useState<CourseRow[]>([]);
// // const [cgpa, setCgpa] = useState(0);
// // const [credits, setCredits] = useState(0);

// // useEffect(() => {
// //   if (!isHydrated) return;
// //   (async () => {
// //     const res = await fetch("/api/v1/results", {
// //       headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
// //     });
// //     const json = await res.json();
// //     const list = (json.data || []) as Array<{
// //       courseCode: string;
// //       courseTitle: string | null;
// //       grade: string | null;
// //       gradePoint: number | null;
// //       semester: string;
// //       total: number;
// //     }>;
// //     const mapped = list.map((r) => ({
// //       code: r.courseCode,
// //       title: r.courseTitle || r.courseCode,
// //       credit: 3,
// //       grade: r.grade || "—",
// //       point: r.gradePoint || 0,
// //       semester: r.semester,
// //     }));
// //     setCourses(mapped);
// //     const pts = mapped.filter((c) => c.grade !== "F" && c.grade !== "—");
// //     setCgpa(pts.length ? pts.reduce((s, c) => s + c.point, 0) / pts.length : 0);
// //     setCredits(mapped.length * 3);
// //   })();
// // }, [isHydrated, accessToken]);


// //D:\university-management-system-frontend\src\app\dashboard\student\transcript\page.tsx

// "use client";

// import { useEffect, useMemo, useState } from "react";
// import { DashboardShell } from "@/components/layout/DashboardShell";
// import { useAuthStore } from "@/store/authStore";
// import {
//   BookOpen,
//   ClipboardList,
//   Calendar,
//   GraduationCap,
//   FileText,
//   Wallet,
//   Bell,
//   UserCircle,
//   TrendingUp,
//   Loader2,
//   Download,
//   Printer,
// } from "lucide-react";

// // Student dashboard navigation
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

// // Result data type
// type ResultRow = {
//   id?: string;
//   courseCode: string;
//   courseTitle: string | null;
//   semester: string;
//   midterm?: number;
//   final?: number;
//   assignment?: number;
//   ct?: number;
//   classMarks?: number;
//   total: number;
//   grade: string | null;
//   gradePoint: number | null;
//   credit?: number;
// };

// // Transcript course type
// type CourseRow = {
//   id: string;
//   code: string;
//   title: string;
//   credit: number;
//   grade: string;
//   point: number;
//   semester: string;
//   total: number;
// };

// export default function StudentTranscriptPage() {
//   // Authentication store
//   const { accessToken, isHydrated } = useAuthStore();

//   // All hooks must be inside this component
//   const [courses, setCourses] = useState<CourseRow[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // Load student's published results
//   useEffect(() => {
//     if (!isHydrated) return;

//     const controller = new AbortController();

//     async function loadTranscript() {
//       setLoading(true);
//       setError("");

//       try {
//         const res = await fetch("/api/v1/results", {
//           method: "GET",
//           headers: {
//             ...(accessToken
//               ? { Authorization: `Bearer ${accessToken}` }
//               : {}),
//           },
//           signal: controller.signal,
//         });

//         const json = await res.json();

//         if (!res.ok) {
//           throw new Error(
//             json.message || "Unable to load student transcript."
//           );
//         }

//         const list: ResultRow[] = Array.isArray(json.data)
//           ? json.data
//           : [];

//         const mapped: CourseRow[] = list.map((r, index) => ({
//           id: r.id || `${r.courseCode}-${r.semester}-${index}`,
//           code: r.courseCode,
//           title: r.courseTitle || r.courseCode,
//           credit: Number(r.credit) > 0 ? Number(r.credit) : 3,
//           grade: r.grade || "—",
//           point: Number(r.gradePoint) || 0,
//           semester: r.semester,
//           total: Number(r.total) || 0,
//         }));

//         setCourses(mapped);
//       } catch (err) {
//         if (err instanceof Error && err.name === "AbortError") return;

//         console.error("Transcript loading error:", err);

//         setError(
//           err instanceof Error
//             ? err.message
//             : "Something went wrong while loading transcript."
//         );
//       } finally {
//         if (!controller.signal.aborted) {
//           setLoading(false);
//         }
//       }
//     }

//     loadTranscript();

//     return () => controller.abort();
//   }, [isHydrated, accessToken]);

//   // CGPA and credit calculations
//   const { cgpa, totalCredits, earnedCredits } = useMemo(() => {
//     const passedCourses = courses.filter(
//       (course) =>
//         course.grade !== "F" &&
//         course.grade !== "—" &&
//         course.grade !== ""
//     );

//     const attemptedCredits = courses.reduce(
//       (sum, course) => sum + course.credit,
//       0
//     );

//     const passedCredits = passedCourses.reduce(
//       (sum, course) => sum + course.credit,
//       0
//     );

//     const totalGradePoints = passedCourses.reduce(
//       (sum, course) => sum + course.point * course.credit,
//       0
//     );

//     const calculatedCGPA =
//       passedCredits > 0
//         ? totalGradePoints / passedCredits
//         : 0;

//     return {
//       cgpa: calculatedCGPA,
//       totalCredits: attemptedCredits,
//       earnedCredits: passedCredits,
//     };
//   }, [courses]);

//   // Group courses by semester
//   const semesterGroups = useMemo(() => {
//     const groups: Record<string, CourseRow[]> = {};

//     courses.forEach((course) => {
//       if (!groups[course.semester]) {
//         groups[course.semester] = [];
//       }

//       groups[course.semester].push(course);
//     });

//     return Object.entries(groups);
//   }, [courses]);

//   // Print / Save as PDF
//   function downloadTranscript() {
//     window.print();
//   }

//   return (
//     <DashboardShell
//       title="Academic Transcript"
//       nav={studentNav}
//       allowedRoles={["STUDENT"]}
//     >
//       <div className="space-y-6">

//         {/* Header */}
//         <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
//           <div>
//             <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
//               Academic Transcript
//             </h1>
//             <p className="text-sm text-slate-500 mt-1">
//               Your complete academic performance and results.
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={downloadTranscript}
//             disabled={loading || courses.length === 0}
//             className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             <Download size={17} />
//             Download Transcript PDF
//           </button>
//         </div>

//         {/* Print Header */}
//         <div className="hidden print:block text-center border-b pb-5">
//           <h1 className="text-2xl font-bold">
//             UNIVERSITY ACADEMIC TRANSCRIPT
//           </h1>
//           <p className="text-sm mt-2">
//             Official Student Academic Performance Record
//           </p>
//         </div>

//         {/* Loading */}
//         {loading && (
//           <div className="py-20 flex flex-col items-center justify-center">
//             <Loader2 className="h-9 w-9 animate-spin text-indigo-600" />
//             <p className="text-sm text-slate-500 mt-3">
//               Loading your academic transcript...
//             </p>
//           </div>
//         )}

//         {/* Error */}
//         {!loading && error && (
//           <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-5">
//             <p className="text-sm font-semibold text-red-600">
//               Failed to load transcript
//             </p>
//             <p className="text-sm text-red-500 mt-2">{error}</p>

//             <button
//               onClick={() => window.location.reload()}
//               className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm text-white"
//             >
//               Try Again
//             </button>
//           </div>
//         )}

//         {/* Empty State */}
//         {!loading && !error && courses.length === 0 && (
//           <div className="rounded-2xl border border-dashed border-slate-300 dark:border-white/10 py-16 text-center">
//             <FileText className="mx-auto h-12 w-12 text-slate-300" />

//             <h3 className="mt-4 text-lg font-semibold text-slate-700 dark:text-white">
//               No Transcript Available
//             </h3>

//             <p className="mt-2 text-sm text-slate-500">
//               Your instructors have not published any results yet.
//             </p>
//           </div>
//         )}

//         {/* Transcript Content */}
//         {!loading && !error && courses.length > 0 && (
//           <div id="transcript-content" className="space-y-6">

//             {/* Summary */}
//             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//               <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-5">
//                 <p className="text-sm text-slate-500">
//                   Current CGPA
//                 </p>

//                 <h2 className="text-3xl font-bold text-indigo-600 mt-2">
//                   {cgpa.toFixed(2)}
//                 </h2>

//                 <p className="text-xs text-slate-500 mt-1">
//                   Out of 4.00
//                 </p>
//               </div>

//               <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">
//                 <p className="text-sm text-slate-500">
//                   Earned Credits
//                 </p>

//                 <h2 className="text-3xl font-bold text-emerald-600 mt-2">
//                   {earnedCredits}
//                 </h2>

//                 <p className="text-xs text-slate-500 mt-1">
//                   Successfully completed credits
//                 </p>
//               </div>

//               <div className="rounded-2xl border border-purple-500/20 bg-purple-500/5 p-5">
//                 <p className="text-sm text-slate-500">
//                   Total Credits
//                 </p>

//                 <h2 className="text-3xl font-bold text-purple-600 mt-2">
//                   {totalCredits}
//                 </h2>

//                 <p className="text-xs text-slate-500 mt-1">
//                   Attempted credits
//                 </p>
//               </div>
//             </div>

//             {/* Transcript Table */}
//             <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden bg-white dark:bg-white/[0.02]">

//               <div className="border-b border-slate-200 dark:border-white/10 p-5">
//                 <h2 className="font-bold text-lg text-slate-800 dark:text-white">
//                   Academic Results
//                 </h2>

//                 <p className="text-xs text-slate-500 mt-1">
//                   Published course results grouped by semester
//                 </p>
//               </div>

//               {semesterGroups.map(([semester, rows]) => (
//                 <div key={semester} className="border-b last:border-0 border-slate-200 dark:border-white/10">

//                   <div className="bg-slate-50 dark:bg-white/[0.04] px-5 py-3">
//                     <h3 className="font-semibold text-sm text-indigo-600">
//                       {semester}
//                     </h3>
//                   </div>

//                   <div className="overflow-x-auto">
//                     <table className="w-full text-sm min-w-[650px]">

//                       <thead className="text-xs text-slate-500 uppercase">
//                         <tr>
//                           <th className="px-4 py-3 text-left">Course Code</th>
//                           <th className="px-4 py-3 text-left">Course Title</th>
//                           <th className="px-3 py-3 text-center">Credit</th>
//                           <th className="px-3 py-3 text-center">Total</th>
//                           <th className="px-3 py-3 text-center">Grade</th>
//                           <th className="px-3 py-3 text-center">Grade Point</th>
//                         </tr>
//                       </thead>

//                       <tbody className="divide-y divide-slate-100 dark:divide-white/5">
//                         {rows.map((course) => (
//                           <tr key={course.id}>
//                             <td className="px-4 py-3 font-mono text-xs text-indigo-600">
//                               {course.code}
//                             </td>

//                             <td className="px-4 py-3">
//                               {course.title}
//                             </td>

//                             <td className="px-3 py-3 text-center">
//                               {course.credit}
//                             </td>

//                             <td className="px-3 py-3 text-center font-semibold">
//                               {course.total}
//                             </td>

//                             <td className="px-3 py-3 text-center font-bold">
//                               {course.grade}
//                             </td>

//                             <td className="px-3 py-3 text-center">
//                               {course.grade === "—"
//                                 ? "—"
//                                 : course.point.toFixed(2)}
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>

//                     </table>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Transcript Footer */}
//             <div className="rounded-xl border border-slate-200 dark:border-white/10 p-5 print:border-slate-300">
//               <div className="flex flex-wrap justify-between gap-4 text-sm">
//                 <div>
//                   <p className="text-slate-500">Published Courses</p>
//                   <p className="font-bold mt-1">{courses.length}</p>
//                 </div>

//                 <div>
//                   <p className="text-slate-500">Final CGPA</p>
//                   <p className="font-bold mt-1">{cgpa.toFixed(2)}</p>
//                 </div>

//                 <div>
//                   <p className="text-slate-500">Completed Credits</p>
//                   <p className="font-bold mt-1">{earnedCredits}</p>
//                 </div>
//               </div>

//               <div className="hidden print:flex justify-between mt-16 text-xs">
//                 <div className="border-t border-slate-400 pt-2">
//                   Student Signature
//                 </div>

//                 <div className="border-t border-slate-400 pt-2">
//                   Authorized Signature
//                 </div>
//               </div>
//             </div>

//           </div>
//         )}

//         {/* Print Button */}
//         {!loading && courses.length > 0 && !error && (
//           <div className="flex justify-end print:hidden">
//             <button
//               onClick={downloadTranscript}
//               className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/10 px-5 py-3 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-white/5"
//             >
//               <Printer size={17} />
//               Print / Save as PDF
//             </button>
//           </div>
//         )}

//         <style jsx global>{`
//           @media print {
//             @page {
//               size: A4 portrait;
//               margin: 15mm;
//             }

//             body {
//               background: white !important;
//               color: black !important;
//             }

//             body * {
//               visibility: hidden;
//             }

//             #transcript-content,
//             #transcript-content * {
//               visibility: visible;
//             }

//             #transcript-content {
//               position: absolute;
//               left: 0;
//               top: 0;
//               width: 100%;
//             }

//             #transcript-content table {
//               width: 100%;
//               border-collapse: collapse;
//             }

//             #transcript-content th,
//             #transcript-content td {
//               color: black !important;
//               border-bottom: 1px solid #ddd;
//               padding: 8px;
//             }

//             #transcript-content .bg-indigo-500\\/5,
//             #transcript-content .bg-emerald-500\\/5,
//             #transcript-content .bg-purple-500\\/5 {
//               background: white !important;
//             }

//             #transcript-content {
//               -webkit-print-color-adjust: exact;
//               print-color-adjust: exact;
//             }
//           }
//         `}</style>

//       </div>
//     </DashboardShell>
//   );
// }




"use client";

import { useEffect, useMemo, useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useAuthStore } from "@/store/authStore";
import {
  BookOpen,
  ClipboardList,
  Calendar,
  GraduationCap,
  FileText,
  Wallet,
  Bell,
  UserCircle,
  TrendingUp,
  Loader2,
  Download,
  Printer,
} from "lucide-react";

// Student Dashboard Navigation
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

// API Result Type
type ResultRow = {
  id?: string;
  studentId?: string;
  email?: string;
  courseCode: string;
  courseTitle: string | null;
  semester: string;
  total: number;
  grade: string | null;
  gradePoint: number | null;
  credit?: number;
};

// Student Information Type
type StudentInfo = {
  name: string;
  email: string;
  studentId: string;
  program: string;
};

// Transcript Course Type
type CourseRow = {
  id: string;
  code: string;
  title: string;
  credit: number;
  grade: string;
  point: number;
  semester: string;
  total: number;
};

type ApiResponse = {
  success: boolean;
  message?: string;
  data?: ResultRow[];
  student?: Partial<StudentInfo>;
};

export default function StudentTranscriptPage() {
  const { accessToken, isHydrated } = useAuthStore();

  const [courses, setCourses] = useState<CourseRow[]>([]);
  const [student, setStudent] = useState<StudentInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");

  // Load student transcript
  useEffect(() => {
    if (!isHydrated) return;

    const controller = new AbortController();

    async function loadTranscript() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch("/api/v1/results", {
          method: "GET",
          headers: {
            ...(accessToken
              ? { Authorization: `Bearer ${accessToken}` }
              : {}),
          },
          signal: controller.signal,
          cache: "no-store",
        });

        const json: ApiResponse = await response.json();

        if (!response.ok || !json.success) {
          throw new Error(
            json.message || "Unable to load transcript."
          );
        }

        const list = Array.isArray(json.data) ? json.data : [];

        const firstResult = list[0];

        const studentInfo: StudentInfo = {
          name:
            json.student?.name ||
            firstResult?.email?.split("@")[0] ||
            "Student",
          email:
            json.student?.email ||
            firstResult?.email ||
            "",
          studentId:
            json.student?.studentId ||
            firstResult?.studentId ||
            "",
          program:
            json.student?.program ||
            "Not available",
        };

        const mapped: CourseRow[] = list.map((item, index) => ({
          id:
            item.id ||
            `${item.courseCode}-${item.semester}-${index}`,
          code: item.courseCode,
          title: item.courseTitle || item.courseCode,
          credit:
            Number(item.credit) > 0
              ? Number(item.credit)
              : 3,
          grade: item.grade || "—",
          point:
            item.gradePoint !== null &&
            item.gradePoint !== undefined
              ? Number(item.gradePoint)
              : 0,
          semester: item.semester || "Not specified",
          total: Number(item.total) || 0,
        }));

        setStudent(studentInfo);
        setCourses(mapped);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        console.error("Transcript error:", err);

        setError(
          err instanceof Error
            ? err.message
            : "Unable to load transcript."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadTranscript();

    return () => controller.abort();
  }, [isHydrated, accessToken]);

  // CGPA and Credit Calculation
  const { cgpa, totalCredits, earnedCredits } = useMemo(() => {
    const gradedCourses = courses.filter(
      (course) =>
        course.grade !== "—" &&
        course.grade !== ""
    );

    const attemptedCredits = gradedCourses.reduce(
      (sum, course) => sum + course.credit,
      0
    );

    const completedCredits = gradedCourses
      .filter((course) => course.grade !== "F")
      .reduce(
        (sum, course) => sum + course.credit,
        0
      );

    const qualityPoints = gradedCourses.reduce(
      (sum, course) =>
        sum + course.point * course.credit,
      0
    );

    const calculatedCGPA =
      attemptedCredits > 0
        ? qualityPoints / attemptedCredits
        : 0;

    return {
      cgpa: calculatedCGPA,
      totalCredits: attemptedCredits,
      earnedCredits: completedCredits,
    };
  }, [courses]);

  // Download Actual PDF
  async function downloadTranscript() {
    if (!student || courses.length === 0) return;

    setDownloading(true);

    try {
      const { jsPDF } = await import("jspdf");

      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: true,
      });

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();

      const margin = 14;
      const contentWidth = pageWidth - margin * 2;

      let y = 16;

      // Colors
      const purple: [number, number, number] = [79, 70, 229];
      const dark: [number, number, number] = [25, 25, 25];
      const gray: [number, number, number] = [105, 105, 105];

      // Document font
      doc.setFont("helvetica", "normal");
      doc.setTextColor(...dark);

      // University Header
      doc.setFont("helvetica", "bold");
      doc.setFontSize(16);
      doc.text(
        "UniPortal University",
        pageWidth / 2,
        y,
        { align: "center" }
      );

      y += 7;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      doc.text(
        "Official Academic Transcript",
        pageWidth / 2,
        y,
        { align: "center" }
      );

      y += 5;

      doc.setFontSize(9);
      doc.setTextColor(...gray);
      doc.text(
        "Dhaka, Bangladesh",
        pageWidth / 2,
        y,
        { align: "center" }
      );

      y += 9;

      // Header horizontal line
      doc.setDrawColor(...purple);
      doc.setLineWidth(0.45);
      doc.line(margin, y, pageWidth - margin, y);

      y += 9;

      // Student Information Heading
      doc.setTextColor(...dark);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text("Student Information", margin, y);

      y += 8;

      // Student Information Rows
      const issuedOn = new Date().toLocaleDateString("en-GB");

      const information = [
        ["Name:", student.name],
        ["Student ID:", student.studentId || "Not available"],
        ["Email:", student.email || "Not available"],
        ["Program:", student.program || "Not available"],
        ["Credits Completed:", String(earnedCredits)],
        ["CGPA:", `${cgpa.toFixed(2)} / 4.00`],
        ["Issued On:", issuedOn],
      ];

      const labelX = margin;
      const valueX = margin + 43;
      const infoLineHeight = 6.2;

      information.forEach(([label, value]) => {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(...gray);
        doc.text(label, labelX, y);

        doc.setFont("helvetica", "bold");
        doc.setTextColor(...dark);

        const maxTextWidth = pageWidth - valueX - margin;
        const valueLines = doc.splitTextToSize(
          value || "Not available",
          maxTextWidth
        );

        doc.text(valueLines, valueX, y);

        y += Math.max(
          infoLineHeight,
          valueLines.length * 4.2
        );
      });

      y += 5;

      // Divider
      doc.setDrawColor(215, 215, 215);
      doc.setLineWidth(0.3);
      doc.line(margin, y, pageWidth - margin, y);

      y += 8;

      // Course Record Heading
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(...dark);
      doc.text("Course Record", margin, y);

      y += 6;

      // Table Configuration
      const columns = [
        { label: "Code", width: 27, align: "left" as const },
        { label: "Course Title", width: 79, align: "left" as const },
        { label: "Cr.", width: 13, align: "center" as const },
        { label: "Grade", width: 17, align: "center" as const },
        { label: "Point", width: 18, align: "center" as const },
        { label: "Semester", width: 0, align: "left" as const },
      ];

      columns[5].width =
        contentWidth -
        columns.slice(0, 5).reduce(
          (sum, column) => sum + column.width,
          0
        );

      const headerHeight = 7;
      const rowHeight = 7.5;

      function drawTableHeader() {
        doc.setFillColor(...purple);
        doc.rect(
          margin,
          y,
          contentWidth,
          headerHeight,
          "F"
        );

        doc.setFont("helvetica", "bold");
        doc.setFontSize(8);
        doc.setTextColor(255, 255, 255);

        let x = margin;

        columns.forEach((column) => {
          const textX =
            column.align === "center"
              ? x + column.width / 2
              : x + 2;

          doc.text(
            column.label,
            textX,
            y + 4.7,
            column.align === "center"
              ? { align: "center" }
              : {}
          );

          x += column.width;
        });

        y += headerHeight;
      }

      drawTableHeader();

      // Course Table Rows
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(...dark);

      courses.forEach((course, index) => {
        if (y + rowHeight > pageHeight - 45) {
          doc.addPage();
          y = 18;
          drawTableHeader();
        }

        // Alternating row background
        if (index % 2 === 0) {
          doc.setFillColor(244, 247, 252);
          doc.rect(
            margin,
            y,
            contentWidth,
            rowHeight,
            "F"
          );
        }

        const values = [
          course.code,
          course.title,
          String(course.credit),
          course.grade,
          course.point.toFixed(1),
          course.semester,
        ];

        let x = margin;

        values.forEach((value, columnIndex) => {
          const column = columns[columnIndex];

          const textX =
            column.align === "center"
              ? x + column.width / 2
              : x + 2;

          const maxWidth = column.width - 4;

          const textLines = doc.splitTextToSize(
            value || "—",
            maxWidth
          );

          doc.setTextColor(...dark);

          doc.text(
            textLines[0] || "—",
            textX,
            y + 4.8,
            column.align === "center"
              ? { align: "center" }
              : {}
          );

          x += column.width;
        });

        y += rowHeight;
      });

      y += 12;

      // Cumulative GPA Divider
      if (y > pageHeight - 48) {
        doc.addPage();
        y = 25;
      }

      doc.setDrawColor(...purple);
      doc.setLineWidth(0.4);
      doc.line(margin, y, pageWidth - margin, y);

      y += 8;

      // Cumulative GPA
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(...dark);

      doc.text(
        `Cumulative GPA: ${cgpa.toFixed(2)} / 4.00`,
        margin,
        y
      );

      y += 7;

      // System generated notice
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(...gray);

      const notice =
        "This is a system-generated transcript preview. For sealed official copy, contact the Registrar Office.";

      const noticeLines = doc.splitTextToSize(
        notice,
        contentWidth
      );

      doc.text(noticeLines, margin, y);

      y += noticeLines.length * 4.5 + 15;

      // Registrar Signature
      if (y > pageHeight - 28) {
        doc.addPage();
        y = 35;
      }

      doc.setDrawColor(100, 100, 100);
      doc.setLineWidth(0.25);
      doc.line(margin, y, margin + 48, y);

      y += 5;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(...dark);

      doc.text(
        "Registrar / Authorized Signature",
        margin,
        y
      );

      // Generated Footer on Every Page
      const pageCount = doc.getNumberOfPages();
      const generatedAt = new Date().toISOString();

      for (let page = 1; page <= pageCount; page++) {
        doc.setPage(page);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(7);
        doc.setTextColor(160, 160, 160);

        doc.text(
          `Generated by UniPortal • ${generatedAt}`,
          pageWidth / 2,
          pageHeight - 8,
          { align: "center" }
        );
      }

      // Download filename
      const safeStudentId =
        student.studentId
          .trim()
          .replace(/[^a-zA-Z0-9_-]/g, "-") ||
        "student";

      const safeStudentName =
        student.name
          .trim()
          .replace(/[^a-zA-Z0-9_-]/g, "-") ||
        "student";

      doc.save(
        `transcript-${safeStudentId}-${safeStudentName}.pdf`
      );
    } catch (err) {
      console.error("PDF generation error:", err);
      alert(
        "Unable to generate transcript PDF. Please try again."
      );
    } finally {
      setDownloading(false);
    }
  }

  // Print from browser
  function printTranscript() {
    window.print();
  }

  return (
    <DashboardShell
      title="Academic Transcript"
      nav={studentNav}
      allowedRoles={["STUDENT"]}
    >
      <div className="space-y-6">

        {/* Page Header */}
        <div className="flex flex-wrap items-center justify-between  print:hidden">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Academic Transcript
            </h1>

            <p className="text-sm text-slate-500 mt-1">
              Your complete academic performance and official transcript.
            </p>
          </div>

          <button
            type="button"
            onClick={downloadTranscript}
            disabled={loading || downloading || courses.length === 0}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {downloading ? (
              <Loader2 size={17} className="animate-spin" />
            ) : (
              <Download size={17} />
            )}

            {downloading
              ? "Generating PDF..."
              : "Download Transcript PDF"}
          </button>
        {/* print preview */}
              {!loading && !error && courses.length > 0 && (
          <div className="flex justify-end print:hidden">
            <button
              type="button"
              onClick={printTranscript}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/10 px-5 py-3 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-white/5"
            >
              <Printer size={17} />
              Print Preview
            </button>
          </div>
        )}

        </div>

        {/* Loading */}
        {loading && (
          <div className="py-20 flex flex-col items-center justify-center">
            <Loader2 className="h-9 w-9 animate-spin text-indigo-600" />

            <p className="text-sm text-slate-500 mt-3">
              Loading your academic transcript...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-5">
            <p className="text-sm font-semibold text-red-600">
              Failed to load transcript
            </p>

            <p className="text-sm text-red-500 mt-2">
              {error}
            </p>

            <button
              onClick={() => window.location.reload()}
              className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && courses.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-white/10 py-16 text-center">
            <FileText className="mx-auto h-12 w-12 text-slate-300" />

            <h3 className="mt-4 text-lg font-semibold text-slate-700 dark:text-white">
              No Transcript Available
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Your instructors have not published any results yet.
            </p>
          </div>
        )}

        {/* Transcript Preview */}
        {!loading && !error && courses.length > 0 && (
          <div
            id="transcript-content"
            className="space-y-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.02] p-5 md:p-8"
          >

            {/* University Header */}
            <div className="text-center border-b border-indigo-500 pb-5">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                UniPortal University
              </h1>

              <p className="text-sm font-medium mt-2 text-slate-700 dark:text-slate-300">
                Official Academic Transcript
              </p>

              <p className="text-xs text-slate-500 mt-1">
                Satkania Chattogram, Bangladesh
              </p>
            </div>

            {/* Student Information */}
            <section>
              <h2 className="font-bold text-base mb-4 text-slate-900 dark:text-white">
                Student Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-sm">
                <Info label="Name" value={student?.name || "Not available"} />

                <Info
                  label="Student ID"
                  value={student?.studentId || "Not available"}
                />

                <Info
                  label="Email"
                  value={student?.email || "Not available"}
                />

                <Info
                  label="Program"
                  value={student?.program || "Not available"}
                />

                <Info
                  label="Credits Completed"
                  value={String(earnedCredits)}
                />

                <Info
                  label="CGPA"
                  value={`${cgpa.toFixed(2)} / 4.00`}
                />

                <Info
                  label="Issued On"
                  value={new Date().toLocaleDateString("en-GB")}
                />
              </div>
            </section>

            {/* Course Record */}
            <section className="border-t border-slate-200 dark:border-white/10 pt-5">
              <h2 className="font-bold text-base mb-4 text-slate-900 dark:text-white">
                Course Record
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-xs border-collapse">
                  <thead>
                    <tr className="bg-indigo-600 text-white">
                      <th className="px-3 py-3 text-left">Code</th>
                      <th className="px-3 py-3 text-left">Course Title</th>
                      <th className="px-3 py-3 text-center">Cr.</th>
                      <th className="px-3 py-3 text-center">Grade</th>
                      <th className="px-3 py-3 text-center">Point</th>
                      <th className="px-3 py-3 text-left">Semester</th>
                    </tr>
                  </thead>

                  <tbody>
                    {courses.map((course, index) => (
                      <tr
                        key={course.id}
                        className={
                          index % 2 === 0
                            ? "bg-slate-50 dark:bg-white/[0.04]"
                            : "bg-white dark:bg-transparent"
                        }
                      >
                        <td className="px-3 py-3 font-mono">
                          {course.code}
                        </td>

                        <td className="px-3 py-3">
                          {course.title}
                        </td>

                        <td className="px-3 py-3 text-center">
                          {course.credit}
                        </td>

                        <td className="px-3 py-3 text-center font-semibold">
                          {course.grade}
                        </td>

                        <td className="px-3 py-3 text-center">
                          {course.point.toFixed(1)}
                        </td>

                        <td className="px-3 py-3">
                          {course.semester}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Cumulative GPA */}
            <section className="border-t border-indigo-400 pt-5">
              <h2 className="font-bold text-base text-slate-900 dark:text-white">
                Cumulative GPA: {cgpa.toFixed(2)} / 4.00
              </h2>

              <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                This is a system-generated transcript preview.
                For sealed official copy, contact the Registrar Office.
              </p>
            </section>

            {/* Signature */}
            <section className="pt-10 pb-5">
              <div className="w-52 border-t border-slate-500 pt-2">
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  Registrar / Authorized Signature
                </p>
              </div>
            </section>

            {/* Generated Footer */}
            <div className="border-t border-slate-100 dark:border-white/10 pt-4 text-center">
              <p className="text-[10px] text-slate-400">
                Generated by UniPortal • {new Date().toISOString()}
              </p>
              <p className="font-bold text-[12px]  text-black ">Support: mdtahsinislam334@gmail.com</p>
            </div>

          </div>
        )}

        {/* Print Button */}
        {!loading && !error && courses.length > 0 && (
          <div className="flex justify-end print:hidden">
            <button
              type="button"
              onClick={printTranscript}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/10 px-5 py-3 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-white/5"
            >
              <Printer size={17} />
              Print Preview
            </button>
          </div>
        )}

        {/* Print Styles */}
        <style jsx global>{`
          @media print {
            @page {
              size: A4 portrait;
              margin: 12mm;
            }

            body * {
              visibility: hidden !important;
            }

            #transcript-content,
            #transcript-content * {
              visibility: visible !important;
            }

            #transcript-content {
              position: absolute !important;
              left: 0 !important;
              top: 0 !important;
              width: 100% !important;
              padding: 0 !important;
              border: none !important;
              box-shadow: none !important;
              background: white !important;
              color: black !important;
            }

            #transcript-content section {
              break-inside: avoid;
            }

            #transcript-content table {
              width: 100% !important;
              border-collapse: collapse !important;
            }

            #transcript-content th {
              background: #4f46e5 !important;
              color: white !important;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }

            #transcript-content td {
              color: black !important;
            }

            #transcript-content tr {
              break-inside: avoid;
            }
          }
        `}</style>
      </div>
    </DashboardShell>
  );
}

// Reusable Student Information Component
function Info({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-2">
      <span className="w-36 shrink-0 text-slate-500">
        {label}:
      </span>

      <strong className="text-slate-900 dark:text-white break-words">
        {value}
      </strong>
    </div>
  );
}
