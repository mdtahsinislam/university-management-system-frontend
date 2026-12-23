





// // //D:\university-management-system-frontend\src\app\programs\page.tsx

// // "use client";

// // import { useMemo, useState } from "react";
// // import { Navbar } from "@/components/layout/Navbar";
// // import { Footer } from "@/components/layout/Footer";
// // import { useAuthStore } from "@/store/authStore";
// // import { enrollmentApi } from "@/lib/api";
// // import {
// //   Building2,
// //   BookOpen,
// //   Users,
// //   ArrowRight,
// //   BookPlus,
// //   X,
// //   Loader2,
// //   CheckCircle2,
// // } from "lucide-react";
// // import Link from "next/link";
// // import { useRouter } from "next/navigation";

// // const departments = [
// //   {
// //     code: "CSE",
// //     name: "Computer Science & Engineering",
// //     programs: [
// //       { name: "B.Sc. in CSE", duration: "4 years", seats: 60 },
// //       { name: "B.Sc. in Software Engineering", duration: "4 years", seats: 40 },
// //       { name: "M.Sc. in CSE", duration: "1.5 years", seats: 25 },
// //       { name: "M.Sc. in Data Science", duration: "1.5 years", seats: 20 },
// //     ],
// //   },
// //   {
// //     code: "EEE",
// //     name: "Electrical & Electronic Engineering",
// //     programs: [
// //       { name: "B.Sc. in EEE", duration: "4 years", seats: 50 },
// //       { name: "B.Sc. in Electronics & Telecommunication", duration: "4 years", seats: 35 },
// //       { name: "M.Sc. in EEE", duration: "1.5 years", seats: 20 },
// //     ],
// //   },
// //   {
// //     code: "CE",
// //     name: "Civil Engineering",
// //     programs: [
// //       { name: "B.Sc. in Civil Engineering", duration: "4 years", seats: 50 },
// //       { name: "M.Sc. in Structural Engineering", duration: "1.5 years", seats: 18 },
// //       { name: "M.Sc. in Environmental Engineering", duration: "1.5 years", seats: 15 },
// //     ],
// //   },
// //   {
// //     code: "ME",
// //     name: "Mechanical Engineering",
// //     programs: [
// //       { name: "B.Sc. in Mechanical Engineering", duration: "4 years", seats: 45 },
// //       { name: "M.Sc. in Mechanical Engineering", duration: "1.5 years", seats: 18 },
// //     ],
// //   },
// //   {
// //     code: "BBA",
// //     name: "Business Administration",
// //     programs: [
// //       { name: "BBA", duration: "4 years", seats: 80 },
// //       { name: "BBA in Finance", duration: "4 years", seats: 40 },
// //       { name: "MBA", duration: "2 years", seats: 40 },
// //       { name: "Executive MBA", duration: "1.5 years", seats: 30 },
// //     ],
// //   },
// //   {
// //     code: "ENG",
// //     name: "English",
// //     programs: [
// //       { name: "B.A. in English", duration: "4 years", seats: 45 },
// //       { name: "B.A. in Linguistics", duration: "4 years", seats: 30 },
// //       { name: "M.A. in English", duration: "1.5 years", seats: 20 },
// //     ],
// //   },
// //   {
// //     code: "MATH",
// //     name: "Mathematics",
// //     programs: [
// //       { name: "B.Sc. in Mathematics", duration: "4 years", seats: 40 },
// //       { name: "B.Sc. in Applied Mathematics", duration: "4 years", seats: 30 },
// //       { name: "M.Sc. in Mathematics", duration: "1.5 years", seats: 15 },
// //     ],
// //   },
// //   {
// //     code: "PHARM",
// //     name: "Pharmacy",
// //     programs: [
// //       { name: "B.Pharm", duration: "4 years", seats: 50 },
// //       { name: "M.Pharm", duration: "1.5 years", seats: 20 },
// //       { name: "M.Pharm in Clinical Pharmacy", duration: "1.5 years", seats: 15 },
// //     ],
// //   },
// //   {
// //     code: "LAW",
// //     name: "Law",
// //     programs: [
// //       { name: "LL.B. (Hons)", duration: "4 years", seats: 50 },
// //       { name: "LL.M.", duration: "1 year", seats: 25 },
// //     ],
// //   },
// //   {
// //     code: "ARCH",
// //     name: "Architecture",
// //     programs: [
// //       { name: "B.Arch", duration: "5 years", seats: 30 },
// //       { name: "M.Arch", duration: "1.5 years", seats: 12 },
// //     ],
// //   },
// //   {
// //     code: "NUR",
// //     name: "Nursing",
// //     programs: [
// //       { name: "B.Sc. in Nursing", duration: "4 years", seats: 40 },
// //       { name: "M.Sc. in Nursing", duration: "2 years", seats: 15 },
// //     ],
// //   },
// //   {
// //     code: "ECO",
// //     name: "Economics",
// //     programs: [
// //       { name: "B.S.S. in Economics", duration: "4 years", seats: 45 },
// //       { name: "M.S.S. in Economics", duration: "1.5 years", seats: 20 },
// //     ],
// //   },
// //   {
// //     code: "PHY",
// //     name: "Physics",
// //     programs: [
// //       { name: "B.Sc. in Physics", duration: "4 years", seats: 35 },
// //       { name: "M.Sc. in Physics", duration: "1.5 years", seats: 15 },
// //     ],
// //   },
// //   {
// //     code: "CHEM",
// //     name: "Chemistry",
// //     programs: [
// //       { name: "B.Sc. in Chemistry", duration: "4 years", seats: 35 },
// //       { name: "M.Sc. in Chemistry", duration: "1.5 years", seats: 15 },
// //     ],
// //   },
// //   {
// //     code: "TEX",
// //     name: "Textile Engineering",
// //     programs: [
// //       { name: "B.Sc. in Textile Engineering", duration: "4 years", seats: 40 },
// //       { name: "M.Sc. in Textile Engineering", duration: "1.5 years", seats: 15 },
// //     ],
// //   },
// // ];

// // function programCode(deptCode: string, programName: string) {
// //   return `${deptCode}:${programName}`;
// // }

// // export default function ProgramsPage() {
// //   const router = useRouter();
// //   const { user, isHydrated } = useAuthStore();

// //   const allPrograms = useMemo(
// //     () =>
// //       departments.flatMap((d) =>
// //         d.programs.map((p) => ({
// //           deptCode: d.code,
// //           deptName: d.name,
// //           ...p,
// //           code: programCode(d.code, p.name),
// //         }))
// //       ),
// //     []
// //   );

// //   const [open, setOpen] = useState(false);
// //   const [email, setEmail] = useState("");
// //   const [studentId, setStudentId] = useState("");
// //   const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
// //   const [selectedCode, setSelectedCode] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const [message, setMessage] = useState("");
// //   const [error, setError] = useState("");

// //   function openEnroll(preselectCode?: string) {
// //     if (!isHydrated) return;

// //     if (!user) {
// //       router.push("/login?redirect=/programs");
// //       return;
// //     }

// //     setEmail(user.email || "");
// //     setStudentId(user.studentId || "");
// //     setDate(new Date().toISOString().slice(0, 10));
// //     setSelectedCode(preselectCode || allPrograms[0]?.code || "");
// //     setError("");
// //     setMessage("");
// //     setOpen(true);
// //   }

// //   function closeModal() {
// //     setOpen(false);
// //     setError("");
// //     setMessage("");
// //   }

// //   async function handleSubmit(e: React.FormEvent) {
// //     e.preventDefault();
// //     setError("");
// //     setMessage("");

// //     if (!studentId.trim()) {
// //       setError("Please enter your Student ID");
// //       return;
// //     }
// //     if (!selectedCode) {
// //       setError("Please select a program");
// //       return;
// //     }

// //     const prog = allPrograms.find((p) => p.code === selectedCode);
// //     if (!prog) {
// //       setError("Invalid program");
// //       return;
// //     }

// //     setLoading(true);
// //     try {
// //       const res = await enrollmentApi.create({
// //         email,
// //         studentId: studentId.trim(),
// //         courseCode: prog.code,
// //         courseTitle: `${prog.deptCode} — ${prog.name}`,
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
// //           <div className="inline-flex h-12 w-12 rounded-2xl bg-indigo-500/10 items-center justify-center mb-4">
// //             <Building2 className="h-6 w-6 text-indigo-500" />
// //           </div>
// //           <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
// //             Departments & Programs
// //           </h1>
// //           <p className="mt-2 text-slate-600 dark:text-slate-400 max-w-2xl">
// //             Explore academic departments and degree programs. Login to enroll.
// //           </p>
// //         </div>

// //         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
// //           {departments.map((dept) => (
// //             <div key={dept.code} className="card p-6 flex flex-col">
// //               <div className="flex items-center gap-3 mb-4">
// //                 <span className="h-10 w-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-sm font-bold">
// //                   {dept.code}
// //                 </span>
// //                 <div>
// //                   <h2 className="font-semibold leading-tight">{dept.name}</h2>
// //                   <p className="text-xs text-slate-500">{dept.code} Department</p>
// //                 </div>
// //               </div>

// //               <ul className="space-y-3 flex-1 mb-5">
// //                 {dept.programs.map((p) => {
// //                   const code = programCode(dept.code, p.name);
// //                   return (
// //                     <li
// //                       key={p.name}
// //                       className="rounded-xl border border-slate-100 dark:border-white/5 bg-slate-50/80 dark:bg-white/[0.02] px-3.5 py-3"
// //                     >
// //                       <p className="font-medium text-sm">{p.name}</p>
// //                       <div className="mt-1.5 flex items-center gap-3 text-xs text-slate-500 mb-2.5">
// //                         <span className="flex items-center gap-1">
// //                           <BookOpen size={12} /> {p.duration}
// //                         </span>
// //                         <span className="flex items-center gap-1">
// //                           <Users size={12} /> {p.seats} seats
// //                         </span>
// //                       </div>
// //                       <button
// //                         type="button"
// //                         onClick={() => openEnroll(code)}
// //                         className="w-full btn-primary py-2 text-xs inline-flex items-center justify-center gap-1.5"
// //                       >
// //                         <BookPlus size={14} />
// //                         Enroll
// //                       </button>
// //                     </li>
// //                   );
// //                 })}
// //               </ul>

// //               <Link
// //                 href="/admissions"
// //                 className="text-sm font-medium text-indigo-600 dark:text-indigo-400 inline-flex items-center gap-1 hover:gap-2 transition-all"
// //               >
// //                 Apply now <ArrowRight size={14} />
// //               </Link>
// //             </div>
// //           ))}
// //         </div>
// //       </main>
// //       <Footer />

// //       {/* Enrollment Modal */}
// //       {open && (
// //         <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
// //           <div
// //             className="absolute inset-0 bg-black/50 backdrop-blur-sm"
// //             onClick={closeModal}
// //           />
// //           <div className="relative w-full max-w-md card p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
// //             <button
// //               type="button"
// //               onClick={closeModal}
// //               className="absolute top-4 right-4 h-9 w-9 rounded-lg border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 hover:bg-slate-50 dark:hover:bg-white/5"
// //             >
// //               <X size={18} />
// //             </button>

// //             <div className="mb-6 pr-8">
// //               <h2 className="text-xl font-bold">Program Enrollment</h2>
// //               <p className="text-sm text-slate-500 mt-1">
// //                 Select a program and submit your details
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

// //               {/* Program select */}
// //               <div>
// //                 <label className="block text-sm font-medium mb-1.5">
// //                   Program
// //                 </label>
// //                 <select
// //                   className="input"
// //                   value={selectedCode}
// //                   onChange={(e) => setSelectedCode(e.target.value)}
// //                   required
// //                 >
// //                   {allPrograms.map((p) => (
// //                     <option key={p.code} value={p.code}>
// //                       {p.deptCode} — {p.name}
// //                     </option>
// //                   ))}
// //                 </select>
// //               </div>

// //               {/* Email auto */}
// //               <div>
// //                 <label className="block text-sm font-medium mb-1.5">Email</label>
// //                 <input
// //                   type="email"
// //                   className="input bg-slate-50 dark:bg-white/5"
// //                   value={email}
// //                   readOnly
// //                 />
// //               </div>

// //               {/* Student ID */}
// //               <div>
// //                 <label className="block text-sm font-medium mb-1.5">
// //                   Student ID
// //                 </label>
// //                 <input
// //                   className="input"
// //                   placeholder="e.g. 2024-001"
// //                   value={studentId}
// //                   onChange={(e) => setStudentId(e.target.value)}
// //                   required
// //                 />
// //               </div>

// //               {/* Date */}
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

// import { useEffect, useMemo, useState } from "react";
// import { Navbar } from "@/components/layout/Navbar";
// import { Footer } from "@/components/layout/Footer";
// import { useAuthStore } from "@/store/authStore";
// import { enrollmentApi } from "@/lib/api";
// import {
//   Building2,
//   BookOpen,
//   Users,
//   ArrowRight,
//   BookPlus,
//   X,
//   Loader2,
//   CheckCircle2,
// } from "lucide-react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";

// type Prog = { id?: string; name: string; duration: string; seats: number };
// type Dept = { id?: string; code: string; name: string; programs: Prog[] };

// function programCode(deptCode: string, programName: string) {
//   return `${deptCode}:${programName}`;
// }

// export default function ProgramsPage() {
//   const router = useRouter();
//   const { user, isHydrated } = useAuthStore();

//   const [departments, setDepartments] = useState<Dept[]>([]);
//   const [fetching, setFetching] = useState(true);

//   useEffect(() => {
//     (async () => {
//       setFetching(true);
//       try {
//         const res = await fetch("/api/v1/programs", { cache: "no-store" });
//         const json = await res.json();
//         setDepartments(json.data || []);
//       } catch {
//         setDepartments([]);
//       } finally {
//         setFetching(false);
//       }
//     })();
//   }, []);

//   const allPrograms = useMemo(
//     () =>
//       departments.flatMap((d) =>
//         (d.programs || []).map((p) => ({
//           deptCode: d.code,
//           deptName: d.name,
//           ...p,
//           code: programCode(d.code, p.name),
//         }))
//       ),
//     [departments]
//   );

//   // ... rest same as your modal + UI (openEnroll, handleSubmit, etc.)

//   // In the grid, replace hardcoded map with:
//   // {fetching ? <Loader2 .../> : departments.map(...)}

"use client";

import { useEffect, useMemo, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useAuthStore } from "@/store/authStore";
import { enrollmentApi } from "@/lib/api";
import {
  Building2,
  BookOpen,
  Users,
  ArrowRight,
  BookPlus,
  X,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Prog = { id?: string; name: string; duration: string; seats: number };
type Dept = { id?: string; code: string; name: string; programs: Prog[] };

function programCode(deptCode: string, programName: string) {
  return `${deptCode}:${programName}`;
}

export default function ProgramsPage() {
  const router = useRouter();
  const { user, isHydrated } = useAuthStore();

  const [departments, setDepartments] = useState<Dept[]>([]);
  const [fetching, setFetching] = useState(true);

  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [studentId, setStudentId] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [selectedCode, setSelectedCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      setFetching(true);
      try {
        const res = await fetch("/api/v1/programs", { cache: "no-store" });
        const json = await res.json();
        setDepartments(json.data || []);
      } catch {
        setDepartments([]);
      } finally {
        setFetching(false);
      }
    })();
  }, []);

  const allPrograms = useMemo(
    () =>
      departments.flatMap((d) =>
        (d.programs || []).map((p) => ({
          deptCode: d.code,
          deptName: d.name,
          ...p,
          code: programCode(d.code, p.name),
        }))
      ),
    [departments]
  );

  function openEnroll(preselectCode?: string) {
    if (!isHydrated) return;

    if (!user) {
      router.push("/login?redirect=/programs");
      return;
    }

    setEmail(user.email || "");
    setStudentId(user.studentId || "");
    setDate(new Date().toISOString().slice(0, 10));
    setSelectedCode(preselectCode || allPrograms[0]?.code || "");
    setError("");
    setMessage("");
    setOpen(true);
  }

  function closeModal() {
    setOpen(false);
    setError("");
    setMessage("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!studentId.trim()) {
      setError("Please enter your Student ID");
      return;
    }
    if (!selectedCode) {
      setError("Please select a program");
      return;
    }

    const prog = allPrograms.find((p) => p.code === selectedCode);
    if (!prog) {
      setError("Invalid program");
      return;
    }

    setLoading(true);
    try {
      const res = await enrollmentApi.create({
        email,
        studentId: studentId.trim(),
        courseCode: prog.code,
        courseTitle: `${prog.deptCode} — ${prog.name}`,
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
          <div className="inline-flex h-12 w-12 rounded-2xl bg-indigo-500/10 items-center justify-center mb-4">
            <Building2 className="h-6 w-6 text-indigo-500" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Departments & Programs
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400 max-w-2xl">
            Explore academic departments and degree programs. Login to enroll.
          </p>
        </div>

        {fetching ? (
          <div className="py-20 flex justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
          </div>
        ) : departments.length === 0 ? (
          <p className="text-center text-slate-500 py-16">
            No programs yet. Run seed or add from Admin → Programs.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept) => (
              <div key={dept.code} className="card p-6 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-10 w-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-sm font-bold">
                    {dept.code}
                  </span>
                  <div>
                    <h2 className="font-semibold leading-tight">{dept.name}</h2>
                    <p className="text-xs text-slate-500">
                      {dept.code} Department
                    </p>
                  </div>
                </div>

                <ul className="space-y-3 flex-1 mb-5">
                  {(dept.programs || []).map((p) => {
                    const code = programCode(dept.code, p.name);
                    return (
                      <li
                        key={p.id || p.name}
                        className="rounded-xl border border-slate-100 dark:border-white/5 bg-slate-50/80 dark:bg-white/[0.02] px-3.5 py-3"
                      >
                        <p className="font-medium text-sm">{p.name}</p>
                        <div className="mt-1.5 flex items-center gap-3 text-xs text-slate-500 mb-2.5">
                          <span className="flex items-center gap-1">
                            <BookOpen size={12} /> {p.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users size={12} /> {p.seats} seats
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => openEnroll(code)}
                          className="w-full btn-primary py-2 text-xs inline-flex items-center justify-center gap-1.5"
                        >
                          <BookPlus size={14} />
                          Enroll
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <Link
                  href="/admissions"
                  className="text-sm font-medium text-indigo-600 dark:text-indigo-400 inline-flex items-center gap-1 hover:gap-2 transition-all"
                >
                  Apply now <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />

      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={closeModal}
          />
          <div className="relative w-full max-w-md card p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={closeModal}
              className="absolute top-4 right-4 h-9 w-9 rounded-lg border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 hover:bg-slate-50 dark:hover:bg-white/5"
            >
              <X size={18} />
            </button>

            <div className="mb-6 pr-8">
              <h2 className="text-xl font-bold">Program Enrollment</h2>
              <p className="text-sm text-slate-500 mt-1">
                Select a program and submit your details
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
                <label className="block text-sm font-medium mb-1.5">
                  Program
                </label>
                <select
                  className="input"
                  value={selectedCode}
                  onChange={(e) => setSelectedCode(e.target.value)}
                  required
                >
                  {allPrograms.map((p) => (
                    <option key={p.code} value={p.code}>
                      {p.deptCode} — {p.name}
                    </option>
                  ))}
                </select>
              </div>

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