/** Minimal single-page PDF from plain text (no external deps). */
export function textToPdfBuffer(title: string, body: string): Buffer {
  const escape = (s: string) =>
    s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

  const lines: string[] = [];
  lines.push(title);
  lines.push("");
  const raw = (body || "").replace(/\r\n/g, "\n").split("\n");
  for (const line of raw) {
    // wrap long lines ~80 chars
    let t = line;
    while (t.length > 80) {
      lines.push(t.slice(0, 80));
      t = t.slice(80);
    }
    lines.push(t);
  }

  const contentLines = lines.slice(0, 45); // one page safety
  let y = 750;
  const ops: string[] = ["BT", "/F1 12 Tf", "14 TL"];
  contentLines.forEach((line, i) => {
    const size = i === 0 ? 16 : 11;
    if (i === 0) {
      ops.push(`/F1 ${size} Tf`);
      ops.push(`50 ${y} Td`);
      ops.push(`(${escape(line)}) Tj`);
    } else if (i === 1) {
      ops.push(`/F1 11 Tf`);
      ops.push(`0 -24 Td`);
      ops.push(`(${escape(line)}) Tj`);
    } else {
      ops.push(`0 -14 Td`);
      ops.push(`(${escape(line || " ")}) Tj`);
    }
  });
  ops.push("ET");
  const stream = ops.join("\n");

  const objects: string[] = [];
  objects.push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  objects.push(
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n"
  );
  objects.push(
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n"
  );
  objects.push(
    `4 0 obj\n<< /Length ${Buffer.byteLength(stream, "utf8")} >>\nstream\n${stream}\nendstream\nendobj\n`
  );
  objects.push(
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n"
  );

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj;
  }
  const xrefPos = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\n`;
  pdf += `startxref\n${xrefPos}\n%%EOF\n`;

  return Buffer.from(pdf, "utf8");
}