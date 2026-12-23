




// // // //D:\university-management-system-frontend\src\app\pricing\page.tsx

// // // "use client";

// // // import { useState } from "react";
// // // import { Navbar } from "@/components/layout/Navbar";
// // // import { CreditCard, Check, X, Smartphone } from "lucide-react";
// // // import { Footer } from "@/components/layout/Footer";

// // // const plans = [
// // //   // Undergraduate
// // //   {
// // //     name: "Undergraduate (General)",
// // //     price: "৳45,000",
// // //     period: "per semester",
// // //     features: ["Full course load", "Library access", "Student portal", "Exam & results", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Undergraduate (CSE)",
// // //     price: "৳55,000",
// // //     period: "per semester",
// // //     features: ["CSE labs", "Project support", "Student portal", "Exam & results", "Stripe / bKash payment"],
// // //     highlight: true,
// // //   },
// // //   {
// // //     name: "Undergraduate (Software Eng.)",
// // //     price: "৳54,000",
// // //     period: "per semester",
// // //     features: ["Dev tools license", "Capstone project", "Student portal", "Industry mentors", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Undergraduate (EEE)",
// // //     price: "৳52,000",
// // //     period: "per semester",
// // //     features: ["Lab access", "Workshop sessions", "Student portal", "Exam & results", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Undergraduate (Civil)",
// // //     price: "৳50,000",
// // //     period: "per semester",
// // //     features: ["Survey labs", "Field visits", "Student portal", "Exam & results", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Undergraduate (Mechanical)",
// // //     price: "৳51,000",
// // //     period: "per semester",
// // //     features: ["Workshop access", "CAD software", "Student portal", "Exam & results", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Undergraduate (BBA)",
// // //     price: "৳48,000",
// // //     period: "per semester",
// // //     features: ["Business seminars", "Case studies", "Student portal", "Exam & results", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Undergraduate (BBA Finance)",
// // //     price: "৳49,000",
// // //     period: "per semester",
// // //     features: ["Finance lab", "Market simulation", "Student portal", "Career cell", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Undergraduate (Pharmacy)",
// // //     price: "৳58,000",
// // //     period: "per semester",
// // //     features: ["Lab & practicals", "Clinical exposure", "Student portal", "Exam & results", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Undergraduate (English)",
// // //     price: "৳40,000",
// // //     period: "per semester",
// // //     features: ["Language lab", "Library access", "Student portal", "Exam & results", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Undergraduate (Mathematics)",
// // //     price: "৳42,000",
// // //     period: "per semester",
// // //     features: ["Tutorial support", "Library access", "Student portal", "Exam & results", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Undergraduate (Law — LL.B.)",
// // //     price: "৳46,000",
// // //     period: "per semester",
// // //     features: ["Moot court", "Legal clinic", "Student portal", "Exam & results", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Undergraduate (Architecture)",
// // //     price: "৳60,000",
// // //     period: "per semester",
// // //     features: ["Design studio", "Software suite", "Student portal", "Jury sessions", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Undergraduate (Nursing)",
// // //     price: "৳47,000",
// // //     period: "per semester",
// // //     features: ["Clinical rotation", "Simulation lab", "Student portal", "Exam & results", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Undergraduate (Economics)",
// // //     price: "৳43,000",
// // //     period: "per semester",
// // //     features: ["Data lab", "Seminar series", "Student portal", "Exam & results", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Undergraduate (Physics)",
// // //     price: "৳44,000",
// // //     period: "per semester",
// // //     features: ["Physics labs", "Research intro", "Student portal", "Exam & results", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Undergraduate (Chemistry)",
// // //     price: "৳44,000",
// // //     period: "per semester",
// // //     features: ["Chemistry labs", "Safety training", "Student portal", "Exam & results", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Undergraduate (Textile)",
// // //     price: "৳48,000",
// // //     period: "per semester",
// // //     features: ["Mill visits", "Lab access", "Student portal", "Exam & results", "Stripe / bKash payment"],
// // //   },

// // //   // Graduate
// // //   {
// // //     name: "Graduate (M.Sc. CSE)",
// // //     price: "৳65,000",
// // //     period: "per semester",
// // //     features: ["Research labs", "Thesis support", "Student portal", "Conference access", "Stripe / bKash payment"],
// // //     highlight: true,
// // //   },
// // //   {
// // //     name: "Graduate (M.Sc. Data Science)",
// // //     price: "৳68,000",
// // //     period: "per semester",
// // //     features: ["GPU lab access", "Industry dataset", "Thesis support", "Student portal", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Graduate (M.Sc. EEE)",
// // //     price: "৳62,000",
// // //     period: "per semester",
// // //     features: ["Advanced labs", "Thesis support", "Student portal", "Seminar series", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Graduate (MBA)",
// // //     price: "৳70,000",
// // //     period: "per semester",
// // //     features: ["Industry mentors", "Case competitions", "Student portal", "Career cell", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Graduate (Executive MBA)",
// // //     price: "৳85,000",
// // //     period: "per semester",
// // //     features: ["Weekend classes", "Executive network", "Student portal", "Leadership workshops", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Graduate (M.A. English)",
// // //     price: "৳45,000",
// // //     period: "per semester",
// // //     features: ["Research guidance", "Library access", "Student portal", "Thesis support", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Graduate (M.Pharm)",
// // //     price: "৳68,000",
// // //     period: "per semester",
// // //     features: ["Research lab", "Thesis support", "Student portal", "Industry visit", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Graduate (LL.M.)",
// // //     price: "৳50,000",
// // //     period: "per semester",
// // //     features: ["Research seminars", "Law library", "Student portal", "Thesis support", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Graduate (M.Arch)",
// // //     price: "৳72,000",
// // //     period: "per semester",
// // //     features: ["Design studio", "Thesis support", "Student portal", "Exhibition", "Stripe / bKash payment"],
// // //   },

// // //   // Certificates & Diplomas
// // //   {
// // //     name: "Certificate — Web Development",
// // //     price: "৳15,000",
// // //     period: "per program",
// // //     features: ["12-week course", "Digital certificate", "Portal access", "Project review", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Certificate — Data Science",
// // //     price: "৳18,000",
// // //     period: "per program",
// // //     features: ["Hands-on projects", "Digital certificate", "Portal access", "Mentor support", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Certificate — Cybersecurity",
// // //     price: "৳20,000",
// // //     period: "per program",
// // //     features: ["Lab simulations", "Digital certificate", "Portal access", "Capstone", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Certificate — Digital Marketing",
// // //     price: "৳12,000",
// // //     period: "per program",
// // //     features: ["Live campaigns", "Digital certificate", "Portal access", "Flexible schedule", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Certificate — Graphic Design",
// // //     price: "৳14,000",
// // //     period: "per program",
// // //     features: ["Design studio", "Digital certificate", "Portal access", "Portfolio review", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Certificate — Spoken English",
// // //     price: "৳8,000",
// // //     period: "per program",
// // //     features: ["Speaking practice", "Digital certificate", "Portal access", "Flexible schedule", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Diploma — Computer Science",
// // //     price: "৳35,000",
// // //     period: "per year",
// // //     features: ["Core CS modules", "Lab access", "Student portal", "Final project", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Diploma — Business Studies",
// // //     price: "৳32,000",
// // //     period: "per year",
// // //     features: ["Business modules", "Case studies", "Student portal", "Internship support", "Stripe / bKash payment"],
// // //   },

// // //   // Special Packages
// // //   {
// // //     name: "Evening Program (Undergraduate)",
// // //     price: "৳38,000",
// // //     period: "per semester",
// // //     features: ["Evening classes", "Library access", "Student portal", "Exam & results", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Weekend MBA",
// // //     price: "৳55,000",
// // //     period: "per semester",
// // //     features: ["Weekend classes", "Executive network", "Student portal", "Career cell", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "International Student Fee",
// // //     price: "$1,200",
// // //     period: "per semester",
// // //     features: ["Full course load", "Visa support desk", "Student portal", "Hostel priority", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Hostel + Mess Package",
// // //     price: "৳25,000",
// // //     period: "per semester",
// // //     features: ["Shared room", "3 meals/day", "Wi-Fi", "Security", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Single Room Hostel",
// // //     price: "৳40,000",
// // //     period: "per semester",
// // //     features: ["Private room", "3 meals/day", "Wi-Fi", "Laundry access", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Lab & Resource Fee",
// // //     price: "৳5,000",
// // //     period: "per semester",
// // //     features: ["All labs", "Software licenses", "Printing quota", "Library e-resources", "Stripe / bKash payment"],
// // //   },
// // //   {
// // //     name: "Admission Application Fee",
// // //     price: "৳1,000",
// // //     period: "one-time",
// // //     features: ["Online application", "Document review", "Admit card", "Status tracking", "Stripe / bKash payment"],
// // //   },
// // // ];

// // // type PricingPlan = (typeof plans)[number];

// // // export default function PricingPage() {
// // //   const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);

// // //   // const handlePayment = (method: "bkash" | "stripe") => {
// // //   //   if (!selectedPlan) return;

// // //   //   const params = new URLSearchParams({
// // //   //     plan: selectedPlan.name,
// // //   //     price: selectedPlan.price,
// // //   //     period: selectedPlan.period,
// // //   //   });

// // //   //   const paymentPath =
// // //   //     method === "bkash" ? "/payment/bkash" : "/payment/stripe";

// // //   //   // Navigate to the selected payment page.
// // //   //   window.location.assign(`${paymentPath}?${params.toString()}`);
// // //   // };

// // //   const handlePayment = (method: "bkash" | "stripe") => {
// // //   if (!selectedPlan) return;

// // //   const params = new URLSearchParams({
// // //     plan: selectedPlan.name,
// // //     price: selectedPlan.price,
// // //     period: selectedPlan.period,
// // //   });

// // //   const paymentPath =
// // //     method === "bkash"
// // //       ? "/payment/bkash"
// // //       : "/payment/stripe";

// // //   window.location.assign(`${paymentPath}?${params.toString()}`);
// // // };

// // //   return (
// // //     <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] transition-colors">
// // //       <Navbar />

// // //       <main className="max-w-6xl mx-auto px-4 py-16">
// // //         <div className="text-center mb-12">
// // //           <div className="inline-flex h-14 w-14 rounded-2xl bg-indigo-500/10 items-center justify-center mb-4">
// // //             <CreditCard className="h-7 w-7 text-indigo-500" />
// // //           </div>

// // //           <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
// // //             Tuition Fees
// // //           </h1>

// // //           <p className="mt-3 text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
// // //             Transparent tuition. Pay securely with Stripe or bKash from your
// // //             student dashboard.
// // //           </p>
// // //         </div>

// // //         {/* Pricing Cards */}
// // //         <div className="grid md:grid-cols-3 gap-6">
// // //           {plans.map((p) => (
// // //             <div
// // //               key={p.name}
// // //               className={`card p-6 flex flex-col ${
// // //                 p.highlight
// // //                   ? "border-indigo-400 dark:border-indigo-500/50 ring-2 ring-indigo-500/20"
// // //                   : ""
// // //               }`}
// // //             >
// // //               {p.highlight && (
// // //                 <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-2">
// // //                   Most popular
// // //                 </span>
// // //               )}

// // //               <h3 className="text-lg font-semibold">{p.name}</h3>

// // //               <div className="mt-3 mb-6">
// // //                 <span className="text-3xl font-bold">{p.price}</span>
// // //                 <span className="text-sm text-slate-500 ml-1">{p.period}</span>
// // //               </div>

// // //               <ul className="space-y-2.5 flex-1 mb-6">
// // //                 {p.features.map((feature) => (
// // //                   <li
// // //                     key={feature}
// // //                     className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400"
// // //                   >
// // //                     <Check size={16} className="text-indigo-500 shrink-0" />
// // //                     {feature}
// // //                   </li>
// // //                 ))}
// // //               </ul>

// // //               <button
// // //                 type="button"
// // //                 onClick={() => setSelectedPlan(p)}
// // //                 className="btn-primary w-full justify-center"
// // //               >
// // //                 Get started
// // //               </button>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       </main>

// // //       {/* Payment Selection Modal */}
// // //       {selectedPlan && (
// // //         <div
// // //           className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
// // //           onMouseDown={(event) => {
// // //             if (event.target === event.currentTarget) {
// // //               setSelectedPlan(null);
// // //             }
// // //           }}
// // //         >
// // //           <div
// // //             role="dialog"
// // //             aria-modal="true"
// // //             aria-labelledby="payment-title"
// // //             className="relative w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] p-6 shadow-2xl border border-slate-200 dark:border-slate-700"
// // //           >
// // //             <button
// // //               type="button"
// // //               onClick={() => setSelectedPlan(null)}
// // //               className="absolute right-4 top-4 rounded-full p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
// // //               aria-label="Close payment modal"
// // //             >
// // //               <X size={20} />
// // //             </button>

// // //             <div className="text-center mb-7">
// // //               <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 mb-4">
// // //                 <CreditCard className="text-indigo-500" size={28} />
// // //               </div>

// // //               <h2
// // //                 id="payment-title"
// // //                 className="text-2xl font-bold text-slate-900 dark:text-white"
// // //               >
// // //                 Choose Payment Method
// // //               </h2>

// // //               <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
// // //                 Select your preferred payment method.
// // //               </p>
// // //             </div>

// // //             {/* Selected Plan Details */}
// // //             <div className="rounded-xl bg-slate-100 dark:bg-slate-800/70 p-4 mb-6">
// // //               <p className="text-sm text-slate-500 dark:text-slate-400">
// // //                 Selected Plan
// // //               </p>

// // //               <p className="font-semibold text-slate-900 dark:text-white mt-1">
// // //                 {selectedPlan.name}
// // //               </p>

// // //               <div className="flex justify-between items-center mt-3">
// // //                 <span className="text-sm text-slate-500 dark:text-slate-400">
// // //                   {selectedPlan.period}
// // //                 </span>

// // //                 <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
// // //                   {selectedPlan.price}
// // //                 </span>
// // //               </div>
// // //             </div>

// // //             {/* Payment Buttons */}
// // //             <div className="space-y-4">
// // //               <button
// // //                 type="button"
// // //                 onClick={() => handlePayment("bkash")}
// // //                 className="w-full flex items-center justify-center gap-3 rounded-xl bg-[#E2136E] hover:bg-[#c90e60] text-white font-semibold py-4 px-5 transition-all duration-200 hover:shadow-lg"
// // //               >
// // //                 <Smartphone size={22} />
// // //                 <span>Pay with bKash</span>
// // //               </button>

// // //               <button
// // //                 type="button"
// // //                 onClick={() => handlePayment("stripe")}
// // //                 className="w-full flex items-center justify-center gap-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 px-5 transition-all duration-200 hover:shadow-lg"
// // //               >
// // //                 <CreditCard size={22} />
// // //                 <span>Pay with Stripe</span>
// // //               </button>
// // //             </div>

// // //             <p className="text-xs text-center text-slate-500 dark:text-slate-400 mt-6">
// // //               <span className="inline-flex items-center gap-1">
// // //                 <Check size={13} className="text-green-500" />
// // //                 Secure payment processing
// // //               </span>
// // //             </p>

// // //             <button
// // //               type="button"
// // //               onClick={() => setSelectedPlan(null)}
// // //               className="w-full mt-4 text-sm text-slate-500 hover:text-indigo-500 transition"
// // //             >
// // //               Cancel
// // //             </button>
// // //           </div>
// // //         </div>
// // //       )}

// // //       <Footer />
// // //     </div>
// // //   );
// // // }







// // //D:\university-management-system-frontend\src\app\pricing\page.tsx

// // "use client";

// // import { useState } from "react";
// // import { Navbar } from "@/components/layout/Navbar";
// // import { Footer } from "@/components/layout/Footer";
// // import {
// //   CreditCard,
// //   Check,
// //   X,
// //   Smartphone,
// //   Loader2,
// // } from "lucide-react";

// // const plans = [
// //   // Undergraduate
// //   {
// //     name: "Undergraduate (General)",
// //     price: "৳45,000",
// //     period: "per semester",
// //     features: ["Full course load", "Library access", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (CSE)",
// //     price: "৳55,000",
// //     period: "per semester",
// //     features: ["CSE labs", "Project support", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //     highlight: true,
// //   },
// //   {
// //     name: "Undergraduate (Software Eng.)",
// //     price: "৳54,000",
// //     period: "per semester",
// //     features: ["Dev tools license", "Capstone project", "Student portal", "Industry mentors", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (EEE)",
// //     price: "৳52,000",
// //     period: "per semester",
// //     features: ["Lab access", "Workshop sessions", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Civil)",
// //     price: "৳50,000",
// //     period: "per semester",
// //     features: ["Survey labs", "Field visits", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Mechanical)",
// //     price: "৳51,000",
// //     period: "per semester",
// //     features: ["Workshop access", "CAD software", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (BBA)",
// //     price: "৳48,000",
// //     period: "per semester",
// //     features: ["Business seminars", "Case studies", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (BBA Finance)",
// //     price: "৳49,000",
// //     period: "per semester",
// //     features: ["Finance lab", "Market simulation", "Student portal", "Career cell", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Pharmacy)",
// //     price: "৳58,000",
// //     period: "per semester",
// //     features: ["Lab & practicals", "Clinical exposure", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (English)",
// //     price: "৳40,000",
// //     period: "per semester",
// //     features: ["Language lab", "Library access", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Mathematics)",
// //     price: "৳42,000",
// //     period: "per semester",
// //     features: ["Tutorial support", "Library access", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Law — LL.B.)",
// //     price: "৳46,000",
// //     period: "per semester",
// //     features: ["Moot court", "Legal clinic", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Architecture)",
// //     price: "৳60,000",
// //     period: "per semester",
// //     features: ["Design studio", "Software suite", "Student portal", "Jury sessions", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Nursing)",
// //     price: "৳47,000",
// //     period: "per semester",
// //     features: ["Clinical rotation", "Simulation lab", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Economics)",
// //     price: "৳43,000",
// //     period: "per semester",
// //     features: ["Data lab", "Seminar series", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Physics)",
// //     price: "৳44,000",
// //     period: "per semester",
// //     features: ["Physics labs", "Research intro", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Chemistry)",
// //     price: "৳44,000",
// //     period: "per semester",
// //     features: ["Chemistry labs", "Safety training", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Textile)",
// //     price: "৳48,000",
// //     period: "per semester",
// //     features: ["Mill visits", "Lab access", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },

// //   // Graduate
// //   {
// //     name: "Graduate (M.Sc. CSE)",
// //     price: "৳65,000",
// //     period: "per semester",
// //     features: ["Research labs", "Thesis support", "Student portal", "Conference access", "Stripe / bKash payment"],
// //     highlight: true,
// //   },
// //   {
// //     name: "Graduate (M.Sc. Data Science)",
// //     price: "৳68,000",
// //     period: "per semester",
// //     features: ["GPU lab access", "Industry dataset", "Thesis support", "Student portal", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Graduate (M.Sc. EEE)",
// //     price: "৳62,000",
// //     period: "per semester",
// //     features: ["Advanced labs", "Thesis support", "Student portal", "Seminar series", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Graduate (MBA)",
// //     price: "৳70,000",
// //     period: "per semester",
// //     features: ["Industry mentors", "Case competitions", "Student portal", "Career cell", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Graduate (Executive MBA)",
// //     price: "৳85,000",
// //     period: "per semester",
// //     features: ["Weekend classes", "Executive network", "Student portal", "Leadership workshops", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Graduate (M.A. English)",
// //     price: "৳45,000",
// //     period: "per semester",
// //     features: ["Research guidance", "Library access", "Student portal", "Thesis support", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Graduate (M.Pharm)",
// //     price: "৳68,000",
// //     period: "per semester",
// //     features: ["Research lab", "Thesis support", "Student portal", "Industry visit", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Graduate (LL.M.)",
// //     price: "৳50,000",
// //     period: "per semester",
// //     features: ["Research seminars", "Law library", "Student portal", "Thesis support", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Graduate (M.Arch)",
// //     price: "৳72,000",
// //     period: "per semester",
// //     features: ["Design studio", "Thesis support", "Student portal", "Exhibition", "Stripe / bKash payment"],
// //   },

// //   // Certificates & Diplomas
// //   {
// //     name: "Certificate — Web Development",
// //     price: "৳15,000",
// //     period: "per program",
// //     features: ["12-week course", "Digital certificate", "Portal access", "Project review", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Certificate — Data Science",
// //     price: "৳18,000",
// //     period: "per program",
// //     features: ["Hands-on projects", "Digital certificate", "Portal access", "Mentor support", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Certificate — Cybersecurity",
// //     price: "৳20,000",
// //     period: "per program",
// //     features: ["Lab simulations", "Digital certificate", "Portal access", "Capstone", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Certificate — Digital Marketing",
// //     price: "৳12,000",
// //     period: "per program",
// //     features: ["Live campaigns", "Digital certificate", "Portal access", "Flexible schedule", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Certificate — Graphic Design",
// //     price: "৳14,000",
// //     period: "per program",
// //     features: ["Design studio", "Digital certificate", "Portal access", "Portfolio review", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Certificate — Spoken English",
// //     price: "৳8,000",
// //     period: "per program",
// //     features: ["Speaking practice", "Digital certificate", "Portal access", "Flexible schedule", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Diploma — Computer Science",
// //     price: "৳35,000",
// //     period: "per year",
// //     features: ["Core CS modules", "Lab access", "Student portal", "Final project", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Diploma — Business Studies",
// //     price: "৳32,000",
// //     period: "per year",
// //     features: ["Business modules", "Case studies", "Student portal", "Internship support", "Stripe / bKash payment"],
// //   },

// //   // Special Packages
// //   {
// //     name: "Evening Program (Undergraduate)",
// //     price: "৳38,000",
// //     period: "per semester",
// //     features: ["Evening classes", "Library access", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Weekend MBA",
// //     price: "৳55,000",
// //     period: "per semester",
// //     features: ["Weekend classes", "Executive network", "Student portal", "Career cell", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "International Student Fee",
// //     price: "$1,200",
// //     period: "per semester",
// //     features: ["Full course load", "Visa support desk", "Student portal", "Hostel priority", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Hostel + Mess Package",
// //     price: "৳25,000",
// //     period: "per semester",
// //     features: ["Shared room", "3 meals/day", "Wi-Fi", "Security", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Single Room Hostel",
// //     price: "৳40,000",
// //     period: "per semester",
// //     features: ["Private room", "3 meals/day", "Wi-Fi", "Laundry access", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Lab & Resource Fee",
// //     price: "৳5,000",
// //     period: "per semester",
// //     features: ["All labs", "Software licenses", "Printing quota", "Library e-resources", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Admission Application Fee",
// //     price: "৳1,000",
// //     period: "one-time",
// //     features: ["Online application", "Document review", "Admit card", "Status tracking", "Stripe / bKash payment"],
// //   },
// // ];

// // type PricingPlan = (typeof plans)[number];
// // type PaymentMethod = "bkash" | "stripe";

// // const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");

// // export default function PricingPage() {
// //   const [selectedPlan, setSelectedPlan] =
// //     useState<PricingPlan | null>(null);

// //   const [isProcessing, setIsProcessing] = useState(false);
// //   const [paymentError, setPaymentError] = useState("");

// //   // Start bKash or Stripe payment
// //   const handlePayment = async (method: PaymentMethod) => {
// //     if (!selectedPlan || isProcessing) return;

// //     setPaymentError("");
// //     setIsProcessing(true);

// //     try {
// //       // bKash payment
// //       if (method === "bkash") {
// //         if (!API_URL) {
// //           throw new Error(
// //             "API URL is missing. Please configure NEXT_PUBLIC_API_URL."
// //           );
// //         }

// //         const response = await fetch(
// //           `${API_URL}/payments/bkash/create`,
// //           {
// //             method: "POST",
// //             headers: {
// //               "Content-Type": "application/json",

// //               // Add your existing Authorization header here
// //               // if your backend uses Bearer token authentication.
// //             },
// //             credentials: "include",
// //             body: JSON.stringify({
// //               planName: selectedPlan.name,
// //               period: selectedPlan.period,
// //             }),
// //           }
// //         );

// //         const data = await response.json().catch(() => ({}));

// //         if (!response.ok) {
// //           throw new Error(
// //             data.error ||
// //               data.message ||
// //               "bKash payment creation failed."
// //           );
// //         }

// //         if (!data.bkashURL) {
// //           throw new Error(
// //             "bKash checkout URL was not received from the server."
// //           );
// //         }

// //         // Redirect to bKash checkout
// //         window.location.assign(data.bkashURL);
// //         return;
// //       }

// //       // Stripe payment
// //       const params = new URLSearchParams({
// //         plan: selectedPlan.name,
// //         price: selectedPlan.price,
// //         period: selectedPlan.period,
// //       });

// //       window.location.assign(
// //         `/payment/stripe?${params.toString()}`
// //       );
// //     } catch (error) {
// //       console.error(`${method} payment error:`, error);

// //       setPaymentError(
// //         error instanceof Error
// //           ? error.message
// //           : "Something went wrong. Please try again."
// //       );

// //       setIsProcessing(false);
// //     }
// //   };

// //   const closeModal = () => {
// //     if (isProcessing) return;

// //     setSelectedPlan(null);
// //     setPaymentError("");
// //   };

// //   return (
// //     <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] transition-colors">
// //       <Navbar />

// //       <main className="max-w-6xl mx-auto px-4 py-16">
// //         {/* Page Header */}
// //         <div className="text-center mb-12">
// //           <div className="inline-flex h-14 w-14 rounded-2xl bg-indigo-500/10 items-center justify-center mb-4">
// //             <CreditCard className="h-7 w-7 text-indigo-500" />
// //           </div>

// //           <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
// //             Tuition Fees
// //           </h1>

// //           <p className="mt-3 text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
// //             Transparent tuition. Pay securely with Stripe or
// //             bKash from your student dashboard.
// //           </p>
// //         </div>

// //         {/* Pricing Cards */}
// //         <div className="grid md:grid-cols-3 gap-6">
// //           {plans.map((p) => (
// //             <div
// //               key={p.name}
// //               className={`card p-6 flex flex-col ${
// //                 p.highlight
// //                   ? "border-indigo-400 dark:border-indigo-500/50 ring-2 ring-indigo-500/20"
// //                   : ""
// //               }`}
// //             >
// //               {p.highlight && (
// //                 <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-2">
// //                   Most popular
// //                 </span>
// //               )}

// //               <h3 className="text-lg font-semibold">
// //                 {p.name}
// //               </h3>

// //               <div className="mt-3 mb-6">
// //                 <span className="text-3xl font-bold">
// //                   {p.price}
// //                 </span>

// //                 <span className="text-sm text-slate-500 ml-1">
// //                   {p.period}
// //                 </span>
// //               </div>

// //               <ul className="space-y-2.5 flex-1 mb-6">
// //                 {p.features.map((feature) => (
// //                   <li
// //                     key={feature}
// //                     className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400"
// //                   >
// //                     <Check
// //                       size={16}
// //                       className="text-indigo-500 shrink-0"
// //                     />
// //                     {feature}
// //                   </li>
// //                 ))}
// //               </ul>

// //               <button
// //                 type="button"
// //                 onClick={() => {
// //                   setPaymentError("");
// //                   setSelectedPlan(p);
// //                 }}
// //                 className="btn-primary w-full justify-center"
// //               >
// //                 Get started
// //               </button>
// //             </div>
// //           ))}
// //         </div>
// //       </main>

// //       {/* Payment Selection Modal */}
// //       {selectedPlan && (
// //         <div
// //           className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
// //           onMouseDown={(event) => {
// //             if (event.target === event.currentTarget) {
// //               closeModal();
// //             }
// //           }}
// //         >
// //           <div
// //             role="dialog"
// //             aria-modal="true"
// //             aria-labelledby="payment-title"
// //             className="relative w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] p-6 shadow-2xl border border-slate-200 dark:border-slate-700"
// //           >
// //             {/* Close Button */}
// //             <button
// //               type="button"
// //               onClick={closeModal}
// //               disabled={isProcessing}
// //               className="absolute right-4 top-4 rounded-full p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition disabled:opacity-50"
// //               aria-label="Close payment modal"
// //             >
// //               <X size={20} />
// //             </button>

// //             {/* Modal Header */}
// //             <div className="text-center mb-7">
// //               <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 mb-4">
// //                 <CreditCard
// //                   className="text-indigo-500"
// //                   size={28}
// //                 />
// //               </div>

// //               <h2
// //                 id="payment-title"
// //                 className="text-2xl font-bold text-slate-900 dark:text-white"
// //               >
// //                 Choose Payment Method
// //               </h2>

// //               <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
// //                 Select your preferred payment method.
// //               </p>
// //             </div>

// //             {/* Selected Plan Details */}
// //             <div className="rounded-xl bg-slate-100 dark:bg-slate-800/70 p-4 mb-6">
// //               <p className="text-sm text-slate-500 dark:text-slate-400">
// //                 Selected Plan
// //               </p>

// //               <p className="font-semibold text-slate-900 dark:text-white mt-1">
// //                 {selectedPlan.name}
// //               </p>

// //               <div className="flex justify-between items-center mt-3">
// //                 <span className="text-sm text-slate-500 dark:text-slate-400">
// //                   {selectedPlan.period}
// //                 </span>

// //                 <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
// //                   {selectedPlan.price}
// //                 </span>
// //               </div>
// //             </div>

// //             {/* Payment Error */}
// //             {paymentError && (
// //               <div
// //                 role="alert"
// //                 className="mb-5 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/30 dark:text-red-400"
// //               >
// //                 {paymentError}
// //               </div>
// //             )}

// //             {/* Payment Buttons */}
// //             <div className="space-y-4">
// //               {/* bKash */}
// //               <button
// //                 type="button"
// //                 onClick={() => handlePayment("bkash")}
// //                 disabled={isProcessing}
// //                 className="w-full flex items-center justify-center gap-3 rounded-xl bg-[#E2136E] hover:bg-[#c90e60] text-white font-semibold py-4 px-5 transition-all duration-200 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
// //               >
// //                 {isProcessing ? (
// //                   <Loader2
// //                     size={22}
// //                     className="animate-spin"
// //                   />
// //                 ) : (
// //                   <Smartphone size={22} />
// //                 )}

// //                 <span>
// //                   {isProcessing
// //                     ? "Processing Payment..."
// //                     : "Pay with bKash"}
// //                 </span>
// //               </button>

// //               {/* Stripe */}
// //               <button
// //                 type="button"
// //                 onClick={() => handlePayment("stripe")}
// //                 disabled={isProcessing}
// //                 className="w-full flex items-center justify-center gap-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 px-5 transition-all duration-200 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
// //               >
// //                 <CreditCard size={22} />
// //                 <span>Pay with Stripe</span>
// //               </button>
// //             </div>

// //             {/* Security Information */}
// //             <p className="text-xs text-center text-slate-500 dark:text-slate-400 mt-6">
// //               <span className="inline-flex items-center gap-1">
// //                 <Check
// //                   size={13}
// //                   className="text-green-500"
// //                 />
// //                 Secure payment processing
// //               </span>
// //             </p>

// //             {/* Cancel Button */}
// //             <button
// //               type="button"
// //               onClick={closeModal}
// //               disabled={isProcessing}
// //               className="w-full mt-4 text-sm text-slate-500 hover:text-indigo-500 transition disabled:opacity-50"
// //             >
// //               Cancel
// //             </button>
// //           </div>
// //         </div>
// //       )}

// //       <Footer />
// //     </div>
// //   );
// // }
// // ///Allah-Successfully-run-H.....mtc

// // //D:\university-management-system-frontend\src\app\pricing\page.tsx
// // "use client";

// // import { useState } from "react";
// // import { Navbar } from "@/components/layout/Navbar";
// // import { Footer } from "@/components/layout/Footer";
// // import {
// //   CreditCard,
// //   Check,
// //   X,
// //   Smartphone,
// // } from "lucide-react";

// // const plans = [
// //   // Undergraduate
// //   {
// //     name: "Undergraduate (General)",
// //     price: "৳45,000",
// //     period: "per semester",
// //     features: ["Full course load", "Library access", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (CSE)",
// //     price: "৳55,000",
// //     period: "per semester",
// //     features: ["CSE labs", "Project support", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //     highlight: true,
// //   },
// //   {
// //     name: "Undergraduate (Software Eng.)",
// //     price: "৳54,000",
// //     period: "per semester",
// //     features: ["Dev tools license", "Capstone project", "Student portal", "Industry mentors", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (EEE)",
// //     price: "৳52,000",
// //     period: "per semester",
// //     features: ["Lab access", "Workshop sessions", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Civil)",
// //     price: "৳50,000",
// //     period: "per semester",
// //     features: ["Survey labs", "Field visits", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Mechanical)",
// //     price: "৳51,000",
// //     period: "per semester",
// //     features: ["Workshop access", "CAD software", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (BBA)",
// //     price: "৳48,000",
// //     period: "per semester",
// //     features: ["Business seminars", "Case studies", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (BBA Finance)",
// //     price: "৳49,000",
// //     period: "per semester",
// //     features: ["Finance lab", "Market simulation", "Student portal", "Career cell", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Pharmacy)",
// //     price: "৳58,000",
// //     period: "per semester",
// //     features: ["Lab & practicals", "Clinical exposure", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (English)",
// //     price: "৳40,000",
// //     period: "per semester",
// //     features: ["Language lab", "Library access", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Mathematics)",
// //     price: "৳42,000",
// //     period: "per semester",
// //     features: ["Tutorial support", "Library access", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Law — LL.B.)",
// //     price: "৳46,000",
// //     period: "per semester",
// //     features: ["Moot court", "Legal clinic", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Architecture)",
// //     price: "৳60,000",
// //     period: "per semester",
// //     features: ["Design studio", "Software suite", "Student portal", "Jury sessions", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Nursing)",
// //     price: "৳47,000",
// //     period: "per semester",
// //     features: ["Clinical rotation", "Simulation lab", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Economics)",
// //     price: "৳43,000",
// //     period: "per semester",
// //     features: ["Data lab", "Seminar series", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Physics)",
// //     price: "৳44,000",
// //     period: "per semester",
// //     features: ["Physics labs", "Research intro", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Chemistry)",
// //     price: "৳44,000",
// //     period: "per semester",
// //     features: ["Chemistry labs", "Safety training", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Undergraduate (Textile)",
// //     price: "৳48,000",
// //     period: "per semester",
// //     features: ["Mill visits", "Lab access", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },

// //   // Graduate
// //   {
// //     name: "Graduate (M.Sc. CSE)",
// //     price: "৳65,000",
// //     period: "per semester",
// //     features: ["Research labs", "Thesis support", "Student portal", "Conference access", "Stripe / bKash payment"],
// //     highlight: true,
// //   },
// //   {
// //     name: "Graduate (M.Sc. Data Science)",
// //     price: "৳68,000",
// //     period: "per semester",
// //     features: ["GPU lab access", "Industry dataset", "Thesis support", "Student portal", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Graduate (M.Sc. EEE)",
// //     price: "৳62,000",
// //     period: "per semester",
// //     features: ["Advanced labs", "Thesis support", "Student portal", "Seminar series", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Graduate (MBA)",
// //     price: "৳70,000",
// //     period: "per semester",
// //     features: ["Industry mentors", "Case competitions", "Student portal", "Career cell", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Graduate (Executive MBA)",
// //     price: "৳85,000",
// //     period: "per semester",
// //     features: ["Weekend classes", "Executive network", "Student portal", "Leadership workshops", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Graduate (M.A. English)",
// //     price: "৳45,000",
// //     period: "per semester",
// //     features: ["Research guidance", "Library access", "Student portal", "Thesis support", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Graduate (M.Pharm)",
// //     price: "৳68,000",
// //     period: "per semester",
// //     features: ["Research lab", "Thesis support", "Student portal", "Industry visit", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Graduate (LL.M.)",
// //     price: "৳50,000",
// //     period: "per semester",
// //     features: ["Research seminars", "Law library", "Student portal", "Thesis support", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Graduate (M.Arch)",
// //     price: "৳72,000",
// //     period: "per semester",
// //     features: ["Design studio", "Thesis support", "Student portal", "Exhibition", "Stripe / bKash payment"],
// //   },

// //   // Certificates & Diplomas
// //   {
// //     name: "Certificate — Web Development",
// //     price: "৳15,000",
// //     period: "per program",
// //     features: ["12-week course", "Digital certificate", "Portal access", "Project review", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Certificate — Data Science",
// //     price: "৳18,000",
// //     period: "per program",
// //     features: ["Hands-on projects", "Digital certificate", "Portal access", "Mentor support", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Certificate — Cybersecurity",
// //     price: "৳20,000",
// //     period: "per program",
// //     features: ["Lab simulations", "Digital certificate", "Portal access", "Capstone", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Certificate — Digital Marketing",
// //     price: "৳12,000",
// //     period: "per program",
// //     features: ["Live campaigns", "Digital certificate", "Portal access", "Flexible schedule", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Certificate — Graphic Design",
// //     price: "৳14,000",
// //     period: "per program",
// //     features: ["Design studio", "Digital certificate", "Portal access", "Portfolio review", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Certificate — Spoken English",
// //     price: "৳8,000",
// //     period: "per program",
// //     features: ["Speaking practice", "Digital certificate", "Portal access", "Flexible schedule", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Diploma — Computer Science",
// //     price: "৳35,000",
// //     period: "per year",
// //     features: ["Core CS modules", "Lab access", "Student portal", "Final project", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Diploma — Business Studies",
// //     price: "৳32,000",
// //     period: "per year",
// //     features: ["Business modules", "Case studies", "Student portal", "Internship support", "Stripe / bKash payment"],
// //   },

// //   // Special Packages
// //   {
// //     name: "Evening Program (Undergraduate)",
// //     price: "৳38,000",
// //     period: "per semester",
// //     features: ["Evening classes", "Library access", "Student portal", "Exam & results", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Weekend MBA",
// //     price: "৳55,000",
// //     period: "per semester",
// //     features: ["Weekend classes", "Executive network", "Student portal", "Career cell", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "International Student Fee",
// //     price: "$1,200",
// //     period: "per semester",
// //     features: ["Full course load", "Visa support desk", "Student portal", "Hostel priority", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Hostel + Mess Package",
// //     price: "৳25,000",
// //     period: "per semester",
// //     features: ["Shared room", "3 meals/day", "Wi-Fi", "Security", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Single Room Hostel",
// //     price: "৳40,000",
// //     period: "per semester",
// //     features: ["Private room", "3 meals/day", "Wi-Fi", "Laundry access", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Lab & Resource Fee",
// //     price: "৳5,000",
// //     period: "per semester",
// //     features: ["All labs", "Software licenses", "Printing quota", "Library e-resources", "Stripe / bKash payment"],
// //   },
// //   {
// //     name: "Admission Application Fee",
// //     price: "৳1,000",
// //     period: "one-time",
// //     features: ["Online application", "Document review", "Admit card", "Status tracking", "Stripe / bKash payment"],
// //   },
// // ];

// // type PricingPlan = (typeof plans)[number];

// // export default function PricingPage() {
// //   const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);

// //   const handlePayment = (method: "bkash" | "stripe") => {
// //     if (!selectedPlan) return;

// //     const params = new URLSearchParams({
// //       plan: selectedPlan.name,
// //       price: selectedPlan.price,
// //       period: selectedPlan.period,
// //     });

// //     const paymentPath =
// //       method === "bkash" ? "/payment/bkash" : "/payment/stripe";

// //     window.location.assign(`${paymentPath}?${params.toString()}`);
// //   };

// //   return (
// //     <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] transition-colors">
// //       <Navbar />

// //       <main className="max-w-6xl mx-auto px-4 py-16">
// //         <div className="text-center mb-12">
// //           <div className="inline-flex h-14 w-14 rounded-2xl bg-indigo-500/10 items-center justify-center mb-4">
// //             <CreditCard className="h-7 w-7 text-indigo-500" />
// //           </div>

// //           <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
// //             Tuition Fees
// //           </h1>

// //           <p className="mt-3 text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
// //             Transparent tuition. Pay securely with Stripe or bKash from your
// //             student dashboard.
// //           </p>
// //         </div>

// //         {/* Pricing Cards */}
// //         <div className="grid md:grid-cols-3 gap-6">
// //           {plans.map((p) => (
// //             <div
// //               key={p.name}
// //               className={`card p-6 flex flex-col ${
// //                 p.highlight
// //                   ? "border-indigo-400 dark:border-indigo-500/50 ring-2 ring-indigo-500/20"
// //                   : ""
// //               }`}
// //             >
// //               {p.highlight && (
// //                 <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-2">
// //                   Most popular
// //                 </span>
// //               )}

// //               <h3 className="text-lg font-semibold">{p.name}</h3>
// //                <h3 className="text-lg font-semibold">Head12222</h3>
// //               <div className="mt-3 mb-6">
// //                 <span className="text-3xl font-bold">{p.price}</span>
// //                 <span className="text-sm text-slate-500 ml-1">{p.period}</span>
// //               </div>

// //               <ul className="space-y-2.5 flex-1 mb-6">
// //                 {p.features.map((feature) => (
// //                   <li
// //                     key={feature}
// //                     className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400"
// //                   >
// //                     <Check size={16} className="text-indigo-500 shrink-0" />
// //                     {feature}
// //                   </li>
// //                 ))}
// //               </ul>

// //               <button
// //                 type="button"
// //                 onClick={() => setSelectedPlan(p)}
// //                 className="btn-primary w-full justify-center"
// //               >
// //                 Get started
// //               </button>
// //             </div>
// //           ))}
// //         </div>
// //       </main>

// //       {/* Payment Selection Modal */}
// //       {selectedPlan && (
// //         <div
// //           className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
// //           onMouseDown={(event) => {
// //             if (event.target === event.currentTarget) {
// //               setSelectedPlan(null);
// //             }
// //           }}
// //         >
// //           <div
// //             role="dialog"
// //             aria-modal="true"
// //             aria-labelledby="payment-title"
// //             className="relative w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] p-6 shadow-2xl border border-slate-200 dark:border-slate-700"
// //           >
// //             <button
// //               type="button"
// //               onClick={() => setSelectedPlan(null)}
// //               className="absolute right-4 top-4 rounded-full p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
// //               aria-label="Close payment modal"
// //             >
// //               <X size={20} />
// //             </button>

// //             <div className="text-center mb-7">
// //               <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 mb-4">
// //                 <CreditCard className="text-indigo-500" size={28} />
// //               </div>

// //               <h2
// //                 id="payment-title"
// //                 className="text-2xl font-bold text-slate-900 dark:text-white"
// //               >
// //                 Choose Payment Method
// //               </h2>

// //               <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
// //                 Select your preferred payment method.
// //               </p>
// //             </div>

// //             {/* Selected Plan Details */}
// //             <div className="rounded-xl bg-slate-100 dark:bg-slate-800/70 p-4 mb-6">
// //               <p className="text-sm text-slate-500 dark:text-slate-400">
// //                 Selected Plan
// //               </p>

// //               <p className="font-semibold text-slate-900 dark:text-white mt-1">
// //                 {selectedPlan.name}
// //               </p>

// //               <div className="flex justify-between items-center mt-3">
// //                 <span className="text-sm text-slate-500 dark:text-slate-400">
// //                   {selectedPlan.period}
// //                 </span>

// //                 <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
// //                   {selectedPlan.price}
// //                 </span>
// //               </div>
// //             </div>

// //             {/* Payment Buttons */}
// //             <div className="space-y-4">
           

// //               <button
// //                 type="button"
// //                 onClick={() => handlePayment("stripe")}
// //                 className="w-full flex items-center justify-center gap-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 px-5 transition-all duration-200 hover:shadow-lg"
// //               >
// //                 <CreditCard size={22} />
// //                 <span>Pay with Stripe</span>
// //               </button>
// //             </div>

// //             <p className="text-xs text-center text-slate-500 dark:text-slate-400 mt-6">
// //               <span className="inline-flex items-center gap-1">
// //                 <Check size={13} className="text-green-500" />
// //                 Secure payment processing
// //               </span>
// //             </p>

// //             <button
// //               type="button"
// //               onClick={() => setSelectedPlan(null)}
// //               className="w-full mt-4 text-sm text-slate-500 hover:text-indigo-500 transition"
// //             >
// //               Cancel
// //             </button>
// //           </div>
// //         </div>
// //       )}

// //       <Footer />
// //     </div>
// //   );
// // }

// // //Add Head in all {/* Pricing Cards */}
// // // ## **Department Head List (42 Names)**

// // // | SL | Department                                | Department Head Name  |
// // // | -- | ----------------------------------------- | --------------------- |
// // // | 1  | Computer Science & Engineering (CSE)      | Dr. Ahmed Hassan      |
// // // | 2  | Software Engineering                      | Dr. Mahmudul Karim    |
// // // | 3  | Electrical & Electronic Engineering (EEE) | Dr. Tanvir Rahman     |
// // // | 4  | Civil Engineering                         | Dr. Saiful Islam      |
// // // | 5  | Mechanical Engineering                    | Dr. Arif Hossain      |
// // // | 6  | Textile Engineering                       | Dr. Kamal Uddin       |
// // // | 7  | Architecture                              | Dr. Nusrat Jahan      |
// // // | 8  | Information Technology (IT)               | Dr. Rakib Hasan       |
// // // | 9  | Business Administration (BBA)             | Prof. Farhana Akter   |
// // // | 10 | Accounting                                | Dr. Mohammad Ali      |
// // // | 11 | Finance & Banking                         | Dr. Rezaul Karim      |
// // // | 12 | Marketing                                 | Dr. Sharmeen Sultana  |
// // // | 13 | Management                                | Dr. Abdullah Al Mamun |
// // // | 14 | Economics                                 | Dr. S. M. Faisal      |
// // // | 15 | English                                   | Prof. Sabrina Ahmed   |
// // // | 16 | Bangla                                    | Dr. Mizanur Rahman    |
// // // | 17 | Law                                       | Dr. Kamrul Hasan      |
// // // | 18 | Journalism & Media Studies                | Dr. Tanjila Islam     |
// // // | 19 | Sociology                                 | Dr. Imran Hossain     |
// // // | 20 | Political Science                         | Dr. Anisur Rahman     |
// // // | 21 | Public Administration                     | Dr. Mahfuz Alam       |
// // // | 22 | International Relations                   | Dr. Sadia Afrin       |
// // // | 23 | Mathematics                               | Dr. Jahangir Alam     |
// // // | 24 | Physics                                   | Dr. Shafiq Ahmed      |
// // // | 25 | Chemistry                                 | Dr. Rashedul Islam    |
// // // | 26 | Statistics                                | Dr. M. A. Hannan      |
// // // | 27 | Biology                                   | Dr. Tahmina Akter     |
// // // | 28 | Biotechnology                             | Dr. Nusrat Sayeed     |
// // // | 29 | Pharmacy                                  | Dr. Mehedi Hasan      |
// // // | 30 | Microbiology                              | Dr. Ayesha Siddika    |
// // // | 31 | Biochemistry                              | Dr. Fahim Rahman      |
// // // | 32 | Public Health                             | Dr. Shakil Ahmed      |
// // // | 33 | Environmental Science                     | Dr. Jannatul Ferdous  |
// // // | 34 | Agriculture                               | Dr. Abdul Karim       |
// // // | 35 | Tourism & Hospitality Management          | Dr. Sumaiya Rahman    |
// // // | 36 | Hotel Management                          | Dr. Faisal Ahmed      |
// // // | 37 | Education                                 | Dr. Nasrin Sultana    |
// // // | 38 | Psychology                                | Dr. Saima Akter       |
// // // | 39 | Philosophy                                | Dr. Mostafa Kamal     |
// // // | 40 | Islamic Studies                           | Dr. Abdul Mannan      |
// // // | 41 | Fine Arts                                 | Dr. Sharmin Nahar     |
// // // | 42 | Information Science & Library Management  | Dr. Rafiq Islam       |

// // //add  Department Head Name all pricing card 
// // //এই page এর সকল feature সকল কিছু ঠিক আছে কোন কিছু change করবে.....না Depeartment Head add কর....card এ সুন্দর করে দেখায় মতো.... give me the full code file


// //D:\university-management-system-frontend\src\app\pricing\page.tsx

// "use client";

// import { useState } from "react";
// import { Navbar } from "@/components/layout/Navbar";
// import { Footer } from "@/components/layout/Footer";
// import {
//   CreditCard,
//   Check,
//   X,
//   Smartphone,
//   UserRound,
// } from "lucide-react";

// const plans = [
//   // Undergraduate
//   {
//     name: "Undergraduate (General)",
//     price: "৳45,000",
//     period: "per semester",
//     head: "Dr. Abdullah Al Mamun",
//     features: ["Full course load", "Library access", "Student portal", "Exam & results", "Stripe / bKash payment"],
//   },
//   {
//     name: "Undergraduate (CSE)",
//     price: "৳55,000",
//     period: "per semester",
//     head: "Dr. Ahmed Hassan",
//     features: ["CSE labs", "Project support", "Student portal", "Exam & results", "Stripe / bKash payment"],
//     highlight: true,
//   },
//   {
//     name: "Undergraduate (Software Eng.)",
//     price: "৳54,000",
//     period: "per semester",
//     head: "Dr. Mahmudul Karim",
//     features: ["Dev tools license", "Capstone project", "Student portal", "Industry mentors", "Stripe / bKash payment"],
//   },
//   {
//     name: "Undergraduate (EEE)",
//     price: "৳52,000",
//     period: "per semester",
//     head: "Dr. Tanvir Rahman",
//     features: ["Lab access", "Workshop sessions", "Student portal", "Exam & results", "Stripe / bKash payment"],
//   },
//   {
//     name: "Undergraduate (Civil)",
//     price: "৳50,000",
//     period: "per semester",
//     head: "Dr. Saiful Islam",
//     features: ["Survey labs", "Field visits", "Student portal", "Exam & results", "Stripe / bKash payment"],
//   },
//   {
//     name: "Undergraduate (Mechanical)",
//     price: "৳51,000",
//     period: "per semester",
//     head: "Dr. Arif Hossain",
//     features: ["Workshop access", "CAD software", "Student portal", "Exam & results", "Stripe / bKash payment"],
//   },
//   {
//     name: "Undergraduate (BBA)",
//     price: "৳48,000",
//     period: "per semester",
//     head: "Prof. Farhana Akter",
//     features: ["Business seminars", "Case studies", "Student portal", "Exam & results", "Stripe / bKash payment"],
//   },
//   {
//     name: "Undergraduate (BBA Finance)",
//     price: "৳49,000",
//     period: "per semester",
//     head: "Dr. Rezaul Karim",
//     features: ["Finance lab", "Market simulation", "Student portal", "Career cell", "Stripe / bKash payment"],
//   },
//   {
//     name: "Undergraduate (Pharmacy)",
//     price: "৳58,000",
//     period: "per semester",
//     head: "Dr. Mehedi Hasan",
//     features: ["Lab & practicals", "Clinical exposure", "Student portal", "Exam & results", "Stripe / bKash payment"],
//   },
//   {
//     name: "Undergraduate (English)",
//     price: "৳40,000",
//     period: "per semester",
//     head: "Prof. Sabrina Ahmed",
//     features: ["Language lab", "Library access", "Student portal", "Exam & results", "Stripe / bKash payment"],
//   },
//   {
//     name: "Undergraduate (Mathematics)",
//     price: "৳42,000",
//     period: "per semester",
//     head: "Dr. Jahangir Alam",
//     features: ["Tutorial support", "Library access", "Student portal", "Exam & results", "Stripe / bKash payment"],
//   },
//   {
//     name: "Undergraduate (Law — LL.B.)",
//     price: "৳46,000",
//     period: "per semester",
//     head: "Dr. Kamrul Hasan",
//     features: ["Moot court", "Legal clinic", "Student portal", "Exam & results", "Stripe / bKash payment"],
//   },
//   {
//     name: "Undergraduate (Architecture)",
//     price: "৳60,000",
//     period: "per semester",
//     head: "Dr. Nusrat Jahan",
//     features: ["Design studio", "Software suite", "Student portal", "Jury sessions", "Stripe / bKash payment"],
//   },
//   {
//     name: "Undergraduate (Nursing)",
//     price: "৳47,000",
//     period: "per semester",
//     head: "Dr. Shakil Ahmed",
//     features: ["Clinical rotation", "Simulation lab", "Student portal", "Exam & results", "Stripe / bKash payment"],
//   },
//   {
//     name: "Undergraduate (Economics)",
//     price: "৳43,000",
//     period: "per semester",
//     head: "Dr. S. M. Faisal",
//     features: ["Data lab", "Seminar series", "Student portal", "Exam & results", "Stripe / bKash payment"],
//   },
//   {
//     name: "Undergraduate (Physics)",
//     price: "৳44,000",
//     period: "per semester",
//     head: "Dr. Shafiq Ahmed",
//     features: ["Physics labs", "Research intro", "Student portal", "Exam & results", "Stripe / bKash payment"],
//   },
//   {
//     name: "Undergraduate (Chemistry)",
//     price: "৳44,000",
//     period: "per semester",
//     head: "Dr. Rashedul Islam",
//     features: ["Chemistry labs", "Safety training", "Student portal", "Exam & results", "Stripe / bKash payment"],
//   },
//   {
//     name: "Undergraduate (Textile)",
//     price: "৳48,000",
//     period: "per semester",
//     head: "Dr. Kamal Uddin",
//     features: ["Mill visits", "Lab access", "Student portal", "Exam & results", "Stripe / bKash payment"],
//   },

//   // Graduate
//   {
//     name: "Graduate (M.Sc. CSE)",
//     price: "৳65,000",
//     period: "per semester",
//     head: "Dr. Ahmed Hassan",
//     features: ["Research labs", "Thesis support", "Student portal", "Conference access", "Stripe / bKash payment"],
//     highlight: true,
//   },
//   {
//     name: "Graduate (M.Sc. Data Science)",
//     price: "৳68,000",
//     period: "per semester",
//     head: "Dr. Rakib Hasan",
//     features: ["GPU lab access", "Industry dataset", "Thesis support", "Student portal", "Stripe / bKash payment"],
//   },
//   {
//     name: "Graduate (M.Sc. EEE)",
//     price: "৳62,000",
//     period: "per semester",
//     head: "Dr. Tanvir Rahman",
//     features: ["Advanced labs", "Thesis support", "Student portal", "Seminar series", "Stripe / bKash payment"],
//   },
//   {
//     name: "Graduate (MBA)",
//     price: "৳70,000",
//     period: "per semester",
//     head: "Prof. Farhana Akter",
//     features: ["Industry mentors", "Case competitions", "Student portal", "Career cell", "Stripe / bKash payment"],
//   },
//   {
//     name: "Graduate (Executive MBA)",
//     price: "৳85,000",
//     period: "per semester",
//     head: "Prof. Farhana Akter",
//     features: ["Weekend classes", "Executive network", "Student portal", "Leadership workshops", "Stripe / bKash payment"],
//   },
//   {
//     name: "Graduate (M.A. English)",
//     price: "৳45,000",
//     period: "per semester",
//     head: "Prof. Sabrina Ahmed",
//     features: ["Research guidance", "Library access", "Student portal", "Thesis support", "Stripe / bKash payment"],
//   },
//   {
//     name: "Graduate (M.Pharm)",
//     price: "৳68,000",
//     period: "per semester",
//     head: "Dr. Mehedi Hasan",
//     features: ["Research lab", "Thesis support", "Student portal", "Industry visit", "Stripe / bKash payment"],
//   },
//   {
//     name: "Graduate (LL.M.)",
//     price: "৳50,000",
//     period: "per semester",
//     head: "Dr. Kamrul Hasan",
//     features: ["Research seminars", "Law library", "Student portal", "Thesis support", "Stripe / bKash payment"],
//   },
//   {
//     name: "Graduate (M.Arch)",
//     price: "৳72,000",
//     period: "per semester",
//     head: "Dr. Nusrat Jahan",
//     features: ["Design studio", "Thesis support", "Student portal", "Exhibition", "Stripe / bKash payment"],
//   },

//   // Certificates & Diplomas
//   {
//     name: "Certificate — Web Development",
//     price: "৳15,000",
//     period: "per program",
//     head: "Dr. Mahmudul Karim",
//     features: ["12-week course", "Digital certificate", "Portal access", "Project review", "Stripe / bKash payment"],
//   },
//   {
//     name: "Certificate — Data Science",
//     price: "৳18,000",
//     period: "per program",
//     head: "Dr. Rakib Hasan",
//     features: ["Hands-on projects", "Digital certificate", "Portal access", "Mentor support", "Stripe / bKash payment"],
//   },
//   {
//     name: "Certificate — Cybersecurity",
//     price: "৳20,000",
//     period: "per program",
//     head: "Dr. Ahmed Hassan",
//     features: ["Lab simulations", "Digital certificate", "Portal access", "Capstone", "Stripe / bKash payment"],
//   },
//   {
//     name: "Certificate — Digital Marketing",
//     price: "৳12,000",
//     period: "per program",
//     head: "Dr. Sharmeen Sultana",
//     features: ["Live campaigns", "Digital certificate", "Portal access", "Flexible schedule", "Stripe / bKash payment"],
//   },
//   {
//     name: "Certificate — Graphic Design",
//     price: "৳14,000",
//     period: "per program",
//     head: "Dr. Sharmin Nahar",
//     features: ["Design studio", "Digital certificate", "Portal access", "Portfolio review", "Stripe / bKash payment"],
//   },
//   {
//     name: "Certificate — Spoken English",
//     price: "৳8,000",
//     period: "per program",
//     head: "Prof. Sabrina Ahmed",
//     features: ["Speaking practice", "Digital certificate", "Portal access", "Flexible schedule", "Stripe / bKash payment"],
//   },
//   {
//     name: "Diploma — Computer Science",
//     price: "৳35,000",
//     period: "per year",
//     head: "Dr. Ahmed Hassan",
//     features: ["Core CS modules", "Lab access", "Student portal", "Final project", "Stripe / bKash payment"],
//   },
//   {
//     name: "Diploma — Business Studies",
//     price: "৳32,000",
//     period: "per year",
//     head: "Prof. Farhana Akter",
//     features: ["Business modules", "Case studies", "Student portal", "Internship support", "Stripe / bKash payment"],
//   },

//   // Special Packages
//   {
//     name: "Evening Program (Undergraduate)",
//     price: "৳38,000",
//     period: "per semester",
//     head: "Dr. Nasrin Sultana",
//     features: ["Evening classes", "Library access", "Student portal", "Exam & results", "Stripe / bKash payment"],
//   },
//   {
//     name: "Weekend MBA",
//     price: "৳55,000",
//     period: "per semester",
//     head: "Prof. Farhana Akter",
//     features: ["Weekend classes", "Executive network", "Student portal", "Career cell", "Stripe / bKash payment"],
//   },
//   {
//     name: "International Student Fee",
//     price: "$1,200",
//     period: "per semester",
//     head: "Dr. Sadia Afrin",
//     features: ["Full course load", "Visa support desk", "Student portal", "Hostel priority", "Stripe / bKash payment"],
//   },
//   {
//     name: "Hostel + Mess Package",
//     price: "৳25,000",
//     period: "per semester",
//     head: "Dr. Faisal Ahmed",
//     features: ["Shared room", "3 meals/day", "Wi-Fi", "Security", "Stripe / bKash payment"],
//   },
//   {
//     name: "Single Room Hostel",
//     price: "৳40,000",
//     period: "per semester",
//     head: "Dr. Faisal Ahmed",
//     features: ["Private room", "3 meals/day", "Wi-Fi", "Laundry access", "Stripe / bKash payment"],
//   },
//   {
//     name: "Lab & Resource Fee",
//     price: "৳5,000",
//     period: "per semester",
//     head: "Dr. Rafiq Islam",
//     features: ["All labs", "Software licenses", "Printing quota", "Library e-resources", "Stripe / bKash payment"],
//   },
//   {
//     name: "Admission Application Fee",
//     price: "৳1,000",
//     period: "one-time",
//     head: "Dr. Mahfuz Alam",
//     features: ["Online application", "Document review", "Admit card", "Status tracking", "Stripe / bKash payment"],
//   },
// ];

// type PricingPlan = (typeof plans)[number];

// export default function PricingPage() {
//   const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);

//   const handlePayment = (method: "bkash" | "stripe") => {
//     if (!selectedPlan) return;

//     const params = new URLSearchParams({
//       plan: selectedPlan.name,
//       price: selectedPlan.price,
//       period: selectedPlan.period,
//     });

//     const paymentPath =
//       method === "bkash" ? "/payment/bkash" : "/payment/stripe";

//     // Fixed: proper template literal argument
//     window.location.assign(`${paymentPath}?${params.toString()}`);
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] transition-colors">
//       <Navbar />

//       <main className="max-w-6xl mx-auto px-4 py-16">
//         <div className="text-center mb-12">
//           <div className="inline-flex h-14 w-14 rounded-2xl bg-indigo-500/10 items-center justify-center mb-4">
//             <CreditCard className="h-7 w-7 text-indigo-500" />
//           </div>

//           <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
//             Tuition Fees
//           </h1>

//           <p className="mt-3 text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
//             Transparent tuition. Pay securely with Stripe or bKash from your
//             student dashboard.
//           </p>
//         </div>

//         {/* Pricing Cards */}
//         <div className="grid md:grid-cols-3 gap-6">
//           {plans.map((p) => (
//             <div
//               key={p.name}
//               className={`card p-6 flex flex-col ${
//                 p.highlight
//                   ? "border-indigo-400 dark:border-indigo-500/50 ring-2 ring-indigo-500/20"
//                   : ""
//               }`}
//             >
//               {p.highlight && (
//                 <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-2">
//                   Most popular
//                 </span>
//               )}

//               <h3 className="text-lg font-semibold">{p.name}</h3>

//               {/* Department Head */}
//               <div className="mt-2 inline-flex items-center gap-2 rounded-xl bg-indigo-500/10 border border-indigo-500/15 px-3 py-1.5 w-fit max-w-full">
//                 <UserRound size={14} className="text-indigo-500 shrink-0" />
//                 <div className="min-w-0">
//                   <p className="text-[10px] uppercase tracking-wide text-indigo-500/80 font-semibold leading-none">
//                     Department Head
//                   </p>
//                   <p className="text-xs font-medium text-slate-700 dark:text-slate-200 truncate mt-0.5">
//                     {p.head}
//                   </p>
//                 </div>
//               </div>

//               <div className="mt-3 mb-6">
//                 <span className="text-3xl font-bold">{p.price}</span>
//                 <span className="text-sm text-slate-500 ml-1">{p.period}</span>
//               </div>

//               <ul className="space-y-2.5 flex-1 mb-6">
//                 {p.features.map((feature) => (
//                   <li
//                     key={feature}
//                     className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400"
//                   >
//                     <Check size={16} className="text-indigo-500 shrink-0" />
//                     {feature}
//                   </li>
//                 ))}
//               </ul>

//               <button
//                 type="button"
//                 onClick={() => setSelectedPlan(p)}
//                 className="btn-primary w-full justify-center"
//               >
//                 Get started
//               </button>
//             </div>
//           ))}
//         </div>
//       </main>

//       {/* Payment Selection Modal */}
//       {selectedPlan && (
//         <div
//           className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
//           onMouseDown={(event) => {
//             if (event.target === event.currentTarget) {
//               setSelectedPlan(null);
//             }
//           }}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="payment-title"
//             className="relative w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] p-6 shadow-2xl border border-slate-200 dark:border-slate-700"
//           >
//             <button
//               type="button"
//               onClick={() => setSelectedPlan(null)}
//               className="absolute right-4 top-4 rounded-full p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
//               aria-label="Close payment modal"
//             >
//               <X size={20} />
//             </button>

//             <div className="text-center mb-7">
//               <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 mb-4">
//                 <CreditCard className="text-indigo-500" size={28} />
//               </div>

//               <h2
//                 id="payment-title"
//                 className="text-2xl font-bold text-slate-900 dark:text-white"
//               >
//                 Choose Payment Method
//               </h2>

//               <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
//                 Select your preferred payment method.
//               </p>
//             </div>

//             <div className="rounded-xl bg-slate-100 dark:bg-slate-800/70 p-4 mb-6">
//               <p className="text-sm text-slate-500 dark:text-slate-400">
//                 Selected Plan
//               </p>
//               <p className="font-semibold text-slate-900 dark:text-white mt-1">
//                 {selectedPlan.name}
//               </p>
//               <p className="text-xs text-indigo-500 mt-1 flex items-center gap-1">
//                 <UserRound size={12} />
//                 Head: {selectedPlan.head}
//               </p>
//               <div className="flex justify-between items-center mt-3">
//                 <span className="text-sm text-slate-500 dark:text-slate-400">
//                   {selectedPlan.period}
//                 </span>
//                 <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
//                   {selectedPlan.price}
//                 </span>
//               </div>
//             </div>

//             <div className="space-y-4">
//               <button
//                 type="button"
//                 onClick={() => handlePayment("stripe")}
//                 className="w-full flex items-center justify-center gap-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 px-5 transition-all duration-200 hover:shadow-lg"
//               >
//                 <CreditCard size={22} />
//                 <span>Pay with Stripe</span>
//               </button>
//             </div>

//             <p className="text-xs text-center text-slate-500 dark:text-slate-400 mt-6">
//               <span className="inline-flex items-center gap-1">
//                 <Check size={13} className="text-green-500" />
//                 Secure payment processing
//               </span>
//             </p>

//             <button
//               type="button"
//               onClick={() => setSelectedPlan(null)}
//               className="w-full mt-4 text-sm text-slate-500 hover:text-indigo-500 transition"
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       )}

//       <Footer />
//     </div>
//   );
// }

//D:\university-management-system-frontend\src\app\pricing\page.tsx
"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  CreditCard,
  Check,
  X,
  UserRound,
  Loader2,
} from "lucide-react";

type PricingPlan = {
  id: string;
  code?: string | null;
  name: string;
  price: string;
  period: string;
  head: string;
  features: string[];
  highlight?: boolean;
};

export default function PricingPage() {
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/v1/plans", { cache: "no-store" });
        const json = await res.json();
        const rows = (json.data || []).map((p: any) => ({
          ...p,
          features: Array.isArray(p.features) ? p.features : [],
        }));
        setPlans(rows);
      } catch {
        setPlans([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handlePayment = (method: "bkash" | "stripe") => {
    if (!selectedPlan) return;
    const params = new URLSearchParams({
      plan: selectedPlan.name,
      price: selectedPlan.price,
      period: selectedPlan.period,
    });
    const paymentPath =
      method === "bkash" ? "/payment/bkash" : "/payment/stripe";
    window.location.assign(`${paymentPath}?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] transition-colors">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex h-14 w-14 rounded-2xl bg-indigo-500/10 items-center justify-center mb-4">
            <CreditCard className="h-7 w-7 text-indigo-500" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Tuition Fees
          </h1>
          <p className="mt-3 text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Transparent tuition. Pay securely with Stripe or bKash from your
            student dashboard.
          </p>
        </div>

        {loading ? (
          <div className="py-20 flex justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
          </div>
        ) : plans.length === 0 ? (
          <p className="text-center text-slate-500 py-16">
            No tuition plans yet. Run seed or add from Admin → Departments.
          </p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((p) => (
              <div
                key={p.id}
                className={`card p-6 flex flex-col ${
                  p.highlight
                    ? "border-indigo-400 dark:border-indigo-500/50 ring-2 ring-indigo-500/20"
                    : ""
                }`}
              >
                {p.highlight && (
                  <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-2">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-semibold">{p.name}</h3>
                {p.code && (
                  <span className="text-[11px] font-mono text-slate-400 mt-0.5">
                    {p.code}
                  </span>
                )}

                <div className="mt-2 inline-flex items-center gap-2 rounded-xl bg-indigo-500/10 border border-indigo-500/15 px-3 py-1.5 w-fit max-w-full">
                  <UserRound size={14} className="text-indigo-500 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wide text-indigo-500/80 font-semibold leading-none">
                      Department Head
                    </p>
                    <p className="text-xs font-medium text-slate-700 dark:text-slate-200 truncate mt-0.5">
                      {p.head}
                    </p>
                  </div>
                </div>

                <div className="mt-3 mb-6">
                  <span className="text-3xl font-bold">{p.price}</span>
                  <span className="text-sm text-slate-500 ml-1">{p.period}</span>
                </div>

                <ul className="space-y-2.5 flex-1 mb-6">
                  {p.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400"
                    >
                      <Check size={16} className="text-indigo-500 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setSelectedPlan(p)}
                  className="btn-primary w-full justify-center"
                >
                  Get started
                </button>
              </div>
            ))}
          </div>
        )}
      </main>

      {selectedPlan && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelectedPlan(null);
          }}
        >
          <div className="relative w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] p-6 shadow-2xl border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setSelectedPlan(null)}
              className="absolute right-4 top-4 rounded-full p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X size={20} />
            </button>
            <div className="text-center mb-7">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 mb-4">
                <CreditCard className="text-indigo-500" size={28} />
              </div>
              <h2 className="text-2xl font-bold">Choose Payment Method</h2>
            </div>
            <div className="rounded-xl bg-slate-100 dark:bg-slate-800/70 p-4 mb-6">
              <p className="text-sm text-slate-500">Selected Plan</p>
              <p className="font-semibold mt-1">{selectedPlan.name}</p>
              <p className="text-xs text-indigo-500 mt-1 flex items-center gap-1">
                <UserRound size={12} /> Head: {selectedPlan.head}
              </p>
              <div className="flex justify-between items-center mt-3">
                <span className="text-sm text-slate-500">{selectedPlan.period}</span>
                <span className="text-xl font-bold text-indigo-600">
                  {selectedPlan.price}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handlePayment("stripe")}
              className="w-full flex items-center justify-center gap-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4"
            >
              <CreditCard size={22} /> Pay with Stripe
            </button>
            <button
              type="button"
              onClick={() => setSelectedPlan(null)}
              className="w-full mt-4 text-sm text-slate-500"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}