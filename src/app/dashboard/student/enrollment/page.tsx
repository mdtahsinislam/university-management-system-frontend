//D:\university-management-system-frontend\src\app\dashboard\student\enrollment\page.tsx
"use client";

import { useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  BookOpen, ClipboardList, Calendar, GraduationCap,
  FileText, Wallet, Bell, UserCircle, TrendingUp, Loader2,
} from "lucide-react";
import Link from "next/link";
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

const available = [
  { code: "CSE-410", title: "Machine Learning", credit: 3 },
  { code: "CSE-420", title: "Computer Networks", credit: 3 },
  { code: "CSE-430", title: "Web Engineering", credit: 3 },
];

export default function StudentEnrollmentPage() {
  const [loading, setLoading] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>([]);

  async function enroll(code: string) {
    setLoading(code);
    // later: POST /api/v1/enrollments
    await new Promise((r) => setTimeout(r, 800));
    setDone((d) => [...d, code]);
    setLoading(null);
  }
//  href="/courses"
  return (
    
    <DashboardShell title="Course Enrollment" nav={studentNav} allowedRoles={["STUDENT"]} >
         
           {/* <Link href="/courses">
            <button  type="button"  className="btn-primary text-sm px-4 py-2 min-w-[100px] justify-center">Take More  Course For Enrollment</button>
           </Link> */}

         <Link href="/courses">
  <button
    type="button"
    className="btn-primary text-sm  -mt-60 min-w-[100px] justify-center"
  >
    Take More Courses to Enroll
  </button>
</Link>

      <p className="text-sm text-slate-500 mb-6">
        Select courses for the current semester. Prerequisites are checked on the server.
      </p>
      
      <div className="space-y-3">
        {available.map((c) => (
          <div
            key={c.code}
            className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] px-5 py-4"
          >
            <div>
              <p className="font-mono text-sm text-indigo-500">{c.code}</p>
              <p className="font-medium">{c.title}</p>
              <p className="text-xs text-slate-500">{c.credit} credits</p>
            </div>
            <button
              type="button"
              disabled={!!loading || done.includes(c.code)}
              onClick={() => enroll(c.code)}
              className="btn-primary text-sm px-4 py-2 min-w-[100px] justify-center"
            >
              {loading === c.code ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : done.includes(c.code) ? (
                "Enrolled"
              ) : (
                "Enroll"
              )}
            </button>
          </div>
        ))}
      </div>
    </DashboardShell>
    
  );
}