

// // // //D:\university-management-system-frontend\src\app\courses\page.tsx

// // // "use client";

// // // import { Footer } from "@/components/layout/Footer";
// // // import { Navbar } from "@/components/layout/Navbar";
// // // import { Clock, Users } from "lucide-react";
// // // import Link from "next/link";

// // // // const sampleCourses = [
// // // //   { code: "CSE-1101", title: "Introduction to Programming", credits: 3, seats: 40, department: "CSE" },
// // // //   { code: "CSE-2103", title: "Data Structures", credits: 3, seats: 35, department: "CSE" },
// // // //   { code: "EEE-1201", title: "Circuit Theory", credits: 3, seats: 45, department: "EEE" },
// // // //   { code: "BBA-1101", title: "Principles of Management", credits: 3, seats: 50, department: "BBA" },
// // // //   { code: "ENG-1001", title: "Academic English", credits: 2, seats: 60, department: "ENG" },
// // // //   { code: "MAT-1201", title: "Calculus I", credits: 3, seats: 55, department: "MATH" },
// // // // ];


// // // const sampleCourses = [
// // //   { code: "CSE-1101", title: "Introduction to Programming", credits: 3, seats: 40, department: "CSE" },
// // //   { code: "CSE-1202", title: "Discrete Mathematics", credits: 3, seats: 40, department: "CSE" },
// // //   { code: "CSE-2103", title: "Data Structures", credits: 3, seats: 35, department: "CSE" },
// // //   { code: "CSE-2204", title: "Algorithms", credits: 3, seats: 35, department: "CSE" },
// // //   { code: "CSE-3105", title: "Database Systems", credits: 3, seats: 40, department: "CSE" },
// // //   { code: "CSE-3206", title: "Operating Systems", credits: 3, seats: 35, department: "CSE" },
// // //   { code: "CSE-4107", title: "Computer Networks", credits: 3, seats: 30, department: "CSE" },
// // //   { code: "CSE-4208", title: "Software Engineering", credits: 3, seats: 35, department: "CSE" },
// // //   { code: "CSE-4309", title: "Artificial Intelligence", credits: 3, seats: 30, department: "CSE" },
// // //   { code: "CSE-4410", title: "Web Technologies", credits: 3, seats: 40, department: "CSE" },

// // //   { code: "EEE-1201", title: "Circuit Theory", credits: 3, seats: 45, department: "EEE" },
// // //   { code: "EEE-2102", title: "Electronics I", credits: 3, seats: 40, department: "EEE" },
// // //   { code: "EEE-2203", title: "Digital Logic Design", credits: 3, seats: 40, department: "EEE" },
// // //   { code: "EEE-3104", title: "Signals and Systems", credits: 3, seats: 35, department: "EEE" },
// // //   { code: "EEE-3205", title: "Microprocessors", credits: 3, seats: 35, department: "EEE" },
// // //   { code: "EEE-4106", title: "Power Systems", credits: 3, seats: 30, department: "EEE" },

// // //   { code: "BBA-1101", title: "Principles of Management", credits: 3, seats: 50, department: "BBA" },
// // //   { code: "BBA-1202", title: "Financial Accounting", credits: 3, seats: 50, department: "BBA" },
// // //   { code: "BBA-2103", title: "Marketing Management", credits: 3, seats: 45, department: "BBA" },
// // //   { code: "BBA-2204", title: "Business Statistics", credits: 3, seats: 45, department: "BBA" },
// // //   { code: "BBA-3105", title: "Human Resource Management", credits: 3, seats: 40, department: "BBA" },
// // //   { code: "BBA-4106", title: "Strategic Management", credits: 3, seats: 35, department: "BBA" },

// // //   { code: "ENG-1001", title: "Academic English", credits: 2, seats: 60, department: "ENG" },
// // //   { code: "ENG-1102", title: "Composition and Communication", credits: 3, seats: 50, department: "ENG" },
// // //   { code: "ENG-2103", title: "Introduction to Literature", credits: 3, seats: 40, department: "ENG" },
// // //   { code: "ENG-3104", title: "Advanced Writing", credits: 3, seats: 35, department: "ENG" },

// // //   { code: "MAT-1201", title: "Calculus I", credits: 3, seats: 55, department: "MATH" },
// // //   { code: "MAT-1202", title: "Linear Algebra", credits: 3, seats: 50, department: "MATH" },
// // //   { code: "MAT-2103", title: "Probability and Statistics", credits: 3, seats: 45, department: "MATH" },
// // //   { code: "MAT-3104", title: "Differential Equations", credits: 3, seats: 40, department: "MATH" },
// // // ];

// // // export default function CoursesPage() {
// // //   return (
// // //     <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] transition-colors">
// // //       <Navbar />
// // //       <main className="max-w-6xl mx-auto px-4 py-16">
// // //         <div className="mb-10">
// // //           <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Courses</h1>
// // //           <p className="mt-2 text-slate-600 dark:text-slate-400">
// // //             Browse available courses. Full catalog & enrollment available after login.
// // //           </p>
// // //         </div>

// // //         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
// // //           {sampleCourses.map((c) => (
// // //             <div
// // //               key={c.code}
// // //               className="card p-5 hover:border-indigo-300 dark:hover:border-indigo-500/40 transition-colors"
// // //             >
// // //               <div className="flex items-start justify-between mb-3">
// // //                 <span className="text-xs font-semibold uppercase tracking-wider text-indigo-500 bg-indigo-50 dark:bg-indigo-500/10 px-2.5 py-1 rounded-md">
// // //                   {c.department}
// // //                 </span>
// // //                 <span className="text-xs text-slate-500">{c.credits} credits</span>
// // //               </div>
// // //               <h3 className="font-semibold text-lg mb-1">{c.title}</h3>
// // //               <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{c.code}</p>
// // //               <div className="flex items-center gap-4 text-xs text-slate-500">
// // //                 <span className="flex items-center gap-1">
// // //                   <Users size={14} /> {c.seats} seats
// // //                 </span>
// // //                 <span className="flex items-center gap-1">
// // //                   <Clock size={14} /> Semester
// // //                 </span>
// // //               </div>
// // //             </div>
// // //           ))}
// // //         </div>

// // //         <div className="mt-10 text-center">
// // //           <Link href="/register" className="btn-primary">
// // //             Sign up to enroll
// // //           </Link>
// // //         </div>
// // //       </main>
// // //       <Footer />
// // //     </div>
// // //   );
// // // }


// // ///correct


// // // "use client";

// // // import { Footer } from "@/components/layout/Footer";
// // // import { Navbar } from "@/components/layout/Navbar";
// // // import { useAuthStore } from "@/store/authStore";
// // // import { Clock, Users, BookPlus } from "lucide-react";
// // // import Link from "next/link";
// // // import { useRouter } from "next/navigation";

// // // const sampleCourses = [
// // //   { code: "CSE-1101", title: "Introduction to Programming", credits: 3, seats: 40, department: "CSE" },
// // //   { code: "CSE-1202", title: "Discrete Mathematics", credits: 3, seats: 40, department: "CSE" },
// // //   { code: "CSE-2103", title: "Data Structures", credits: 3, seats: 35, department: "CSE" },
// // //   { code: "CSE-2204", title: "Algorithms", credits: 3, seats: 35, department: "CSE" },
// // //   { code: "CSE-3105", title: "Database Systems", credits: 3, seats: 40, department: "CSE" },
// // //   { code: "CSE-3206", title: "Operating Systems", credits: 3, seats: 35, department: "CSE" },
// // //   { code: "CSE-4107", title: "Computer Networks", credits: 3, seats: 30, department: "CSE" },
// // //   { code: "CSE-4208", title: "Software Engineering", credits: 3, seats: 35, department: "CSE" },
// // //   { code: "CSE-4309", title: "Artificial Intelligence", credits: 3, seats: 30, department: "CSE" },
// // //   { code: "CSE-4410", title: "Web Technologies", credits: 3, seats: 40, department: "CSE" },

// // //   { code: "EEE-1201", title: "Circuit Theory", credits: 3, seats: 45, department: "EEE" },
// // //   { code: "EEE-2102", title: "Electronics I", credits: 3, seats: 40, department: "EEE" },
// // //   { code: "EEE-2203", title: "Digital Logic Design", credits: 3, seats: 40, department: "EEE" },
// // //   { code: "EEE-3104", title: "Signals and Systems", credits: 3, seats: 35, department: "EEE" },
// // //   { code: "EEE-3205", title: "Microprocessors", credits: 3, seats: 35, department: "EEE" },
// // //   { code: "EEE-4106", title: "Power Systems", credits: 3, seats: 30, department: "EEE" },

// // //   { code: "BBA-1101", title: "Principles of Management", credits: 3, seats: 50, department: "BBA" },
// // //   { code: "BBA-1202", title: "Financial Accounting", credits: 3, seats: 50, department: "BBA" },
// // //   { code: "BBA-2103", title: "Marketing Management", credits: 3, seats: 45, department: "BBA" },
// // //   { code: "BBA-2204", title: "Business Statistics", credits: 3, seats: 45, department: "BBA" },
// // //   { code: "BBA-3105", title: "Human Resource Management", credits: 3, seats: 40, department: "BBA" },
// // //   { code: "BBA-4106", title: "Strategic Management", credits: 3, seats: 35, department: "BBA" },

// // //   { code: "ENG-1001", title: "Academic English", credits: 2, seats: 60, department: "ENG" },
// // //   { code: "ENG-1102", title: "Composition and Communication", credits: 3, seats: 50, department: "ENG" },
// // //   { code: "ENG-2103", title: "Introduction to Literature", credits: 3, seats: 40, department: "ENG" },
// // //   { code: "ENG-3104", title: "Advanced Writing", credits: 3, seats: 35, department: "ENG" },

// // //   { code: "MAT-1201", title: "Calculus I", credits: 3, seats: 55, department: "MATH" },
// // //   { code: "MAT-1202", title: "Linear Algebra", credits: 3, seats: 50, department: "MATH" },
// // //   { code: "MAT-2103", title: "Probability and Statistics", credits: 3, seats: 45, department: "MATH" },
// // //   { code: "MAT-3104", title: "Differential Equations", credits: 3, seats: 40, department: "MATH" },
// // // ];

// // // export default function CoursesPage() {
// // //   const router = useRouter();
// // //   const { user, isHydrated } = useAuthStore();

// // //   function handleEnroll(courseCode: string) {
// // //     if (!isHydrated) return;

// // //     if (!user) {
// // //       // Not logged in → login, then come back
// // //       router.push(`/login?redirect=/courses&enroll=${courseCode}`);
// // //       return;
// // //     }

// // //     // Logged in → student enrollment page (or dashboard)
// // //     router.push(
// // //       `/dashboard/student?enroll=${encodeURIComponent(courseCode)}`
// // //     );
// // //   }

// // //   return (
// // //     <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] transition-colors">
// // //       <Navbar />
// // //       <main className="max-w-6xl mx-auto px-4 py-16">
// // //         <div className="mb-10">
// // //           <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Courses</h1>
// // //           <p className="mt-2 text-slate-600 dark:text-slate-400">
// // //             Browse available courses. Full catalog & enrollment available after login.
// // //           </p>
// // //         </div>

// // //         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
// // //           {sampleCourses.map((c) => (
// // //             <div
// // //               key={c.code}
// // //               className="card p-5 flex flex-col hover:border-indigo-300 dark:hover:border-indigo-500/40 transition-colors"
// // //             >
// // //               <div className="flex items-start justify-between mb-3">
// // //                 <span className="text-xs font-semibold uppercase tracking-wider text-indigo-500 bg-indigo-50 dark:bg-indigo-500/10 px-2.5 py-1 rounded-md">
// // //                   {c.department}
// // //                 </span>
// // //                 <span className="text-xs text-slate-500">{c.credits} credits</span>
// // //               </div>

// // //               <h3 className="font-semibold text-lg mb-1">{c.title}</h3>
// // //               <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{c.code}</p>

// // //               <div className="flex items-center gap-4 text-xs text-slate-500 mb-5">
// // //                 <span className="flex items-center gap-1">
// // //                   <Users size={14} /> {c.seats} seats
// // //                 </span>
// // //                 <span className="flex items-center gap-1">
// // //                   <Clock size={14} /> Semester
// // //                 </span>
// // //               </div>

// // //               {/* Enrollment button */}
// // //               <button
// // //                 type="button"
// // //                 onClick={() => handleEnroll(c.code)}
// // //                 className="mt-auto btn-primary w-full py-2.5 text-sm inline-flex items-center justify-center gap-2"
// // //               >
// // //                 <BookPlus size={16} />
// // //                 Enroll
// // //               </button>
// // //             </div>
// // //           ))}
// // //         </div>

// // //         <div className="mt-10 text-center">
// // //           <Link href="/register" className="btn-secondary">
// // //             Sign up to enroll
// // //           </Link>
// // //         </div>
// // //       </main>
// // //       <Footer />
// // //     </div>
// // //   );
// // // }


// // //enrollment
// // //D:\university-management-system-frontend\src\app\courses\page.tsx
// // "use client";

// // import { useState } from "react";
// // import { Footer } from "@/components/layout/Footer";
// // import { Navbar } from "@/components/layout/Navbar";
// // import { useAuthStore } from "@/store/authStore";
// // import { enrollmentApi } from "@/lib/api";
// // import {
// //   Clock,
// //   Users,
// //   BookPlus,
// //   X,
// //   Loader2,
// //   CheckCircle2,
// // } from "lucide-react";
// // import Link from "next/link";
// // import { useRouter } from "next/navigation";

// // const sampleCourses = [
// //   { code: "CSE-1101", title: "Introduction to Programming", credits: 3, seats: 40, department: "CSE" },
// //   { code: "CSE-1202", title: "Discrete Mathematics", credits: 3, seats: 40, department: "CSE" },
// //   { code: "CSE-2103", title: "Data Structures", credits: 3, seats: 35, department: "CSE" },
// //   { code: "CSE-2204", title: "Algorithms", credits: 3, seats: 35, department: "CSE" },
// //   { code: "CSE-3105", title: "Database Systems", credits: 3, seats: 40, department: "CSE" },
// //   { code: "CSE-3206", title: "Operating Systems", credits: 3, seats: 35, department: "CSE" },
// //   { code: "CSE-4107", title: "Computer Networks", credits: 3, seats: 30, department: "CSE" },
// //   { code: "CSE-4208", title: "Software Engineering", credits: 3, seats: 35, department: "CSE" },
// //   { code: "CSE-4309", title: "Artificial Intelligence", credits: 3, seats: 30, department: "CSE" },
// //   { code: "CSE-4410", title: "Web Technologies", credits: 3, seats: 40, department: "CSE" },
// //   { code: "EEE-1201", title: "Circuit Theory", credits: 3, seats: 45, department: "EEE" },
// //   { code: "EEE-2102", title: "Electronics I", credits: 3, seats: 40, department: "EEE" },
// //   { code: "EEE-2203", title: "Digital Logic Design", credits: 3, seats: 40, department: "EEE" },
// //   { code: "EEE-3104", title: "Signals and Systems", credits: 3, seats: 35, department: "EEE" },
// //   { code: "EEE-3205", title: "Microprocessors", credits: 3, seats: 35, department: "EEE" },
// //   { code: "EEE-4106", title: "Power Systems", credits: 3, seats: 30, department: "EEE" },
// //   { code: "BBA-1101", title: "Principles of Management", credits: 3, seats: 50, department: "BBA" },
// //   { code: "BBA-1202", title: "Financial Accounting", credits: 3, seats: 50, department: "BBA" },
// //   { code: "BBA-2103", title: "Marketing Management", credits: 3, seats: 45, department: "BBA" },
// //   { code: "BBA-2204", title: "Business Statistics", credits: 3, seats: 45, department: "BBA" },
// //   { code: "BBA-3105", title: "Human Resource Management", credits: 3, seats: 40, department: "BBA" },
// //   { code: "BBA-4106", title: "Strategic Management", credits: 3, seats: 35, department: "BBA" },
// //   { code: "ENG-1001", title: "Academic English", credits: 2, seats: 60, department: "ENG" },
// //   { code: "ENG-1102", title: "Composition and Communication", credits: 3, seats: 50, department: "ENG" },
// //   { code: "ENG-2103", title: "Introduction to Literature", credits: 3, seats: 40, department: "ENG" },
// //   { code: "ENG-3104", title: "Advanced Writing", credits: 3, seats: 35, department: "ENG" },
// //   { code: "MAT-1201", title: "Calculus I", credits: 3, seats: 55, department: "MATH" },
// //   { code: "MAT-1202", title: "Linear Algebra", credits: 3, seats: 50, department: "MATH" },
// //   { code: "MAT-2103", title: "Probability and Statistics", credits: 3, seats: 45, department: "MATH" },
// //   { code: "MAT-3104", title: "Differential Equations", credits: 3, seats: 40, department: "MATH" },
// // ];

// // type Course = (typeof sampleCourses)[number];

// // export default function CoursesPage() {
// //   const router = useRouter();
// //   const { user, isHydrated } = useAuthStore();

// //   const [open, setOpen] = useState(false);
// //   const [selected, setSelected] = useState<Course | null>(null);
// //   const [email, setEmail] = useState("");
// //   const [studentId, setStudentId] = useState("");
// //   const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
// //   const [loading, setLoading] = useState(false);
// //   const [message, setMessage] = useState("");
// //   const [error, setError] = useState("");

// //   function openEnroll(course: Course) {
// //     if (!isHydrated) return;

// //     if (!user) {
// //       router.push(`/login?redirect=/courses&enroll=${course.code}`);
// //       return;
// //     }

// //     setSelected(course);
// //     setEmail(user.email || "");
// //     setStudentId(user.studentId || "");
// //     setDate(new Date().toISOString().slice(0, 10));
// //     setError("");
// //     setMessage("");
// //     setOpen(true);
// //   }

// //   function closeModal() {
// //     setOpen(false);
// //     setSelected(null);
// //     setError("");
// //     setMessage("");
// //   }

// //   async function handleSubmit(e: React.FormEvent) {
// //     e.preventDefault();
// //     if (!selected) return;

// //     setError("");
// //     setMessage("");

// //     if (!studentId.trim()) {
// //       setError("Please enter your Student ID");
// //       return;
// //     }

// //     setLoading(true);
// //     try {
// //       const res = await enrollmentApi.create({
// //         email,
// //         studentId: studentId.trim(),
// //         courseCode: selected.code,
// //         courseTitle: selected.title,
// //         date,
// //       });
// //       setMessage(res.data.message || "Enrollment successful");
// //     } catch (err: unknown) {
// //       const msg =
// //         (err as { response?: { data?: { message?: string } } })?.response?.data
// //           ?.message || "Enrollment failed. Is API running?";
// //       setError(msg);
// //     } finally {
// //       setLoading(false);
// //     }
// //   }

// //   return (
// //     <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] transition-colors">
// //       <Navbar />
// //       <main className="max-w-6xl mx-auto px-4 py-16">
// //         <div className="mb-10">
// //           <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Courses</h1>
// //           <p className="mt-2 text-slate-600 dark:text-slate-400">
// //             Browse available courses. Click Enroll to register for a course.
// //           </p>
// //         </div>

// //         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
// //           {sampleCourses.map((c) => (
// //             <div
// //               key={c.code}
// //               className="card p-5 flex flex-col hover:border-indigo-300 dark:hover:border-indigo-500/40 transition-colors"
// //             >
// //               <div className="flex items-start justify-between mb-3">
// //                 <span className="text-xs font-semibold uppercase tracking-wider text-indigo-500 bg-indigo-50 dark:bg-indigo-500/10 px-2.5 py-1 rounded-md">
// //                   {c.department}
// //                 </span>
// //                 <span className="text-xs text-slate-500">{c.credits} credits</span>
// //               </div>
// //               <h3 className="font-semibold text-lg mb-1">{c.title}</h3>
// //               <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{c.code}</p>
// //               <div className="flex items-center gap-4 text-xs text-slate-500 mb-5">
// //                 <span className="flex items-center gap-1">
// //                   <Users size={14} /> {c.seats} seats
// //                 </span>
// //                 <span className="flex items-center gap-1">
// //                   <Clock size={14} /> Semester
// //                 </span>
// //               </div>
// //               <button
// //                 type="button"
// //                 onClick={() => openEnroll(c)}
// //                 className="mt-auto btn-primary w-full py-2.5 text-sm inline-flex items-center justify-center gap-2"
// //               >
// //                 <BookPlus size={16} />
// //                 Enroll
// //               </button>
// //             </div>
// //           ))}
// //         </div>

// //         <div className="mt-10 text-center">
// //           <Link href="/register" className="btn-secondary">
// //             Sign up to enroll
// //           </Link>
// //         </div>
// //       </main>
// //       <Footer />

// //       {/* Enrollment Modal */}
// //       {open && selected && (
// //         <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
// //           <div
// //             className="absolute inset-0 bg-black/50 backdrop-blur-sm"
// //             onClick={closeModal}
// //           />
// //           <div className="relative w-full max-w-md card p-6 sm:p-8 shadow-2xl">
// //             <button
// //               type="button"
// //               onClick={closeModal}
// //               className="absolute top-4 right-4 h-9 w-9 rounded-lg border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 hover:bg-slate-50 dark:hover:bg-white/5"
// //             >
// //               <X size={18} />
// //             </button>

// //             <div className="mb-6 pr-8">
// //               <p className="text-xs font-semibold uppercase tracking-wider text-indigo-500 mb-1">
// //                 {selected.department} · {selected.code}
// //               </p>
// //               <h2 className="text-xl font-bold">{selected.title}</h2>
// //               <p className="text-sm text-slate-500 mt-1">
// //                 {selected.credits} credits · {selected.seats} seats
// //               </p>
// //             </div>

// //             <form onSubmit={handleSubmit} className="space-y-4">
// //               {error && (
// //                 <div className="rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-300 text-sm px-4 py-3">
// //                   {error}
// //                 </div>
// //               )}
// //               {message && (
// //                 <div className="rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-sm px-4 py-3 flex items-center gap-2">
// //                   <CheckCircle2 size={16} />
// //                   {message}
// //                 </div>
// //               )}

// //               <div>
// //                 <label className="block text-sm font-medium mb-1.5">Email</label>
// //                 <input
// //                   type="email"
// //                   className="input bg-slate-50 dark:bg-white/5"
// //                   value={email}
// //                   readOnly
// //                 />
// //               </div>

// //               <div>
// //                 <label className="block text-sm font-medium mb-1.5">Student ID</label>
// //                 <input
// //                   className="input"
// //                   placeholder="e.g. 2024-001"
// //                   value={studentId}
// //                   onChange={(e) => setStudentId(e.target.value)}
// //                   required
// //                 />
// //               </div>

// //               <div>
// //                 <label className="block text-sm font-medium mb-1.5">Date</label>
// //                 <input
// //                   type="date"
// //                   className="input"
// //                   value={date}
// //                   onChange={(e) => setDate(e.target.value)}
// //                   required
// //                 />
// //               </div>

// //               <button
// //                 type="submit"
// //                 disabled={loading || !!message}
// //                 className="btn-primary w-full py-3"
// //               >
// //                 {loading ? (
// //                   <Loader2 className="h-4 w-4 animate-spin" />
// //                 ) : message ? (
// //                   "Enrolled"
// //                 ) : (
// //                   "Enrollment Submit"
// //                 )}
// //               </button>
// //             </form>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }



// "use client";

// import { useEffect, useState } from "react";
// import { Footer } from "@/components/layout/Footer";
// import { Navbar } from "@/components/layout/Navbar";
// import { useAuthStore } from "@/store/authStore";
// import { enrollmentApi } from "@/lib/api";
// import {
//   Clock,
//   Users,
//   BookPlus,
//   X,
//   Loader2,
//   CheckCircle2,
// } from "lucide-react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";

// type Course = {
//   id: string;
//   code: string;
//   title: string;
//   credits: number;
//   seats: number;
//   department: string;
// };

// export default function CoursesPage() {
//   const router = useRouter();
//   const { user, isHydrated } = useAuthStore();

//   const [courses, setCourses] = useState<Course[]>([]);
//   const [listLoading, setListLoading] = useState(true);

//   const [open, setOpen] = useState(false);
//   const [selected, setSelected] = useState<Course | null>(null);
//   const [email, setEmail] = useState("");
//   const [studentId, setStudentId] = useState("");
//   const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   useEffect(() => {
//     (async () => {
//       setListLoading(true);
//       try {
//         const res = await fetch("/api/v1/courses", { cache: "no-store" });
//         const json = await res.json();
//         setCourses(json.data || []);
//       } catch {
//         setCourses([]);
//       } finally {
//         setListLoading(false);
//       }
//     })();
//   }, []);

//   function openEnroll(course: Course) {
//     if (!isHydrated) return;

//     if (!user) {
//       router.push(
//         `/login?redirect=/courses&enroll=${encodeURIComponent(course.code)}`
//       );
//       return;
//     }

//     setSelected(course);
//     setEmail(user.email || "");
//     setStudentId(user.studentId || "");
//     setDate(new Date().toISOString().slice(0, 10));
//     setError("");
//     setMessage("");
//     setOpen(true);
//   }

//   function closeModal() {
//     setOpen(false);
//     setSelected(null);
//     setError("");
//     setMessage("");
//   }

//   async function handleSubmit(e: React.FormEvent) {
//     e.preventDefault();
//     if (!selected) return;

//     setError("");
//     setMessage("");

//     if (!studentId.trim()) {
//       setError("Please enter your Student ID");
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await enrollmentApi.create({
//         email,
//         studentId: studentId.trim(),
//         courseCode: selected.code,
//         courseTitle: selected.title,
//         date,
//       });
//       setMessage(res.data.message || "Enrollment successful");
//     } catch (err: unknown) {
//       const msg =
//         (err as { response?: { data?: { message?: string } } })?.response?.data
//           ?.message || "Enrollment failed. Is API running?";
//       setError(msg);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] transition-colors">
//       <Navbar />
//       <main className="max-w-6xl mx-auto px-4 py-16">
//         <div className="mb-10">
//           <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Courses</h1>
//           <p className="mt-2 text-slate-600 dark:text-slate-400">
//             Browse available courses. Click Enroll to register for a course.
//           </p>
//         </div>

//         {listLoading ? (
//           <div className="py-20 flex justify-center">
//             <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
//           </div>
//         ) : courses.length === 0 ? (
//           <p className="text-center text-slate-500 py-16">
//             No courses yet. Admin can seed or add courses from the dashboard.
//           </p>
//         ) : (
//           <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
//             {courses.map((c) => (
//               <div
//                 key={c.id}
//                 className="card p-5 flex flex-col hover:border-indigo-300 dark:hover:border-indigo-500/40 transition-colors"
//               >
//                 <div className="flex items-start justify-between mb-3">
//                   <span className="text-xs font-semibold uppercase tracking-wider text-indigo-500 bg-indigo-50 dark:bg-indigo-500/10 px-2.5 py-1 rounded-md">
//                     {c.department}
//                   </span>
//                   <span className="text-xs text-slate-500">{c.credits} credits</span>
//                 </div>
//                 <h3 className="font-semibold text-lg mb-1">{c.title}</h3>
//                 <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
//                   {c.code}
//                 </p>
//                 <div className="flex items-center gap-4 text-xs text-slate-500 mb-5">
//                   <span className="flex items-center gap-1">
//                     <Users size={14} /> {c.seats} seats
//                   </span>
//                   <span className="flex items-center gap-1">
//                     <Clock size={14} /> Semester
//                   </span>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => openEnroll(c)}
//                   className="mt-auto btn-primary w-full py-2.5 text-sm inline-flex items-center justify-center gap-2"
//                 >
//                   <BookPlus size={16} />
//                   Enroll
//                 </button>
//               </div>
//             ))}
//           </div>
//         )}

//         <div className="mt-10 text-center">
//           <Link href="/register" className="btn-secondary">
//             Sign up to enroll
//           </Link>
//         </div>
//       </main>
//       <Footer />

//       {open && selected && (
//         <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
//           <div
//             className="absolute inset-0 bg-black/50 backdrop-blur-sm"
//             onClick={closeModal}
//           />
//           <div className="relative w-full max-w-md card p-6 sm:p-8 shadow-2xl">
//             <button
//               type="button"
//               onClick={closeModal}
//               className="absolute top-4 right-4 h-9 w-9 rounded-lg border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 hover:bg-slate-50 dark:hover:bg-white/5"
//             >
//               <X size={18} />
//             </button>

//             <div className="mb-6 pr-8">
//               <p className="text-xs font-semibold uppercase tracking-wider text-indigo-500 mb-1">
//                 {selected.department} · {selected.code}
//               </p>
//               <h2 className="text-xl font-bold">{selected.title}</h2>
//               <p className="text-sm text-slate-500 mt-1">
//                 {selected.credits} credits · {selected.seats} seats
//               </p>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-4">
//               {error && (
//                 <div className="rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-300 text-sm px-4 py-3">
//                   {error}
//                 </div>
//               )}
//               {message && (
//                 <div className="rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-sm px-4 py-3 flex items-center gap-2">
//                   <CheckCircle2 size={16} />
//                   {message}
//                 </div>
//               )}

//               <div>
//                 <label className="block text-sm font-medium mb-1.5">Email</label>
//                 <input
//                   type="email"
//                   className="input bg-slate-50 dark:bg-white/5"
//                   value={email}
//                   readOnly
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium mb-1.5">
//                   Student ID
//                 </label>
//                 <input
//                   className="input"
//                   placeholder="e.g. 2024-001"
//                   value={studentId}
//                   onChange={(e) => setStudentId(e.target.value)}
//                   required
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium mb-1.5">Date</label>
//                 <input
//                   type="date"
//                   className="input"
//                   value={date}
//                   onChange={(e) => setDate(e.target.value)}
//                   required
//                 />
//               </div>

//               <button
//                 type="submit"
//                 disabled={loading || !!message}
//                 className="btn-primary w-full py-3"
//               >
//                 {loading ? (
//                   <Loader2 className="h-4 w-4 animate-spin" />
//                 ) : message ? (
//                   "Enrolled"
//                 ) : (
//                   "Enrollment Submit"
//                 )}
//               </button>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { useAuthStore } from "@/store/authStore";
import { enrollmentApi } from "@/lib/api";
import {
  Clock,
  Users,
  BookPlus,
  X,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Course = {
  id: string;
  code: string;
  title: string;
  credits: number;
  seats: number;
  department: string;
};

export default function CoursesPage() {
  const router = useRouter();
  const { user, isHydrated } = useAuthStore();

  const [courses, setCourses] = useState<Course[]>([]);
  const [listLoading, setListLoading] = useState(true);

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Course | null>(null);
  const [email, setEmail] = useState("");
  const [studentId, setStudentId] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      setListLoading(true);
      try {
        const res = await fetch("/api/v1/courses", { cache: "no-store" });
        const json = await res.json();
        setCourses(json.data || []);
      } catch {
        setCourses([]);
      } finally {
        setListLoading(false);
      }
    })();
  }, []);

  function openEnroll(course: Course) {
    if (!isHydrated) return;

    if (!user) {
      router.push(
        `/login?redirect=/courses&enroll=${encodeURIComponent(course.code)}`
      );
      return;
    }

    setSelected(course);
    setEmail(user.email || "");
    setStudentId(user.studentId || "");
    setDate(new Date().toISOString().slice(0, 10));
    setError("");
    setMessage("");
    setOpen(true);
  }

  function closeModal() {
    setOpen(false);
    setSelected(null);
    setError("");
    setMessage("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;

    setError("");
    setMessage("");

    if (!studentId.trim()) {
      setError("Please enter your Student ID");
      return;
    }

    setLoading(true);
    try {
      const res = await enrollmentApi.create({
        email,
        studentId: studentId.trim(),
        courseCode: selected.code,
        courseTitle: selected.title,
        date,
      });
      setMessage(res.data.message || "Enrollment successful");
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message || "Enrollment failed. Is API running?";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] transition-colors">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-16">
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Courses</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Browse available courses. Click Enroll to register for a course.
          </p>
        </div>

        {listLoading ? (
          <div className="py-20 flex justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
          </div>
        ) : courses.length === 0 ? (
          <p className="text-center text-slate-500 py-16">
            No courses yet. Admin can seed or add courses from the dashboard.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {courses.map((c) => (
              <div
                key={c.id}
                className="card p-5 flex flex-col hover:border-indigo-300 dark:hover:border-indigo-500/40 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-500 bg-indigo-50 dark:bg-indigo-500/10 px-2.5 py-1 rounded-md">
                    {c.department}
                  </span>
                  <span className="text-xs text-slate-500">{c.credits} credits</span>
                </div>
                <h3 className="font-semibold text-lg mb-1">{c.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                  {c.code}
                </p>
                <div className="flex items-center gap-4 text-xs text-slate-500 mb-5">
                  <span className="flex items-center gap-1">
                    <Users size={14} /> {c.seats} seats
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} /> Semester
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => openEnroll(c)}
                  className="mt-auto btn-primary w-full py-2.5 text-sm inline-flex items-center justify-center gap-2"
                >
                  <BookPlus size={16} />
                  Enroll
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <Link href="/register" className="btn-secondary">
            Sign up to enroll
          </Link>
        </div>
      </main>
      <Footer />

      {open && selected && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={closeModal}
          />
          <div className="relative w-full max-w-md card p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={closeModal}
              className="absolute top-4 right-4 h-9 w-9 rounded-lg border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 hover:bg-slate-50 dark:hover:bg-white/5"
            >
              <X size={18} />
            </button>

            <div className="mb-6 pr-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-500 mb-1">
                {selected.department} · {selected.code}
              </p>
              <h2 className="text-xl font-bold">{selected.title}</h2>
              <p className="text-sm text-slate-500 mt-1">
                {selected.credits} credits · {selected.seats} seats
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-300 text-sm px-4 py-3">
                  {error}
                </div>
              )}
              {message && (
                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-sm px-4 py-3 flex items-center gap-2">
                  <CheckCircle2 size={16} />
                  {message}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium mb-1.5">Email</label>
                <input
                  type="email"
                  className="input bg-slate-50 dark:bg-white/5"
                  value={email}
                  readOnly
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">
                  Student ID
                </label>
                <input
                  className="input"
                  placeholder="e.g. 2024-001"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">Date</label>
                <input
                  type="date"
                  className="input"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading || !!message}
                className="btn-primary w-full py-3"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : message ? (
                  "Enrolled"
                ) : (
                  "Enrollment Submit"
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}