


// //D:\university-management-system-frontend\src\app\contact\page.tsx
// "use client";

// import { Footer } from "@/components/layout/Footer";
// import { Navbar } from "@/components/layout/Navbar";
// import { Mail, MapPin, Phone, Send } from "lucide-react";
// import { useState } from "react";

// export default function ContactPage() {
//   const [sent, setSent] = useState(false);

//   return (
//     <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] transition-colors">
//       <Navbar />
//       <main className="max-w-5xl mx-auto px-4 py-16">
//         <div className="text-center mb-12">
//           <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Contact Us</h1>
//           <p className="mt-3 text-slate-600 dark:text-slate-400">
//             Questions about admissions, fees or the portal? Reach out.
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 gap-8">
//           <div className="space-y-5">
//             <div className="card p-5 flex gap-4">
//               <div className="h-11 w-11 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
//                 <Mail className="h-5 w-5 text-indigo-500" />
//               </div>
//               <div>
//                 <p className="font-medium">Email</p>
//                 <p className="text-sm text-slate-500">support@uniportal.edu</p>
//               </div>
//             </div>
//             <div className="card p-5 flex gap-4">
//               <div className="h-11 w-11 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
//                 <Phone className="h-5 w-5 text-indigo-500" />
//               </div>
//               <div>
//                 <p className="font-medium">Phone</p>
//                 <p className="text-sm text-slate-500">+880 1XXX-XXXXXX</p>
//               </div>
//             </div>
//             <div className="card p-5 flex gap-4">
//               <div className="h-11 w-11 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
//                 <MapPin className="h-5 w-5 text-indigo-500" />
//               </div>
//               <div>
//                 <p className="font-medium">Campus</p>
//                 <p className="text-sm text-slate-500">Dhaka, Bangladesh</p>
//               </div>
//             </div>
//           </div>

//           <div className="card p-6">
//             {sent ? (
//               <div className="text-center py-10">
//                 <p className="text-lg font-medium text-indigo-600 dark:text-indigo-400">
//                   Message sent (demo)
//                 </p>
//                 <p className="text-sm text-slate-500 mt-2">
//                   Backend contact API will be connected in later steps.
//                 </p>
//                 <button
//                   type="button"
//                   onClick={() => setSent(false)}
//                   className="btn-secondary mt-4 text-sm"
//                 >
//                   Send another
//                 </button>
//               </div>
//             ) : (
//               <form
//                 onSubmit={(e) => {
//                   e.preventDefault();
//                   setSent(true);
//                 }}
//                 className="space-y-4"
//               >
//                 <div>
//                   <label className="block text-sm font-medium mb-1.5">Name</label>
//                   <input
//                     required
//                     className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/40"
//                     placeholder="Your name"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium mb-1.5">Email</label>
//                   <input
//                     required
//                     type="email"
//                     className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/40"
//                     placeholder="you@example.com"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium mb-1.5">Message</label>
//                   <textarea
//                     required
//                     rows={4}
//                     className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/40 resize-none"
//                     placeholder="How can we help?"
//                   />
//                 </div>
//                 <button type="submit" className="btn-primary w-full justify-center">
//                   <Send size={16} />
//                   Send message
//                 </button>
//               </form>
//             )}
//           </div>
//         </div>
//       </main>
//       <Footer />
//     </div>
//   );
// }


//D:\university-management-system-frontend\src\app\contact\page.tsx

"use client";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSent(false);

    try {
      const response = await fetch("/api/v1/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to send message."
        );
      }

      // Database submission successful
      setSent(true);

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] transition-colors">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 py-16">

        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Contact Us
          </h1>

          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Questions about admissions, fees or the portal?
            Reach out to us.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Contact Information */}
          <div className="space-y-5">

            <div className="card p-5 flex gap-4">
              <div className="h-11 w-11 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
                <Mail className="h-5 w-5 text-indigo-500" />
              </div>

              <div>
                <p className="font-medium">Email</p>
                <p className="text-sm text-slate-500">
                  support@uniportal.edu
                </p>
              </div>
            </div>

            <div className="card p-5 flex gap-4">
              <div className="h-11 w-11 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
                <Phone className="h-5 w-5 text-indigo-500" />
              </div>

              <div>
                <p className="font-medium">Phone</p>
                <p className="text-sm text-slate-500">
                  +880 1XXX-XXXXXX
                </p>
              </div>
            </div>

            <div className="card p-5 flex gap-4">
              <div className="h-11 w-11 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
                <MapPin className="h-5 w-5 text-indigo-500" />
              </div>

              <div>
                <p className="font-medium">Campus</p>
                <p className="text-sm text-slate-500">
                  Dhaka, Bangladesh
                </p>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="card p-6">

            {sent ? (
              <div className="text-center py-10">

                <CheckCircle2 className="h-14 w-14 text-green-500 mx-auto mb-4" />

                <h2 className="text-xl font-semibold text-green-600 dark:text-green-400">
                  Message Submitted Successfully!
                </h2>

                <p className="text-sm text-slate-500 mt-3">
                  Thank you for contacting us.
                  Your message has been saved successfully.
                  Our team will contact you soon.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setError("");
                  }}
                  className="btn-secondary mt-6 text-sm"
                >
                  Send Another Message
                </button>

              </div>
            ) : (

              <form
                onSubmit={handleSubmit}
                className="space-y-4"
              >

                {/* Error Message */}
                {error && (
                  <div className="flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 dark:bg-red-500/10 dark:border-red-500/20 p-3 text-sm text-red-600 dark:text-red-400">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    <p>{error}</p>
                  </div>
                )}

                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-1.5"
                  >
                    Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    value={formData.name}
                    onChange={handleChange}
                    disabled={loading}
                    autoComplete="name"
                    className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/40 disabled:opacity-60"
                    placeholder="Your name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-1.5"
                  >
                    Email
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    value={formData.email}
                    onChange={handleChange}
                    disabled={loading}
                    autoComplete="email"
                    className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/40 disabled:opacity-60"
                    placeholder="you@example.com"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-1.5"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    required
                    minLength={5}
                    maxLength={5000}
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    disabled={loading}
                    className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/40 resize-none disabled:opacity-60"
                    placeholder="How can we help?"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2
                        size={16}
                        className="animate-spin"
                      />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </button>

              </form>
            )}

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
