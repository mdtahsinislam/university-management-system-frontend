// //D:\university-management-system-frontend\src\app\dashboard\department\information\page.tsx
// //D:\university-management-system-frontend\src\app\dashboard\department\information\page.tsx

// 'use client';

// import React, { useMemo, useState } from 'react';
// import {
//   Sparkles,
//   Building2,
//   Users,
//   BookOpen,
//   Award,
//   Search,
//   MapPin,
//   Clock,
//   FlaskConical,
//   GraduationCap,
//   ChevronRight,
//   ExternalLink,
// } from 'lucide-react';

// interface LabRoom {
//   code: string;
//   name: string;
//   capacity: number;
//   status: 'Active' | 'Maintenance';
//   focus: string;
// }

// interface FacultyLead {
//   name: string;
//   role: string;
//   specialization: string;
//   room: string;
//   email: string;
// }

// const STATS = [
//   { label: 'Active Students', value: '1,240', delta: '+6.4% this term', icon: Users },
//   { label: 'Faculty Members', value: '38', delta: '14 PhD holders', icon: GraduationCap },
//   { label: 'Courses Offered', value: '64', delta: 'UG & PG tracks', icon: BookOpen },
//   { label: 'Research Labs', value: '7', delta: 'High-speed fiber', icon: FlaskConical },
// ];

// const LABS: LabRoom[] = [
//   {
//     code: 'CS-301',
//     name: 'AI & Machine Learning Lab',
//     capacity: 48,
//     status: 'Active',
//     focus: 'GPU Clusters, Vision, NLP',
//   },
//   {
//     code: 'CS-304',
//     name: 'Networks & Security Lab',
//     capacity: 40,
//     status: 'Active',
//     focus: 'SDN, Cryptography, SOC',
//   },
//   {
//     code: 'CS-308',
//     name: 'Systems & Embedded Lab',
//     capacity: 36,
//     status: 'Maintenance',
//     focus: 'FPGA, IoT, RTOS',
//   },
//   {
//     code: 'CS-312',
//     name: 'Software Engineering Studio',
//     capacity: 52,
//     status: 'Active',
//     focus: 'Cloud Native, DevOps, QA',
//   },
// ];

// const FACULTY: FacultyLead[] = [
//   {
//     name: 'Dr. Farhana Rahman',
//     role: 'Department Chair',
//     specialization: 'Distributed Systems & Cloud',
//     room: 'Academic B-302',
//     email: 'chair.cs@uniportal.edu',
//   },
//   {
//     name: 'Prof. Tanvir Ahmed',
//     role: 'Undergraduate Coordinator',
//     specialization: 'Algorithms & Graph Theory',
//     room: 'Academic B-305',
//     email: 'ug.cs@uniportal.edu',
//   },
//   {
//     name: 'Dr. Nusrat Jahan',
//     role: 'Research Lead',
//     specialization: 'Applied AI & Medical Imaging',
//     room: 'Academic B-309',
//     email: 'research.cs@uniportal.edu',
//   },
// ];

// export default function DepartmentInformationPage() {
//   const [activeTab, setActiveTab] = useState<'overview' | 'labs' | 'faculty'>('overview');
//   const [query, setQuery] = useState('');

//   const filteredLabs = useMemo(() => {
//     const q = query.trim().toLowerCase();
//     if (!q) return LABS;
//     return LABS.filter(
//       (lab) =>
//         lab.code.toLowerCase().includes(q) ||
//         lab.name.toLowerCase().includes(q) ||
//         lab.focus.toLowerCase().includes(q)
//     );
//   }, [query]);

//   const filteredFaculty = useMemo(() => {
//     const q = query.trim().toLowerCase();
//     if (!q) return FACULTY;
//     return FACULTY.filter(
//       (person) =>
//         person.name.toLowerCase().includes(q) ||
//         person.role.toLowerCase().includes(q) ||
//         person.specialization.toLowerCase().includes(q)
//     );
//   }, [query]);

//   return (
//     <div className="relative min-h-screen overflow-hidden bg-[#f6f7fb] text-slate-900">
//       {/* Ambient glowing background blobs */}
//       <div className="pointer-events-none absolute -top-36 left-1/2 h-[440px] w-[860px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-300/35 via-violet-300/30 to-sky-300/35 blur-3xl" />
//       <div className="pointer-events-none absolute bottom-0 right-0 h-[340px] w-[340px] rounded-full bg-indigo-400/15 blur-3xl" />

//       <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
//           <div>
//             <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-indigo-700 shadow-sm backdrop-blur">
//               <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
//               Department Directory & Profile
//             </div>
//             <h1 className="bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-700 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-5xl">
//               Department Information
//             </h1>
//             <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
//               Accredited academic profile, facilities, leadership, and live operational status for
//               the Computer Science & Engineering department.
//             </p>
//           </div>

//           <div className="inline-flex items-center gap-2 self-start rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-indigo-600/25 md:self-auto">
//             <Award className="h-4 w-4 text-indigo-100" />
//             Accredited • Fall/Spring 2026
//           </div>
//         </div>

//         {/* KPI Cards */}
//         <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
//           {STATS.map((stat) => {
//             const Icon = stat.icon;
//             return (
//               <div
//                 key={stat.label}
//                 className="group rounded-2xl border border-white/85 bg-white/85 p-5 shadow-[0_12px_32px_-14px_rgba(79,70,229,0.2)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-200"
//               >
//                 <div className="flex items-center justify-between">
//                   <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
//                     {stat.label}
//                   </span>
//                   <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-500/25 transition-transform duration-300 group-hover:scale-105">
//                     <Icon className="h-4 w-4" />
//                   </div>
//                 </div>
//                 <p className="mt-3 text-3xl font-bold text-slate-900">{stat.value}</p>
//                 <p className="mt-1 text-xs font-medium text-indigo-600">{stat.delta}</p>
//               </div>
//             );
//           })}
//         </div>

//         {/* Filter & Navigation Bar */}
//         <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-white/90 bg-white/85 p-3 shadow-[0_10px_30px_-14px_rgba(79,70,229,0.18)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
//           <div className="flex flex-wrap gap-1.5">
//             {(
//               [
//                 { id: 'overview', label: 'Overview' },
//                 { id: 'labs', label: 'Labs & Rooms' },
//                 { id: 'faculty', label: 'Leadership' },
//               ] as const
//             ).map((tab) => {
//               const active = activeTab === tab.id;
//               return (
//                 <button
//                   key={tab.id}
//                   type="button"
//                   onClick={() => setActiveTab(tab.id)}
//                   className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
//                     active
//                       ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
//                       : 'text-slate-600 hover:bg-indigo-50/70 hover:text-indigo-700'
//                   }`}
//                 >
//                   {tab.label}
//                 </button>
//               );
//             })}
//           </div>

//           <div className="relative w-full sm:w-72">
//             <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
//             <input
//               type="text"
//               value={query}
//               onChange={(e) => setQuery(e.target.value)}
//               placeholder="Search labs, rooms, faculty..."
//               className="w-full rounded-xl border border-slate-200/90 bg-slate-50/80 py-2 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15"
//             />
//           </div>
//         </div>

//         {/* Tab Content */}
//         {activeTab === 'overview' && (
//           <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
//             <div className="rounded-3xl border border-white/90 bg-white/90 p-6 shadow-[0_18px_45px_-16px_rgba(79,70,229,0.2)] backdrop-blur-xl sm:p-8 lg:col-span-7">
//               <div className="flex items-center gap-2.5 text-indigo-700">
//                 <Building2 className="h-5 w-5" />
//                 <h2 className="text-lg font-bold text-slate-900">Academic Charter & Mission</h2>
//               </div>
//               <p className="mt-4 text-sm leading-relaxed text-slate-600">
//                 The department delivers outcome-based undergraduate and graduate programs focused on
//                 software engineering, artificial intelligence, cybersecurity, and high-availability
//                 systems. Students collaborate across capstone studios, faculty research groups, and
//                 industry-sponsored labs.
//               </p>

//               <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
//                 <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-4">
//                   <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
//                     Campus Location
//                   </p>
//                   <p className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-900">
//                     <MapPin className="h-4 w-4 text-indigo-600" />
//                     Academic Building B, Floor 3
//                   </p>
//                   <p className="mt-1 text-xs text-slate-500">Dhaka, Bangladesh</p>
//                 </div>

//                 <div className="rounded-2xl border border-violet-100 bg-violet-50/50 p-4">
//                   <p className="text-xs font-semibold uppercase tracking-wider text-violet-700">
//                     Advising Hours
//                   </p>
//                   <p className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-900">
//                     <Clock className="h-4 w-4 text-violet-600" />
//                     Sun–Thu, 9:00 AM – 5:00 PM
//                   </p>
//                   <p className="mt-1 text-xs text-slate-500">Walk-ins & portal bookings</p>
//                 </div>
//               </div>
//             </div>

//             <div className="flex flex-col justify-between rounded-3xl border border-indigo-100/80 bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-700 p-6 text-white shadow-xl shadow-indigo-600/25 sm:p-8 lg:col-span-5">
//               <div>
//                 <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-indigo-100">
//                   Quick Actions
//                 </span>
//                 <h2 className="mt-4 text-2xl font-bold">Department Resources</h2>
//                 <p className="mt-2 text-sm text-indigo-100/90">
//                   Jump directly to lab schedules, curriculum guides, or the support desk.
//                 </p>

//                 <div className="mt-6 space-y-3">
//                   <button
//                     type="button"
//                     onClick={() => setActiveTab('labs')}
//                     className="flex w-full items-center justify-between rounded-2xl bg-white/12 px-4 py-3.5 text-left text-sm font-semibold transition hover:bg-white/20"
//                   >
//                     <span>Inspect Active Labs & Capacity</span>
//                     <ChevronRight className="h-4 w-4" />
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => setActiveTab('faculty')}
//                     className="flex w-full items-center justify-between rounded-2xl bg-white/12 px-4 py-3.5 text-left text-sm font-semibold transition hover:bg-white/20"
//                   >
//                     <span>View Faculty Coordinators</span>
//                     <ChevronRight className="h-4 w-4" />
//                   </button>
//                   <a
//                     href="/dashboard/department/contacts"
//                     className="flex w-full items-center justify-between rounded-2xl bg-white px-4 py-3.5 text-left text-sm font-semibold text-indigo-700 shadow-md transition hover:bg-indigo-50"
//                   >
//                     <span>Open Contact Desk</span>
//                     <ExternalLink className="h-4 w-4" />
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {activeTab === 'labs' && (
//           <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
//             {filteredLabs.map((lab) => (
//               <div
//                 key={lab.code}
//                 className="rounded-2xl border border-white/90 bg-white/90 p-5 shadow-[0_12px_32px_-14px_rgba(79,70,229,0.18)] backdrop-blur-xl"
//               >
//                 <div className="flex items-start justify-between gap-3">
//                   <div>
//                     <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">
//                       {lab.code}
//                     </span>
//                     <h3 className="mt-2.5 text-base font-bold text-slate-900">{lab.name}</h3>
//                     <p className="mt-1 text-xs text-slate-500">{lab.focus}</p>
//                   </div>
//                   <span
//                     className={`rounded-full px-3 py-1 text-xs font-semibold ${
//                       lab.status === 'Active'
//                         ? 'bg-emerald-50 text-emerald-700'
//                         : 'bg-amber-50 text-amber-700'
//                     }`}
//                   >
//                     {lab.status}
//                   </span>
//                 </div>
//                 <div className="mt-4 border-t border-slate-100 pt-3 text-xs font-medium text-slate-600">
//                   Capacity: <span className="font-semibold text-slate-900">{lab.capacity} seats</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         {activeTab === 'faculty' && (
//           <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
//             {filteredFaculty.map((person) => (
//               <div
//                 key={person.email}
//                 className="rounded-2xl border border-white/90 bg-white/90 p-5 shadow-[0_12px_32px_-14px_rgba(79,70,229,0.18)] backdrop-blur-xl"
//               >
//                 <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
//                   {person.role}
//                 </p>
//                 <h3 className="mt-1.5 text-lg font-bold text-slate-900">{person.name}</h3>
//                 <p className="mt-1 text-sm text-slate-600">{person.specialization}</p>
//                 <div className="mt-4 space-y-1 border-t border-slate-100 pt-3 text-xs text-slate-500">
//                   <p>Room: {person.room}</p>
//                   <p className="font-medium text-indigo-700">{person.email}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


// D:\university-management-system-frontend\src\app\dashboard\department\information\page.tsx
'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Building2,
  Users,
  BookOpen,
  Award,
  Search,
  MapPin,
  Clock,
  FlaskConical,
  GraduationCap,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';

interface LabRoom {
  code: string;
  name: string;
  capacity: number;
  status: 'Active' | 'Maintenance';
  focus: string;
}

interface FacultyLead {
  name: string;
  role: string;
  specialization: string;
  room: string;
  email: string;
}

const STATS = [
  { label: 'Active Students', value: '1,240', delta: '+6.4% this term', icon: Users },
  { label: 'Faculty Members', value: '38', delta: '14 PhD holders', icon: GraduationCap },
  { label: 'Courses Offered', value: '64', delta: 'UG & PG tracks', icon: BookOpen },
  { label: 'Research Labs', value: '7', delta: 'High-speed fiber', icon: FlaskConical },
];

const LABS: LabRoom[] = [
  {
    code: 'CS-301',
    name: 'AI & Machine Learning Lab',
    capacity: 48,
    status: 'Active',
    focus: 'GPU Clusters, Vision, NLP',
  },
  {
    code: 'CS-304',
    name: 'Networks & Security Lab',
    capacity: 40,
    status: 'Active',
    focus: 'SDN, Cryptography, SOC',
  },
  {
    code: 'CS-308',
    name: 'Systems & Embedded Lab',
    capacity: 36,
    status: 'Maintenance',
    focus: 'FPGA, IoT, RTOS',
  },
  {
    code: 'CS-312',
    name: 'Software Engineering Studio',
    capacity: 52,
    status: 'Active',
    focus: 'Cloud Native, DevOps, QA',
  },
];

const FACULTY: FacultyLead[] = [
  {
    name: 'Dr. Farhana Rahman',
    role: 'Department Chair',
    specialization: 'Distributed Systems & Cloud',
    room: 'Academic B-302',
    email: 'chair.cs@uniportal.edu',
  },
  {
    name: 'Prof. Tanvir Ahmed',
    role: 'Undergraduate Coordinator',
    specialization: 'Algorithms & Graph Theory',
    room: 'Academic B-305',
    email: 'ug.cs@uniportal.edu',
  },
  {
    name: 'Dr. Nusrat Jahan',
    role: 'Research Lead',
    specialization: 'Applied AI & Medical Imaging',
    room: 'Academic B-309',
    email: 'research.cs@uniportal.edu',
  },
];

export default function DepartmentInformationPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'labs' | 'faculty'>('overview');
  const [query, setQuery] = useState('');

  const filteredLabs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LABS;
    return LABS.filter(
      (lab) =>
        lab.code.toLowerCase().includes(q) ||
        lab.name.toLowerCase().includes(q) ||
        lab.focus.toLowerCase().includes(q)
    );
  }, [query]);

  const filteredFaculty = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FACULTY;
    return FACULTY.filter(
      (person) =>
        person.name.toLowerCase().includes(q) ||
        person.role.toLowerCase().includes(q) ||
        person.specialization.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f6f7fb] text-slate-900">
      <div className="pointer-events-none absolute -top-36 left-1/2 h-[440px] w-[860px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-300/35 via-violet-300/30 to-sky-300/35 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[340px] w-[340px] rounded-full bg-indigo-400/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-indigo-700 shadow-sm backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
              UniPortal &gt; Departments &gt; Information
            </div>
            <h1 className="bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-700 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-5xl">
              Department Information
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Accredited academic profile, facilities, leadership, and live operational status for
              the Computer Science &amp; Engineering department.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-indigo-600/25 md:self-auto">
            <Award className="h-4 w-4 text-indigo-100" />
            Accredited • Fall/Spring 2026
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="group rounded-2xl border border-white/85 bg-white/85 p-5 shadow-[0_12px_32px_-14px_rgba(79,70,229,0.2)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-200"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {stat.label}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-500/25 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <p className="mt-3 text-3xl font-bold text-slate-900">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-indigo-600">{stat.delta}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-white/90 bg-white/85 p-3 shadow-[0_10px_30px_-14px_rgba(79,70,229,0.18)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'overview', label: 'Overview' },
                { id: 'labs', label: 'Labs & Rooms' },
                { id: 'faculty', label: 'Leadership' },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                      : 'text-slate-600 hover:bg-indigo-50/70 hover:text-indigo-700'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search labs, rooms, faculty..."
              className="w-full rounded-xl border border-slate-200/90 bg-slate-50/80 py-2 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15"
            />
          </div>
        </div>

        {activeTab === 'overview' && (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-3xl border border-white/90 bg-white/90 p-6 shadow-[0_18px_45px_-16px_rgba(79,70,229,0.2)] backdrop-blur-xl sm:p-8 lg:col-span-7">
              <div className="flex items-center gap-2.5 text-indigo-700">
                <Building2 className="h-5 w-5" />
                <h2 className="text-lg font-bold text-slate-900">Academic Charter &amp; Mission</h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                The department delivers outcome-based undergraduate and graduate programs focused on
                software engineering, artificial intelligence, cybersecurity, and high-availability
                systems. Students collaborate across capstone studios, faculty research groups, and
                industry-sponsored labs.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
                    Campus Location
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                    <MapPin className="h-4 w-4 text-indigo-600" />
                    Academic Building B, Floor 3
                  </p>
                  <p className="mt-1 text-xs text-slate-500">Dhaka, Bangladesh</p>
                </div>

                <div className="rounded-2xl border border-violet-100 bg-violet-50/50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-violet-700">
                    Advising Hours
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                    <Clock className="h-4 w-4 text-violet-600" />
                    Sun–Thu, 9:00 AM – 5:00 PM
                  </p>
                  <p className="mt-1 text-xs text-slate-500">Walk-ins &amp; portal bookings</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-indigo-100/80 bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-700 p-6 text-white shadow-xl shadow-indigo-600/25 sm:p-8 lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-indigo-100">
                  Quick Actions
                </span>
                <h2 className="mt-4 text-2xl font-bold">Department Resources</h2>
                <p className="mt-2 text-sm text-indigo-100/90">
                  Jump directly to lab schedules, curriculum guides, or the support desk.
                </p>

                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab('labs')}
                    className="flex w-full items-center justify-between rounded-2xl bg-white/15 px-4 py-3.5 text-left text-sm font-semibold transition hover:bg-white/25"
                  >
                    <span>Inspect Active Labs &amp; Capacity</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('faculty')}
                    className="flex w-full items-center justify-between rounded-2xl bg-white/15 px-4 py-3.5 text-left text-sm font-semibold transition hover:bg-white/25"
                  >
                    <span>View Faculty Coordinators</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <Link
                    href="/dashboard/department/contacts"
                    className="flex w-full items-center justify-between rounded-2xl bg-white px-4 py-3.5 text-left text-sm font-semibold text-indigo-700 shadow-md transition hover:bg-indigo-50"
                  >
                    <span>Open Contact Desk</span>
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'labs' && (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredLabs.map((lab) => (
              <div
                key={lab.code}
                className="rounded-2xl border border-white/90 bg-white/90 p-5 shadow-[0_12px_32px_-14px_rgba(79,70,229,0.18)] backdrop-blur-xl"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">
                      {lab.code}
                    </span>
                    <h3 className="mt-2.5 text-base font-bold text-slate-900">{lab.name}</h3>
                    <p className="mt-1 text-xs text-slate-500">{lab.focus}</p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      lab.status === 'Active'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {lab.status}
                  </span>
                </div>
                <div className="mt-4 border-t border-slate-100 pt-3 text-xs font-medium text-slate-600">
                  Capacity: <span className="font-semibold text-slate-900">{lab.capacity} seats</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'faculty' && (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {filteredFaculty.map((person) => (
              <div
                key={person.email}
                className="rounded-2xl border border-white/90 bg-white/90 p-5 shadow-[0_12px_32px_-14px_rgba(79,70,229,0.18)] backdrop-blur-xl"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                  {person.role}
                </p>
                <h3 className="mt-1.5 text-lg font-bold text-slate-900">{person.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{person.specialization}</p>
                <div className="mt-4 space-y-1 border-t border-slate-100 pt-3 text-xs text-slate-500">
                  <p>Room: {person.room}</p>
                  <p className="font-medium text-indigo-700">{person.email}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}