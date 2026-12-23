//D:\university-management-system-frontend\src\app\dashboard\registrar\calendar\page.tsx
"use client";

import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  BookOpen, ClipboardList, GraduationCap, FileText, UserPlus,
  Calendar, Bell, UserCircle, TrendingUp,
} from "lucide-react";

const registrarNav = [
  { href: "/dashboard/registrar", label: "Overview", icon: <TrendingUp size={15} /> },
  { href: "/dashboard/registrar/students", label: "Students", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/registrar/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
  { href: "/dashboard/registrar/transcripts", label: "Transcripts", icon: <FileText size={15} /> },
  { href: "/dashboard/registrar/admissions", label: "Admissions", icon: <UserPlus size={15} /> },
  { href: "/dashboard/registrar/courses", label: "Courses", icon: <BookOpen size={15} /> },
  { href: "/dashboard/registrar/calendar", label: "Calendar", icon: <Calendar size={15} /> },
  { href: "/dashboard/registrar/notices", label: "Notices", icon: <Bell size={15} /> },
  { href: "/dashboard/registrar/profile", label: "Profile", icon: <UserCircle size={15} /> },
];

const events = [
  { date: "1 Dec 2026", title: "Course registration opens", type: "Registration" },
  { date: "15 Dec 2026", title: "Registration deadline", type: "Deadline" },
  { date: "5 Jan 2027", title: "Classes begin — Spring 2027", type: "Academic" },
  { date: "20 Feb 2027", title: "Midterm examination period", type: "Exam" },
  { date: "15 May 2027", title: "Final examinations", type: "Exam" },
];

export default function RegistrarCalendarPage() {
  return (
    <DashboardShell title="Academic Calendar" nav={registrarNav} allowedRoles={["REGISTRAR"]}>
      <div className="space-y-3 max-w-2xl">
        {events.map((e) => (
          <div
            key={e.title}
            className="flex items-start gap-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] px-5 py-4"
          >
            <div className="shrink-0 w-28 text-xs font-semibold text-indigo-500">{e.date}</div>
            <div>
              <p className="font-medium text-sm">{e.title}</p>
              <p className="text-[10px] uppercase tracking-wide text-slate-500 font-semibold mt-1">
                {e.type}
              </p>
            </div>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}