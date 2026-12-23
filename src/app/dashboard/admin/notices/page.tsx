

// //D:\university-management-system-frontend\src\app\dashboard\admin\notices\page.tsx
// "use client";

// import { DashboardShell } from "@/components/layout/DashboardShell";
// import {
//   TrendingUp, Users, GraduationCap, BookOpen, Building2, Library,
//   ClipboardList, FileText, Wallet, Bell, Mail, Settings, UserCircle,
// } from "lucide-react";

// const adminNav = [
//   { href: "/dashboard/admin", label: "Overview", icon: <TrendingUp size={15} /> },
//   { href: "/dashboard/admin/users", label: "All Users", icon: <Users size={15} /> },
//   { href: "/dashboard/admin/students", label: "Students", icon: <GraduationCap size={15} /> },
//   { href: "/dashboard/admin/instructors", label: "Instructors", icon: <BookOpen size={15} /> },
//   { href: "/dashboard/admin/departments", label: "Departments", icon: <Building2 size={15} /> },
//   { href: "/dashboard/admin/courses", label: "Courses", icon: <Library size={15} /> },
//   { href: "/dashboard/admin/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
//   { href: "/dashboard/admin/results", label: "Results", icon: <FileText size={15} /> },
//   { href: "/dashboard/admin/payments", label: "Payments", icon: <Wallet size={15} /> },
//   { href: "/dashboard/admin/notices", label: "Notices", icon: <Bell size={15} /> },
//   { href: "/dashboard/admin/contact", label: "Contact Msgs", icon: <Mail size={15} /> },
//   { href: "/dashboard/admin/settings", label: "Settings", icon: <Settings size={15} /> },
//   { href: "/dashboard/admin/profile", label: "Profile", icon: <UserCircle size={15} /> },
// ];

// const notices = [
//   { title: "University closed — national holiday", date: "1 Dec 2026", tag: "Holiday" },
//   { title: "Spring registration window announced", date: "28 Nov 2026", tag: "Academic" },
//   { title: "Security advisory: change portal passwords", date: "20 Nov 2026", tag: "Security" },
// ];

// export default function AdminNoticesPage() {
//   return (
//     <DashboardShell title="Global Notices" nav={adminNav} allowedRoles={["ADMIN", "SUPER_ADMIN"]}>
//       <div className="space-y-3">
//         {notices.map((n) => (
//           <div key={n.title} className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] px-5 py-4">
//             <div className="flex items-center justify-between gap-2 mb-1">
//               <span className="text-[10px] uppercase font-semibold tracking-wide text-indigo-500 bg-indigo-500/10 px-2 py-0.5 rounded-full">{n.tag}</span>
//               <span className="text-xs text-slate-500">{n.date}</span>
//             </div>
//             <p className="font-medium">{n.title}</p>
//           </div>
//         ))}
//       </div>
//     </DashboardShell>
//   );
// }

//D:\university-management-system-frontend\src\app\dashboard\admin\notices\page.tsx
"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useAuthStore } from "@/store/authStore";
import {
  TrendingUp,
  Users,
  GraduationCap,
  BookOpen,
  Building2,
  Library,
  ClipboardList,
  FileText,
  Wallet,
  Bell,
  Mail,
  Settings,
  UserCircle,
  Loader2,
  Plus,
  RefreshCw,
  FileUp,
  ExternalLink,
} from "lucide-react";

const adminNav = [
  { href: "/dashboard/admin", label: "Overview", icon: <TrendingUp size={15} /> },
  { href: "/dashboard/admin/users", label: "All Users", icon: <Users size={15} /> },
  { href: "/dashboard/admin/students", label: "Students", icon: <GraduationCap size={15} /> },
  { href: "/dashboard/admin/instructors", label: "Instructors", icon: <BookOpen size={15} /> },
  { href: "/dashboard/admin/departments", label: "Departments", icon: <Building2 size={15} /> },
  { href: "/dashboard/admin/courses", label: "Courses", icon: <Library size={15} /> },
  { href: "/dashboard/admin/enrollment", label: "Enrollment", icon: <ClipboardList size={15} /> },
  { href: "/dashboard/admin/results", label: "Results", icon: <FileText size={15} /> },
  { href: "/dashboard/admin/payments", label: "Payments", icon: <Wallet size={15} /> },
  { href: "/dashboard/admin/notices", label: "Notices", icon: <Bell size={15} /> },
  { href: "/dashboard/admin/contact", label: "Contact Msgs", icon: <Mail size={15} /> },
  { href: "/dashboard/admin/settings", label: "Settings", icon: <Settings size={15} /> },
  { href: "/dashboard/admin/profile", label: "Profile", icon: <UserCircle size={15} /> },
];

type Notice = {
  id: string;
  title: string;
  body?: string | null;
  tag: string;
  pdfUrl?: string | null;
  createdBy?: string | null;
  createdAt: string;
};

export default function AdminNoticesPage() {
  const { accessToken } = useAuthStore();
  const [rows, setRows] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const [title, setTitle] = useState("");
  const [tag, setTag] = useState("General");
  const [body, setBody] = useState("");
  const [file, setFile] = useState<File | null>(null);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/notices", { cache: "no-store" });
      const json = await res.json();
      setRows(json.data || []);
    } catch {
      setRows([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setMsg("");
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append("title", title.trim());
      fd.append("tag", tag.trim() || "General");
      fd.append("body", body.trim());
      if (file) fd.append("file", file);

      const res = await fetch("/api/v1/notices", {
        method: "POST",
        headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
        body: fd,
      });
      const json = await res.json();
      if (!res.ok) {
        setErr(json.message || "Failed");
        return;
      }
      setMsg("Notice published");
      setTitle("");
      setBody("");
      setTag("General");
      setFile(null);
      setShowForm(false);
      await load();
    } catch {
      setErr("Network error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <DashboardShell
      title="Global Notices"
      nav={adminNav}
      allowedRoles={["ADMIN", "SUPER_ADMIN"]}
    >
      <div className="flex flex-wrap gap-3 mb-4">
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="btn-primary inline-flex items-center gap-2 text-sm"
        >
          <Plus size={16} /> Add Notice
        </button>
        <button
          type="button"
          onClick={() => load()}
          className="btn-secondary inline-flex items-center gap-2 text-sm"
        >
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      {(msg || err) && (
        <p className={`mb-3 text-sm ${err ? "text-red-500" : "text-emerald-600"}`}>
          {err || msg}
        </p>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5 space-y-4 max-w-2xl"
        >
          <div>
            <label className="block text-xs font-medium mb-1">
              Notice headline
            </label>
            <input
              className="input"
              placeholder="e.g. Spring registration window announced"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">Tag</label>
            <select
              className="input"
              value={tag}
              onChange={(e) => setTag(e.target.value)}
            >
              <option>General</option>
              <option>Academic</option>
              <option>Holiday</option>
              <option>Exam</option>
              <option>Security</option>
              <option>Finance</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">
              Notice text (auto PDF)
            </label>
            <textarea
              className="input min-h-[120px]"
              placeholder="Write notice body… PDF will be generated automatically if no file is uploaded."
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">
              Or upload PDF
            </label>
            <label className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 dark:border-white/15 px-4 py-8 cursor-pointer hover:bg-slate-50 dark:hover:bg-white/[0.03]">
              <FileUp className="h-6 w-6 text-indigo-500" />
              <span className="text-sm text-slate-500">
                {file ? file.name : "Choose PDF file"}
              </span>
              <input
                type="file"
                accept="application/pdf"
                className="hidden"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
            </label>
            <p className="text-[11px] text-slate-400 mt-1">
              If both text and PDF are given, uploaded PDF is used.
            </p>
          </div>

          <div className="flex gap-2">
            <button type="submit" disabled={saving} className="btn-primary text-sm">
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Publish notice"
              )}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="btn-secondary text-sm"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="py-16 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto">
          <table className="w-full text-sm min-w-[800px]">
            <thead className="bg-slate-50 dark:bg-white/[0.03] text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Headline</th>
                <th className="px-4 py-3">Tag</th>
                <th className="px-4 py-3">By</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">PDF</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-slate-500">
                    No notices yet.
                  </td>
                </tr>
              ) : (
                rows.map((n) => (
                  <tr key={n.id}>
                    <td className="px-4 py-3 font-medium max-w-[280px]">
                      {n.title}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-[10px] uppercase font-semibold text-indigo-500 bg-indigo-500/10 px-2 py-0.5 rounded-full">
                        {n.tag}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {n.createdBy || "—"}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                      {new Date(n.createdAt).toLocaleString("en-GB")}
                    </td>
                    <td className="px-4 py-3">
                      {n.pdfUrl ? (
                        <a
                          href={n.pdfUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-indigo-600 text-xs font-medium hover:underline"
                        >
                          <ExternalLink size={14} /> View PDF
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