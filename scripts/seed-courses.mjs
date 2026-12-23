import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const SAMPLE = [
  { code: "CSE-1101", title: "Introduction to Programming", credits: 3, seats: 40, department: "CSE" },
  { code: "CSE-1202", title: "Discrete Mathematics", credits: 3, seats: 40, department: "CSE" },
  { code: "CSE-2103", title: "Data Structures", credits: 3, seats: 35, department: "CSE" },
  { code: "CSE-2204", title: "Algorithms", credits: 3, seats: 35, department: "CSE" },
  { code: "CSE-3105", title: "Database Systems", credits: 3, seats: 40, department: "CSE" },
  { code: "CSE-3206", title: "Operating Systems", credits: 3, seats: 35, department: "CSE" },
  { code: "CSE-4107", title: "Computer Networks", credits: 3, seats: 30, department: "CSE" },
  { code: "CSE-4208", title: "Software Engineering", credits: 3, seats: 35, department: "CSE" },
  { code: "CSE-4309", title: "Artificial Intelligence", credits: 3, seats: 30, department: "CSE" },
  { code: "CSE-4410", title: "Web Technologies", credits: 3, seats: 40, department: "CSE" },
  { code: "EEE-1201", title: "Circuit Theory", credits: 3, seats: 45, department: "EEE" },
  { code: "EEE-2102", title: "Electronics I", credits: 3, seats: 40, department: "EEE" },
  { code: "EEE-2203", title: "Digital Logic Design", credits: 3, seats: 40, department: "EEE" },
  { code: "EEE-3104", title: "Signals and Systems", credits: 3, seats: 35, department: "EEE" },
  { code: "EEE-3205", title: "Microprocessors", credits: 3, seats: 35, department: "EEE" },
  { code: "EEE-4106", title: "Power Systems", credits: 3, seats: 30, department: "EEE" },
  { code: "BBA-1101", title: "Principles of Management", credits: 3, seats: 50, department: "BBA" },
  { code: "BBA-1202", title: "Financial Accounting", credits: 3, seats: 50, department: "BBA" },
  { code: "BBA-2103", title: "Marketing Management", credits: 3, seats: 45, department: "BBA" },
  { code: "BBA-2204", title: "Business Statistics", credits: 3, seats: 45, department: "BBA" },
  { code: "BBA-3105", title: "Human Resource Management", credits: 3, seats: 40, department: "BBA" },
  { code: "BBA-4106", title: "Strategic Management", credits: 3, seats: 35, department: "BBA" },
  { code: "ENG-1001", title: "Academic English", credits: 2, seats: 60, department: "ENG" },
  { code: "ENG-1102", title: "Composition and Communication", credits: 3, seats: 50, department: "ENG" },
  { code: "ENG-2103", title: "Introduction to Literature", credits: 3, seats: 40, department: "ENG" },
  { code: "ENG-3104", title: "Advanced Writing", credits: 3, seats: 35, department: "ENG" },
  { code: "MAT-1201", title: "Calculus I", credits: 3, seats: 55, department: "MATH" },
  { code: "MAT-1202", title: "Linear Algebra", credits: 3, seats: 50, department: "MATH" },
  { code: "MAT-2103", title: "Probability and Statistics", credits: 3, seats: 45, department: "MATH" },
  { code: "MAT-3104", title: "Differential Equations", credits: 3, seats: 40, department: "MATH" },
];

async function main() {
  let created = 0;
  let skipped = 0;
  for (const c of SAMPLE) {
    const exists = await prisma.course.findUnique({ where: { code: c.code } });
    if (exists) {
      skipped++;
      console.log("skip", c.code);
      continue;
    }
    await prisma.course.create({ data: c });
    created++;
    console.log("ok  ", c.code);
  }
  console.log(`\nDone. created=${created} skipped=${skipped}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());