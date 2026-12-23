
//D:\university-management-system-frontend\scripts\seed-plans.mjs
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const PLANS = [
  { name: "Undergraduate (General)", price: "৳45,000", period: "per semester", head: "Dr. Abdullah Al Mamun", code: "GEN", features: ["Full course load", "Library access", "Student portal", "Exam & results", "Stripe / bKash payment"] },
  { name: "Undergraduate (CSE)", price: "৳55,000", period: "per semester", head: "Dr. Ahmed Hassan", code: "CSE", features: ["CSE labs", "Project support", "Student portal", "Exam & results", "Stripe / bKash payment"], highlight: true },
  { name: "Undergraduate (Software Eng.)", price: "৳54,000", period: "per semester", head: "Dr. Mahmudul Karim", code: "SWE", features: ["Dev tools license", "Capstone project", "Student portal", "Industry mentors", "Stripe / bKash payment"] },
  { name: "Undergraduate (EEE)", price: "৳52,000", period: "per semester", head: "Dr. Tanvir Rahman", code: "EEE", features: ["Lab access", "Workshop sessions", "Student portal", "Exam & results", "Stripe / bKash payment"] },
  { name: "Undergraduate (Civil)", price: "৳50,000", period: "per semester", head: "Dr. Saiful Islam", code: "CE", features: ["Survey labs", "Field visits", "Student portal", "Exam & results", "Stripe / bKash payment"] },
  { name: "Undergraduate (Mechanical)", price: "৳51,000", period: "per semester", head: "Dr. Arif Hossain", code: "ME", features: ["Workshop access", "CAD software", "Student portal", "Exam & results", "Stripe / bKash payment"] },
  { name: "Undergraduate (BBA)", price: "৳48,000", period: "per semester", head: "Prof. Farhana Akter", code: "BBA", features: ["Business seminars", "Case studies", "Student portal", "Exam & results", "Stripe / bKash payment"] },
  { name: "Undergraduate (BBA Finance)", price: "৳49,000", period: "per semester", head: "Dr. Rezaul Karim", code: "FIN", features: ["Finance lab", "Market simulation", "Student portal", "Career cell", "Stripe / bKash payment"] },
  { name: "Undergraduate (Pharmacy)", price: "৳58,000", period: "per semester", head: "Dr. Mehedi Hasan", code: "PHAR", features: ["Lab & practicals", "Clinical exposure", "Student portal", "Exam & results", "Stripe / bKash payment"] },
  { name: "Undergraduate (English)", price: "৳40,000", period: "per semester", head: "Prof. Sabrina Ahmed", code: "ENG", features: ["Language lab", "Library access", "Student portal", "Exam & results", "Stripe / bKash payment"] },
  { name: "Undergraduate (Mathematics)", price: "৳42,000", period: "per semester", head: "Dr. Jahangir Alam", code: "MATH", features: ["Tutorial support", "Library access", "Student portal", "Exam & results", "Stripe / bKash payment"] },
  { name: "Undergraduate (Law — LL.B.)", price: "৳46,000", period: "per semester", head: "Dr. Kamrul Hasan", code: "LAW", features: ["Moot court", "Legal clinic", "Student portal", "Exam & results", "Stripe / bKash payment"] },
  { name: "Undergraduate (Architecture)", price: "৳60,000", period: "per semester", head: "Dr. Nusrat Jahan", code: "ARCH", features: ["Design studio", "Software suite", "Student portal", "Jury sessions", "Stripe / bKash payment"] },
  { name: "Undergraduate (Nursing)", price: "৳47,000", period: "per semester", head: "Dr. Shakil Ahmed", code: "NURS", features: ["Clinical rotation", "Simulation lab", "Student portal", "Exam & results", "Stripe / bKash payment"] },
  { name: "Undergraduate (Economics)", price: "৳43,000", period: "per semester", head: "Dr. S. M. Faisal", code: "ECO", features: ["Data lab", "Seminar series", "Student portal", "Exam & results", "Stripe / bKash payment"] },
  { name: "Undergraduate (Physics)", price: "৳44,000", period: "per semester", head: "Dr. Shafiq Ahmed", code: "PHY", features: ["Physics labs", "Research intro", "Student portal", "Exam & results", "Stripe / bKash payment"] },
  { name: "Undergraduate (Chemistry)", price: "৳44,000", period: "per semester", head: "Dr. Rashedul Islam", code: "CHEM", features: ["Chemistry labs", "Safety training", "Student portal", "Exam & results", "Stripe / bKash payment"] },
  { name: "Undergraduate (Textile)", price: "৳48,000", period: "per semester", head: "Dr. Kamal Uddin", code: "TEX", features: ["Mill visits", "Lab access", "Student portal", "Exam & results", "Stripe / bKash payment"] },
  { name: "Graduate (M.Sc. CSE)", price: "৳65,000", period: "per semester", head: "Dr. Ahmed Hassan", code: "MSC-CSE", features: ["Research labs", "Thesis support", "Student portal", "Conference access", "Stripe / bKash payment"], highlight: true },
  { name: "Graduate (M.Sc. Data Science)", price: "৳68,000", period: "per semester", head: "Dr. Rakib Hasan", code: "MSC-DS", features: ["GPU lab access", "Industry dataset", "Thesis support", "Student portal", "Stripe / bKash payment"] },
  { name: "Graduate (M.Sc. EEE)", price: "৳62,000", period: "per semester", head: "Dr. Tanvir Rahman", code: "MSC-EEE", features: ["Advanced labs", "Thesis support", "Student portal", "Seminar series", "Stripe / bKash payment"] },
  { name: "Graduate (MBA)", price: "৳70,000", period: "per semester", head: "Prof. Farhana Akter", code: "MBA", features: ["Industry mentors", "Case competitions", "Student portal", "Career cell", "Stripe / bKash payment"] },
  { name: "Graduate (Executive MBA)", price: "৳85,000", period: "per semester", head: "Prof. Farhana Akter", code: "EMBA", features: ["Weekend classes", "Executive network", "Student portal", "Leadership workshops", "Stripe / bKash payment"] },
  { name: "Graduate (M.A. English)", price: "৳45,000", period: "per semester", head: "Prof. Sabrina Ahmed", code: "MA-ENG", features: ["Research guidance", "Library access", "Student portal", "Thesis support", "Stripe / bKash payment"] },
  { name: "Graduate (M.Pharm)", price: "৳68,000", period: "per semester", head: "Dr. Mehedi Hasan", code: "MPHARM", features: ["Research lab", "Thesis support", "Student portal", "Industry visit", "Stripe / bKash payment"] },
  { name: "Graduate (LL.M.)", price: "৳50,000", period: "per semester", head: "Dr. Kamrul Hasan", code: "LLM", features: ["Research seminars", "Law library", "Student portal", "Thesis support", "Stripe / bKash payment"] },
  { name: "Graduate (M.Arch)", price: "৳72,000", period: "per semester", head: "Dr. Nusrat Jahan", code: "MARCH", features: ["Design studio", "Thesis support", "Student portal", "Exhibition", "Stripe / bKash payment"] },
  { name: "Certificate — Web Development", price: "৳15,000", period: "per program", head: "Dr. Mahmudul Karim", code: "CERT-WEB", features: ["12-week course", "Digital certificate", "Portal access", "Project review", "Stripe / bKash payment"] },
  { name: "Certificate — Data Science", price: "৳18,000", period: "per program", head: "Dr. Rakib Hasan", code: "CERT-DS", features: ["Hands-on projects", "Digital certificate", "Portal access", "Mentor support", "Stripe / bKash payment"] },
  { name: "Certificate — Cybersecurity", price: "৳20,000", period: "per program", head: "Dr. Ahmed Hassan", code: "CERT-CYBER", features: ["Lab simulations", "Digital certificate", "Portal access", "Capstone", "Stripe / bKash payment"] },
  { name: "Certificate — Digital Marketing", price: "৳12,000", period: "per program", head: "Dr. Sharmeen Sultana", code: "CERT-MKT", features: ["Live campaigns", "Digital certificate", "Portal access", "Flexible schedule", "Stripe / bKash payment"] },
  { name: "Certificate — Graphic Design", price: "৳14,000", period: "per program", head: "Dr. Sharmin Nahar", code: "CERT-GD", features: ["Design studio", "Digital certificate", "Portal access", "Portfolio review", "Stripe / bKash payment"] },
  { name: "Certificate — Spoken English", price: "৳8,000", period: "per program", head: "Prof. Sabrina Ahmed", code: "CERT-ENG", features: ["Speaking practice", "Digital certificate", "Portal access", "Flexible schedule", "Stripe / bKash payment"] },
  { name: "Diploma — Computer Science", price: "৳35,000", period: "per year", head: "Dr. Ahmed Hassan", code: "DIP-CS", features: ["Core CS modules", "Lab access", "Student portal", "Final project", "Stripe / bKash payment"] },
  { name: "Diploma — Business Studies", price: "৳32,000", period: "per year", head: "Prof. Farhana Akter", code: "DIP-BUS", features: ["Business modules", "Case studies", "Student portal", "Internship support", "Stripe / bKash payment"] },
  { name: "Evening Program (Undergraduate)", price: "৳38,000", period: "per semester", head: "Dr. Nasrin Sultana", code: "EVE", features: ["Evening classes", "Library access", "Student portal", "Exam & results", "Stripe / bKash payment"] },
  { name: "Weekend MBA", price: "৳55,000", period: "per semester", head: "Prof. Farhana Akter", code: "WMBA", features: ["Weekend classes", "Executive network", "Student portal", "Career cell", "Stripe / bKash payment"] },
  { name: "International Student Fee", price: "$1,200", period: "per semester", head: "Dr. Sadia Afrin", code: "INTL", features: ["Full course load", "Visa support desk", "Student portal", "Hostel priority", "Stripe / bKash payment"] },
  { name: "Hostel + Mess Package", price: "৳25,000", period: "per semester", head: "Dr. Faisal Ahmed", code: "HOSTEL", features: ["Shared room", "3 meals/day", "Wi-Fi", "Security", "Stripe / bKash payment"] },
  { name: "Single Room Hostel", price: "৳40,000", period: "per semester", head: "Dr. Faisal Ahmed", code: "HOSTEL-S", features: ["Private room", "3 meals/day", "Wi-Fi", "Laundry access", "Stripe / bKash payment"] },
  { name: "Lab & Resource Fee", price: "৳5,000", period: "per semester", head: "Dr. Rafiq Islam", code: "LAB", features: ["All labs", "Software licenses", "Printing quota", "Library e-resources", "Stripe / bKash payment"] },
  { name: "Admission Application Fee", price: "৳1,000", period: "one-time", head: "Dr. Mahfuz Alam", code: "ADM", features: ["Online application", "Document review", "Admit card", "Status tracking", "Stripe / bKash payment"] },
];

async function main() {
  let created = 0;
  let skipped = 0;
  for (const p of PLANS) {
    const exists = await prisma.tuitionPlan.findUnique({ where: { name: p.name } });
    if (exists) {
      skipped++;
      console.log("skip", p.name);
      continue;
    }
    await prisma.tuitionPlan.create({
      data: {
        name: p.name,
        price: p.price,
        period: p.period,
        head: p.head,
        code: p.code || null,
        features: p.features,
        highlight: !!p.highlight,
      },
    });
    created++;
    console.log("ok  ", p.name);
  }
  console.log(`\nDone. created=${created} skipped=${skipped}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());