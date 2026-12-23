// //D:\university-management-system-frontend\src\app\dashboard\admin\contact\page.tsx
// "use client";

// import { useEffect, useState } from "react";
// import { DashboardShell } from "@/components/layout/DashboardShell";
// import { useAuthStore } from "@/store/authStore";
// import {
//   TrendingUp, Users, GraduationCap, BookOpen, Building2, Library,
//   ClipboardList, FileText, Wallet, Bell, Mail, Settings, UserCircle, Loader2,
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

// type Msg = {
//   id: string;
//   name: string;
//   email: string;
//   message: string;
//   status: string;
//   createdAt: string;
// };

// export default function AdminContactPage() {
//   const { accessToken } = useAuthStore();
//   const [rows, setRows] = useState<Msg[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     (async () => {
//       try {
//         const res = await fetch("/api/v1/contact", {
//           headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
//         });
//         const json = await res.json();
//         if (res.ok) setRows(json.data || []);
//       } catch {}
//       finally { setLoading(false); }
//     })();
//   }, [accessToken]);

//   return (
//     <DashboardShell title="Contact Messages" nav={adminNav} allowedRoles={["ADMIN", "SUPER_ADMIN"]}>
//       {loading ? (
//         <div className="py-16 flex justify-center"><Loader2 className="h-8 w-8 animate-spin text-indigo-500" /></div>
//       ) : (
//         <div className="space-y-3">
//           {rows.length === 0 ? (
//             <p className="text-sm text-slate-500 py-10 text-center">Show All contact messages yet.</p>
//           ) : (
//             rows.map((m) => (
//               <div key={m.id} className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5">
//                 <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
//                   <p className="font-medium">{m.name}</p>
//                   <span className="text-xs text-slate-500">
//                     {new Date(m.createdAt).toLocaleString("en-GB")}
//                   </span>
//                 </div>
//                 <p className="text-xs text-indigo-500 mb-2">{m.email}</p>
//                 <p className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-wrap">{m.message}</p>
//                 <span className="inline-block mt-3 text-[10px] uppercase font-semibold tracking-wide text-slate-500 bg-slate-500/10 px-2 py-0.5 rounded-full">
//                   {m.status}
//                 </span>
//               </div>
//             ))
//           )}
//         </div>
//       )}
//     </DashboardShell>
//   );
// }

// D:\university-management-system-frontend\src\app\dashboard\admin\contact\page.tsx
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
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
  Search,
  RefreshCw,
  Eye,
  CheckCircle2,
  Copy,
  Check,
  X,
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

type Msg = {
  id: string;
  name: string;
  email: string;
  message: string;
  status: string;
  createdAt: string;
  updatedAt?: string;
};

const STATUS_STYLES: Record<string, string> = {
  NEW: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  READ: "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30",
  RESOLVED: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
};

export default function AdminContactPage() {
  const { accessToken } = useAuthStore();
  const [rows, setRows] = useState<Msg[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [selectedMsg, setSelectedMsg] = useState<Msg | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadMessages = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/contact", {
        headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
        cache: "no-store",
      });
      const json = await res.json();
      if (res.ok) {
        setRows(Array.isArray(json.data) ? json.data : []);
      }
    } catch {
      // Keep existing table state on transient error
    } finally {
      setLoading(false);
    }
  }, [accessToken]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((m) => {
      const matchesStatus = statusFilter === "ALL" || m.status === statusFilter;
      const matchesQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.message.toLowerCase().includes(q) ||
        m.id.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [rows, search, statusFilter]);

  const updateStatus = async (id: string, status: "READ" | "RESOLVED") => {
    setUpdatingId(id);
    try {
      const res = await fetch("/api/v1/contact", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        const json = await res.json();
        setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...json.data } : r)));
        if (selectedMsg?.id === id) {
          setSelectedMsg((prev) => (prev ? { ...prev, status } : null));
        }
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const handleCopyEmail = (id: string, email: string) => {
    navigator.clipboard?.writeText(email);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <DashboardShell title="Contact Messages" nav={adminNav} allowedRoles={["ADMIN", "SUPER_ADMIN"]}>
      {/* Top toolbar */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {["ALL", "NEW", "READ", "RESOLVED"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                statusFilter === st
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, message..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-white/[0.03] dark:text-white"
            />
          </div>
          <button
            type="button"
            onClick={loadMessages}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
        </div>
      ) : filteredRows.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white py-12 text-center text-sm text-slate-500 dark:border-white/10 dark:bg-white/[0.03]">
          No contact messages found.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400">
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">Sender</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Message</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Submitted</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/10">
              {filteredRows.map((m, idx) => (
                <tr
                  key={m.id}
                  className="transition hover:bg-indigo-50/40 dark:hover:bg-white/[0.03]"
                >
                  <td className="px-4 py-3.5 text-xs font-medium text-slate-400">
                    {idx + 1}
                  </td>
                  <td className="px-4 py-3.5 font-medium text-slate-900 dark:text-white whitespace-nowrap">
                    {m.name}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <a
                        href={`mailto:${m.email}`}
                        className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                      >
                        {m.email}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyEmail(m.id, m.email)}
                        title="Copy email"
                        className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10"
                      >
                        {copiedId === m.id ? (
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </td>
                  <td className="max-w-xs px-4 py-3.5 text-xs text-slate-600 dark:text-slate-300">
                    <p className="line-clamp-2 whitespace-pre-wrap">{m.message}</p>
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                        STATUS_STYLES[m.status] ||
                        "border-slate-300 bg-slate-100 text-slate-600"
                      }`}
                    >
                      {m.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-slate-500 whitespace-nowrap">
                    {new Date(m.createdAt).toLocaleString("en-GB")}
                  </td>
                  <td className="px-4 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelectedMsg(m)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:text-slate-200"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View
                      </button>
                      {m.status !== "RESOLVED" && (
                        <button
                          type="button"
                          disabled={updatingId === m.id}
                          onClick={() => updateStatus(m.id, "RESOLVED")}
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Resolve
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Detail modal */}
      {selectedMsg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-white/10 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {selectedMsg.name}
                </h3>
                <p className="text-xs text-indigo-600 dark:text-indigo-400">
                  {selectedMsg.email}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMsg(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm whitespace-pre-wrap text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200">
              {selectedMsg.message}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>Status: {selectedMsg.status}</span>
              <span>{new Date(selectedMsg.createdAt).toLocaleString("en-GB")}</span>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              {selectedMsg.status === "NEW" && (
                <button
                  type="button"
                  onClick={() => updateStatus(selectedMsg.id, "READ")}
                  className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:text-slate-200"
                >
                  Mark as Read
                </button>
              )}
              {selectedMsg.status !== "RESOLVED" && (
                <button
                  type="button"
                  onClick={() => updateStatus(selectedMsg.id, "RESOLVED")}
                  className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  Mark Resolved
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}