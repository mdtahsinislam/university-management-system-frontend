//D:\university-management-system-frontend\src\app\dashboard\registrar\admissions\page.tsx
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

const applications = [
  { id: "APP-2401", name: "Farhan Ahmed", program: "B.Sc. CSE", status: "Under Review", date: "28 Nov 2026" },
  { id: "APP-2402", name: "Mitu Akter", program: "B.Sc. EEE", status: "Accepted", date: "27 Nov 2026" },
  { id: "APP-2403", name: "Rafiul Islam", program: "B.Sc. CSE", status: "Documents Pending", date: "26 Nov 2026" },
  { id: "APP-2404", name: "Nabila Rahman", program: "BBA", status: "Under Review", date: "25 Nov 2026" },
];

export default function RegistrarAdmissionsPage() {
  return (
    <DashboardShell title="Admissions" nav={registrarNav} allowedRoles={["REGISTRAR"]}>
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">App ID</th>
              <th className="px-4 py-3">Applicant</th>
              <th className="px-4 py-3">Program</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {applications.map((a) => (
              <tr key={a.id}>
                <td className="px-4 py-3 font-mono text-xs text-indigo-500">{a.id}</td>
                <td className="px-4 py-3 font-medium">{a.name}</td>
                <td className="px-4 py-3 text-slate-500">{a.program}</td>
                <td className="px-4 py-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-amber-600 bg-amber-500/10 px-2 py-0.5 rounded-full">
                    {a.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-slate-500">{a.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}