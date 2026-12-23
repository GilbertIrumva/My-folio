import fs from 'node:fs';
import path from 'node:path';

// Generate a valid, clean single-page PDF with Gilbert Irumva's Resume
function generateResumePdf() {
  const content = [
    'BT',
    '/F1 20 Tf',
    '50 750 Td',
    '(GILBERT IRUMVA) Tj',
    '0 -18 Td',
    '/F1 11 Tf',
    '(Full-Stack Software Engineer | Nairobi, Kenya | gilbertirumva25@gmail.com | +254 757 003 887) Tj',
    '0 -25 Td',
    '/F1 13 Tf',
    '(PROFESSIONAL SUMMARY) Tj',
    '0 -16 Td',
    '/F1 10 Tf',
    '(Full-Stack Engineer with 3+ years experience building web apps using Next.js, React, Node.js, and MongoDB.) Tj',
    '0 -14 Td',
    '(Software developer focused on building and maintaining web platforms for organizations and community-focused initiatives.) Tj',
    '0 -24 Td',
    '/F1 13 Tf',
    '(CORE COMPETENCIES & TECHNICAL SKILLS) Tj',
    '0 -16 Td',
    '/F1 10 Tf',
    '(Frontend: Next.js 15, React 19, TypeScript, Tailwind CSS, Responsive Design, Web Accessibility (WCAG)) Tj',
    '0 -14 Td',
    '(Backend & Cloud: Node.js, Express, RESTful APIs, Next.js Serverless Routes, JWT/OAuth, Resend Email API) Tj',
    '0 -14 Td',
    '(Databases & DevOps: MongoDB, Mongoose, AWS S3/Cloudflare R2, Docker, Git/GitHub, CI/CD, Vercel) Tj',
    '0 -24 Td',
    '/F1 13 Tf',
    '(KEY PROJECTS & ARCHITECTURE) Tj',
    '0 -16 Td',
    '/F1 11 Tf',
    '(ScholarshipZone - Full-Stack Scholarship Discovery & Review Platform) Tj',
    '0 -14 Td',
    '/F1 10 Tf',
    '(- Built multi-parameter search, secure JWT/OAuth auth, and admin review dashboard with document verification.) Tj',
    '0 -16 Td',
    '/F1 11 Tf',
    '(Automated Reporting Pipeline - Analytics & Worker Pipeline) Tj',
    '0 -14 Td',
    '/F1 10 Tf',
    '(- Scheduled cron workers aggregating marketing metrics and generating automated executive summaries.) Tj',
    '0 -16 Td',
    '/F1 11 Tf',
    '(M-Pesa Daraja Payment Microservice - Fintech Integration) Tj',
    '0 -14 Td',
    '/F1 10 Tf',
    '(- Idempotent STK Push gateway with asynchronous webhooks and transaction status verification.) Tj',
    '0 -24 Td',
    '/F1 13 Tf',
    '(WORK EXPERIENCE) Tj',
    '0 -16 Td',
    '/F1 11 Tf',
    '(Full-Stack Software Developer | Independent & Product Teams | 2024 - Present) Tj',
    '0 -14 Td',
    '/F1 10 Tf',
    '(- Engineered full-stack web applications and SaaS platforms for founders and clients across East Africa & remote.) Tj',
    '0 -16 Td',
    '/F1 11 Tf',
    '(Community Lead & Technical Organizer | OpenGates | 2024 - Present) Tj',
    '0 -14 Td',
    '/F1 10 Tf',
    '(- Leading practical workshops on web development, clean architecture, and modern DevOps deployment pipelines.) Tj',
    '0 -16 Td',
    '/F1 11 Tf',
    '(Frontend Engineer | Digital Product Team | 2023) Tj',
    '0 -14 Td',
    '/F1 10 Tf',
    '(- Engineered accessible, high-performance UI components with React, Tailwind CSS, and REST API integrations.) Tj',
    'ET'
  ].join('\n');

  const stream = content;
  const streamLength = Buffer.byteLength(stream);

  const objects = [
    `1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj`,
    `2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj`,
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj`,
    `4 0 obj\n<< /Length ${streamLength} >>\nstream\n${stream}\nendstream\nendobj`,
    `5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj`
  ];

  let xref = 'xref\n0 6\n0000000000 65535 f \n';
  let offset = 9; // "%PDF-1.4\n"
  const body = objects.map((obj) => {
    const pos = offset;
    const str = obj + '\n';
    offset += Buffer.byteLength(str);
    xref += pos.toString().padStart(10, '0') + ' 00000 n \n';
    return str;
  }).join('');

  const trailer = `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${offset}\n%%EOF`;
  const pdfData = `%PDF-1.4\n${body}${xref}${trailer}`;

  const destPath = path.resolve(process.cwd(), 'public/resume.pdf');
  fs.writeFileSync(destPath, pdfData, 'binary');
  console.log(`Generated resume PDF at: ${destPath} (${Buffer.byteLength(pdfData)} bytes)`);
}

generateResumePdf();
