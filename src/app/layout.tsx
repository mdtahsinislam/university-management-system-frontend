

// // //D:\university-management-system-frontend\src\app\layout.tsx
// // import type { Metadata } from "next";
// // import { Inter } from "next/font/google";
// // import "./globals.css";
// // import { ThemeProvider } from "@/components/ThemeProvider";
// // import { Providers } from "@/components/Providers";

// // const inter = Inter({ subsets: ["latin"], variable: "--font-geist-sans" });

// // export const metadata: Metadata = {
// //   title: "UniPortal | University Management System",
// //   description:
// //     "Complete University Management System — Students, Instructors, Courses, Fees, Payments (Stripe + bKash)",
// // };

// // export default function RootLayout({
// //   children,
// // }: Readonly<{
// //   children: React.ReactNode;
// // }>) {
// //   return (
// //     <html lang="en" suppressHydrationWarning>
// //       <body className={`${inter.variable} font-sans`}>
// //         <ThemeProvider
// //           attribute="class"
// //           defaultTheme="system"
// //           enableSystem
// //           disableTransitionOnChange
// //         >
// //           <Providers>{children}</Providers>
// //         </ThemeProvider>
// //       </body>
// //     </html>
// //   );
// // }

// //D:\university-management-system-frontend\src\app\layout.tsx

// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import "./globals.css";
// import { ThemeProvider } from "@/components/ThemeProvider";
// import { Providers } from "@/components/Providers";

// const inter = Inter({ subsets: ["latin"], variable: "--font-geist-sans" });

// export const metadata: Metadata = {
//   title: "UniPortal | University Management System",
//   description:
//     "Complete University Management System — Students, Instructors, Courses, Fees, Payments (Stripe + bKash)",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <body className={`${inter.variable} font-sans`}>
//         <ThemeProvider
//           attribute="class"
//           defaultTheme="system"
//           enableSystem
//           disableTransitionOnChange
//         >
//           <Providers>{children}</Providers>
//         </ThemeProvider>
//       </body>
//     </html>
//   );
// }

// D:\university-management-system-frontend\src\app\layout.tsx

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/ThemeProvider";
import AuthSessionProvider from "@/components/providers/SessionProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "UniPortal | University Management System",
  description:
    "Complete University Management System — Students, Instructors, Courses, Fees, Payments (Stripe + bKash)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AuthSessionProvider>{children}</AuthSessionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}