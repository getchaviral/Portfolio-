import { mkdir, writeFile } from "node:fs/promises";

const lines = [
  ["AVIRAL SHUKLA", 20],
  ["Full Stack Developer", 10],
  ["Noida, India | shuklaaviral403@gmail.com | +91-9555780318", 9],
  ["github.com/getchaviral | linkedin.com/in/aviral-shukla-736a7622b", 9],
  ["", 9],
  ["SUMMARY", 10],
  ["Full-stack developer with experience across React, TypeScript, Node.js, SQL and NoSQL databases,", 9],
  ["authentication, file management, REST APIs and AI-powered web workflows.", 9],
  ["", 9],
  ["EXPERIENCE", 10],
  ["Full Stack Developer | Inkhub Tattoos India | Sep 2026-Dec 2026", 9],
  ["Built an internal business dashboard for onboarding, connected accounts, Google Drive and Shopify orders.", 8],
  ["Developed team chat, discussion threads, task management and Shopify/WhatsApp workflows.", 8],
  ["", 9],
  ["Full Stack Developer Intern | Totely India | Jul 2026-Aug 2026", 9],
  ["Built an AI-powered exhibition platform with React, TypeScript, Node.js, Express and MySQL.", 8],
  ["Implemented JWT, REST APIs, GCS uploads and hardened validation, SQL parameterization and rate limiting.", 8],
  ["", 9],
  ["Frontend Developer Intern | Vaishnav Technologies | Jul 2025-Aug 2025", 9],
  ["Built responsive React and Tailwind interfaces and integrated REST APIs; resolved UI defects.", 8],
  ["", 9],
  ["PROJECTS", 10],
  ["Media Automation Platform | React, Node.js, PostgreSQL, FFmpeg, YouTube API", 9],
  ["Co-developed reusable frontend components and YouTube OAuth/publishing integrations.", 8],
  ["", 9],
  ["BloodBond Platform | React, Node.js, Express, MongoDB, Redis", 9],
  ["Built blood search with Redis caching, Google OAuth, JWT and role-based access.", 8],
  ["", 9],
  ["Reservify | React, Node.js, Express, MongoDB, JWT, Razorpay", 9],
  ["Built reservations, payments and an admin dashboard with CRUD operations.", 8],
  ["", 9],
  ["SKILLS", 10],
  ["Languages: JavaScript, TypeScript, Python, HTML, CSS", 8],
  ["Frontend: React.js, Next.js, Tailwind CSS", 8],
  ["Backend: Node.js, Express.js, REST APIs, JWT", 8],
  ["Data & Tools: PostgreSQL, MySQL, MongoDB, Redis, Git, GitHub, Docker, Vercel, FFmpeg", 8],
  ["", 9],
  ["EDUCATION", 10],
  ["B.Tech, Computer Science and Engineering | JSS Academy of Technical Education", 9],
  ["Nov 2022-Aug 2026 | Noida, India", 8],
];

const escapePdf = (value) =>
  value.replaceAll("\\", "\\\\").replaceAll("(", "\\(").replaceAll(")", "\\)");

const yStart = 748;
let y = yStart;
const commands = ["BT", "/F1 9 Tf", "54 748 Td"];
for (const [line, size] of lines) {
  commands.push(`/${size >= 10 ? "F2" : "F1"} ${size} Tf`);
  commands.push(`0 ${y === yStart ? 0 : -14} Td`);
  commands.push(`(${escapePdf(line)}) Tj`);
  y -= 14;
}
commands.push("ET");
const stream = commands.join("\n");

const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>",
  `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`,
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
];

let pdf = "%PDF-1.4\n";
const offsets = [0];
objects.forEach((object, index) => {
  offsets.push(Buffer.byteLength(pdf));
  pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
});
const xref = Buffer.byteLength(pdf);
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (const offset of offsets.slice(1)) {
  pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;

await mkdir("public", { recursive: true });
await writeFile("public/resume.pdf", pdf, "binary");
await writeFile("public/aviral-shukla-resume.pdf", pdf, "binary");
console.log("Generated concise resume PDFs");
