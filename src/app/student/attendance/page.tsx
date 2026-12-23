
// //D:\university-management-system-frontend\src\app\student\attendance\page.tsx
// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import { Navbar } from "@/components/layout/Navbar";
// import { Footer } from "@/components/layout/Footer";
// import { useAuthStore } from "@/store/authStore";
// import { attendanceApi } from "@/lib/api";
// import { ClipboardCheck, Loader2, CheckCircle2, ArrowLeft } from "lucide-react";

// export default function StudentAttendancePage() {
//   const router = useRouter();
//   const { user, isHydrated } = useAuthStore();

//   const [email, setEmail] = useState("");
//   const [studentId, setStudentId] = useState("");
//   const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   // Auth guard + auto-fill email
//   useEffect(() => {
//     if (!isHydrated) return;
//     if (!user) {
//       router.replace("/login");
//       return;
//     }
//     setEmail(user.email || "");
//     setStudentId(user.studentId || "");
//   }, [isHydrated, user, router]);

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

//   if (!isHydrated || !user) {
//     return (
//       <div className="min-h-screen grid place-items-center bg-slate-50 dark:bg-[#070b14]">
//         <p className="text-slate-500 animate-pulse">Loading...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] transition-colors">
//       <Navbar />

//       <main className="max-w-lg mx-auto px-4 py-10">
       

//         <div className="card p-6 sm:p-8">
//           <div className="flex items-center gap-3 mb-6">
//             <div className="h-11 w-11 rounded-xl bg-emerald-500/10 flex items-center justify-center">
//               <ClipboardCheck className="h-5 w-5 text-emerald-500" />
//             </div>
//             <div>
//               <h1 className="font-semibold text-lg">Mark Present</h1>
//               <p className="text-sm text-slate-500">Submit today&apos;s attendance</p>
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

//             <div>
//               <label className="block text-sm font-medium mb-1.5">Email</label>
//               <input
//                 type="email"
//                 className="input bg-slate-50 dark:bg-white/5"
//                 value={email}
//                 readOnly
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium mb-1.5">UR ID</label>
//               <input
//                 className="input"
//                 placeholder="e.g. 2024-001"
//                 value={studentId}
//                 onChange={(e) => setStudentId(e.target.value)}
//                 required
//               />
//             </div>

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
//               {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Present"}
//             </button>
//           </form>
//         </div>
//       </main>

//       <Footer />
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useAuthStore } from "@/store/authStore";
import { attendanceApi } from "@/lib/api";
import { ClipboardCheck, Loader2, CheckCircle2 } from "lucide-react";

export default function StudentAttendancePage() {
  const router = useRouter();
  const { user, isHydrated } = useAuthStore();

  const [email, setEmail] = useState("");
  const [studentId, setStudentId] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isHydrated) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    setEmail(user.email || "");
    // Don't lock UR ID from profile — user types each time
    // setStudentId(user.studentId || "");
  }, [isHydrated, user, router]);

  async function handlePresent(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!studentId.trim()) {
      setError("Please enter your Student ID");
      return;
    }

    setLoading(true);
    try {
      const res = await attendanceApi.markPresent({
        email,
        studentId: studentId.trim(),
        date,
        status: "PRESENT",
      });
      setMessage(res.data.message || "Marked present successfully");
      // Clear UR ID after successful save
      setStudentId("");
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message || "Failed to mark attendance. Is API running?";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  if (!isHydrated || !user) {
    return (
      <div className="min-h-screen grid place-items-center bg-slate-50 dark:bg-[#070b14]">
        <p className="text-slate-500 animate-pulse">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] transition-colors">
      <Navbar />

      <main className="max-w-lg mx-auto px-4 py-10">
        <div className="card p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-11 w-11 rounded-xl bg-emerald-500/10 flex items-center justify-center">
              <ClipboardCheck className="h-5 w-5 text-emerald-500" />
            </div>
            <div>
              <h1 className="font-semibold text-lg">Mark Present</h1>
              <p className="text-sm text-slate-500">
                Submit today&apos;s attendance
              </p>
            </div>
          </div>

          <form onSubmit={handlePresent} className="space-y-4">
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
              <label className="block text-sm font-medium mb-1.5">UR ID</label>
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
              disabled={loading}
              className="btn-primary w-full py-3 bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/25"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Present"
              )}
            </button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}