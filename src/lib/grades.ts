export function calcTotal(m: {
  midterm: number;
  final: number;
  assignment: number;
  ct: number;
  classMarks: number;
}) {
  return (
    Number(m.midterm || 0) +
    Number(m.final || 0) +
    Number(m.assignment || 0) +
    Number(m.ct || 0) +
    Number(m.classMarks || 0)
  );
}

/** UGC-style simplified scale */
export function gradeFromTotal(total: number): { grade: string; gradePoint: number } {
  if (total >= 80) return { grade: "A+", gradePoint: 4.0 };
  if (total >= 75) return { grade: "A", gradePoint: 3.75 };
  if (total >= 70) return { grade: "A-", gradePoint: 3.5 };
  if (total >= 65) return { grade: "B+", gradePoint: 3.25 };
  if (total >= 60) return { grade: "B", gradePoint: 3.0 };
  if (total >= 55) return { grade: "B-", gradePoint: 2.75 };
  if (total >= 50) return { grade: "C+", gradePoint: 2.5 };
  if (total >= 45) return { grade: "C", gradePoint: 2.25 };
  if (total >= 40) return { grade: "D", gradePoint: 2.0 };
  return { grade: "F", gradePoint: 0 };
}