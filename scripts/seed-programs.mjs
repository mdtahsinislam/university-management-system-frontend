import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const departments = [
  {
    code: "CSE",
    name: "Computer Science & Engineering",
    programs: [
      { name: "B.Sc. in CSE", duration: "4 years", seats: 60 },
      { name: "B.Sc. in Software Engineering", duration: "4 years", seats: 40 },
      { name: "M.Sc. in CSE", duration: "1.5 years", seats: 25 },
      { name: "M.Sc. in Data Science", duration: "1.5 years", seats: 20 },
    ],
  },
  {
    code: "EEE",
    name: "Electrical & Electronic Engineering",
    programs: [
      { name: "B.Sc. in EEE", duration: "4 years", seats: 50 },
      { name: "B.Sc. in Electronics & Telecommunication", duration: "4 years", seats: 35 },
      { name: "M.Sc. in EEE", duration: "1.5 years", seats: 20 },
    ],
  },
  {
    code: "CE",
    name: "Civil Engineering",
    programs: [
      { name: "B.Sc. in Civil Engineering", duration: "4 years", seats: 50 },
      { name: "M.Sc. in Structural Engineering", duration: "1.5 years", seats: 18 },
      { name: "M.Sc. in Environmental Engineering", duration: "1.5 years", seats: 15 },
    ],
  },
  {
    code: "ME",
    name: "Mechanical Engineering",
    programs: [
      { name: "B.Sc. in Mechanical Engineering", duration: "4 years", seats: 45 },
      { name: "M.Sc. in Mechanical Engineering", duration: "1.5 years", seats: 18 },
    ],
  },
  {
    code: "BBA",
    name: "Business Administration",
    programs: [
      { name: "BBA", duration: "4 years", seats: 80 },
      { name: "BBA in Finance", duration: "4 years", seats: 40 },
      { name: "MBA", duration: "2 years", seats: 40 },
      { name: "Executive MBA", duration: "1.5 years", seats: 30 },
    ],
  },
  {
    code: "ENG",
    name: "English",
    programs: [
      { name: "B.A. in English", duration: "4 years", seats: 45 },
      { name: "B.A. in Linguistics", duration: "4 years", seats: 30 },
      { name: "M.A. in English", duration: "1.5 years", seats: 20 },
    ],
  },
  {
    code: "MATH",
    name: "Mathematics",
    programs: [
      { name: "B.Sc. in Mathematics", duration: "4 years", seats: 40 },
      { name: "B.Sc. in Applied Mathematics", duration: "4 years", seats: 30 },
      { name: "M.Sc. in Mathematics", duration: "1.5 years", seats: 15 },
    ],
  },
  {
    code: "PHARM",
    name: "Pharmacy",
    programs: [
      { name: "B.Pharm", duration: "4 years", seats: 50 },
      { name: "M.Pharm", duration: "1.5 years", seats: 20 },
      { name: "M.Pharm in Clinical Pharmacy", duration: "1.5 years", seats: 15 },
    ],
  },
  {
    code: "LAW",
    name: "Law",
    programs: [
      { name: "LL.B. (Hons)", duration: "4 years", seats: 50 },
      { name: "LL.M.", duration: "1 year", seats: 25 },
    ],
  },
  {
    code: "ARCH",
    name: "Architecture",
    programs: [
      { name: "B.Arch", duration: "5 years", seats: 30 },
      { name: "M.Arch", duration: "1.5 years", seats: 12 },
    ],
  },
  {
    code: "NUR",
    name: "Nursing",
    programs: [
      { name: "B.Sc. in Nursing", duration: "4 years", seats: 40 },
      { name: "M.Sc. in Nursing", duration: "2 years", seats: 15 },
    ],
  },
  {
    code: "ECO",
    name: "Economics",
    programs: [
      { name: "B.S.S. in Economics", duration: "4 years", seats: 45 },
      { name: "M.S.S. in Economics", duration: "1.5 years", seats: 20 },
    ],
  },
  {
    code: "PHY",
    name: "Physics",
    programs: [
      { name: "B.Sc. in Physics", duration: "4 years", seats: 35 },
      { name: "M.Sc. in Physics", duration: "1.5 years", seats: 15 },
    ],
  },
  {
    code: "CHEM",
    name: "Chemistry",
    programs: [
      { name: "B.Sc. in Chemistry", duration: "4 years", seats: 35 },
      { name: "M.Sc. in Chemistry", duration: "1.5 years", seats: 15 },
    ],
  },
  {
    code: "TEX",
    name: "Textile Engineering",
    programs: [
      { name: "B.Sc. in Textile Engineering", duration: "4 years", seats: 40 },
      { name: "M.Sc. in Textile Engineering", duration: "1.5 years", seats: 15 },
    ],
  },
];

async function main() {
  let depts = 0;
  let progs = 0;
  for (const d of departments) {
    const dept = await prisma.department.upsert({
      where: { code: d.code },
      create: { code: d.code, name: d.name },
      update: { name: d.name },
    });
    depts++;
    for (const p of d.programs) {
      await prisma.program.upsert({
        where: {
          departmentId_name: { departmentId: dept.id, name: p.name },
        },
        create: {
          departmentId: dept.id,
          name: p.name,
          duration: p.duration,
          seats: p.seats,
        },
        update: { duration: p.duration, seats: p.seats },
      });
      progs++;
    }
    console.log("ok", d.code);
  }
  console.log(`Done. departments=${depts} programs=${progs}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());