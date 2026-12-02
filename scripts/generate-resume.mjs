// Generates a three-page professional CV at public/nure-alam-siddiqi-cv.pdf
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public");
mkdirSync(outDir, { recursive: true });

const esc = (s) => s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
const INK = [0.13, 0.15, 0.19];
const MUTED = [0.4, 0.42, 0.47];
const ACCENT = [0.1, 0.1, 0.12];

function page(build) {
  const ops = [];
  let y = 798;
  const api = {
    text(str, o = {}) {
      const { size = 10.5, font = "F2", x = 64, gap = 15, color = INK } = o;
      ops.push(
        `${color[0]} ${color[1]} ${color[2]} rg`,
        `BT /${font} ${size} Tf ${x} ${y} Td (${esc(str)}) Tj ET`
      );
      y -= gap;
    },
    gap(n = 10) {
      y -= n;
    },
    rule() {
      ops.push(`0.78 0.79 0.82 RG 0.8 w 64 ${y + 5} m 548 ${y + 5} l S`);
      y -= 8;
    },
    section(title) {
      api.text(title, { size: 11, font: "F1", color: ACCENT, gap: 14 });
    },
    bullet(str, continuation = false) {
      api.text(str, { size: 9.2, color: MUTED, gap: 12, x: continuation ? 76 : 68 });
    },
  };
  build(api);
  return ops.join("\n");
}

const p1 = page((t) => {
  t.text("NURE ALAM SIDDIQI", { size: 25, font: "F1", gap: 19 });
  t.text("MONITORING, EVALUATION & LEARNING (MEAL) | MEDIA & STRATEGIC COMMUNICATION", {
    size: 10.5,
    font: "F1",
    gap: 17,
  });
  t.text("Noakhali, Bangladesh | +8801711-335951 | WhatsApp: +8801712-417417", { size: 9, color: MUTED, gap: 13 });
  t.text("rony.opq@gmail.com | linkedin.com/in/ronysiddiqi", { size: 9, color: MUTED, gap: 16 });
  t.rule();

  t.section("PROFESSIONAL PROFILE");
  t.text("Development-sector professional with 10+ years of progressive experience across monitoring,", { gap: 13 });
  t.text("evaluation, accountability and learning (MEAL), project cycle management, humanitarian response,", { gap: 13 });
  t.text("and strategic communication. Brings hands-on capability in field research, monitoring systems,", { gap: 13 });
  t.text("data-informed reporting, donor communication, media relations, advocacy content, stakeholder", { gap: 13 });
  t.text("engagement, and bilingual communication in English and Bangla.", { gap: 20 });

  t.section("IMPACT SNAPSHOT");
  t.text("530 Head Teachers | 400 Youth Members | 730 Students | 30 Schools | 3 Districts", { font: "F1", gap: 20 });

  t.section("CORE EXPERTISE");
  t.text("Monitoring, Evaluation & Learning", { font: "F1", size: 10, gap: 12 });
  t.text("M&E / MEAL frameworks, monitoring systems, field research, KoboToolbox, MS Excel, Google Forms,", { size: 9.2, color: MUTED, gap: 12 });
  t.text("data collection, evaluation reporting, shared learning, evidence-based reporting", { size: 9.2, color: MUTED, gap: 16 });
  t.text("Media, Communication & Advocacy", { font: "F1", size: 10, gap: 12 });
  t.text("Media relations, press releases, news and blog writing, case studies, policy briefs, IEC materials,", { size: 9.2, color: MUTED, gap: 12 });
  t.text("social media, campaign visibility, stakeholder communication, bilingual content", { size: 9.2, color: MUTED, gap: 16 });
  t.text("Programme & Partnership Delivery", { font: "F1", size: 10, gap: 12 });
  t.text("Project cycle management, donor reporting, team leadership, training and facilitation, partner", { size: 9.2, color: MUTED, gap: 12 });
  t.text("capacity building, humanitarian response, community mobilization, budgeting and logistics", { size: 9.2, color: MUTED, gap: 20 });

  t.section("PROFESSIONAL EXPERIENCE");
  t.text("Participatory Research & Action Network (PRAAN) | Feb 2026 - Present", { font: "F1", size: 10, gap: 12 });
  t.text("Media & Communication Officer - Right to Food & Nutrition Project", { font: "F1", size: 9.5, gap: 13 });
  t.bullet("- Develop press releases, news stories, blogs, case studies, event reports and communication");
  t.bullet("materials in English and Bangla for advocacy, programme visibility and public engagement.", true);
  t.bullet("- Manage Facebook, YouTube, LinkedIn and X; coordinate journalists, media houses, programme");
  t.bullet("teams, partners and stakeholders to strengthen campaign reach.", true);
  t.bullet("- Produce posters, banners, newsletters, presentations, fact sheets and reports; support field");
  t.bullet("documentation, media coverage and campaign reporting across rights and food security work.", true);
});

const p2 = page((t) => {
  t.text("NURE ALAM SIDDIQI | PROFESSIONAL EXPERIENCE", { size: 9, font: "F1", color: MUTED, gap: 16 });
  t.rule();

  t.text("Concerned Women for Family Development (CWFD) | Sep 2023 - Jan 2026", { font: "F1", size: 10, gap: 12 });
  t.text("Field Officer / Project Coordinator / Field Manager", { font: "F1", size: 9.5, gap: 12 });
  t.text("WPS (2025) | Humanitarian Eastern Flood Response (2024) | SRHR & GBV, UNFPA Adolescent and Youth Programme (2023)", { size: 8.4, color: MUTED, gap: 14 });
  t.bullet("- Managed project cycles across three districts: planning, implementation, monitoring, budgeting,");
  t.bullet("logistics, team coordination, partner engagement and donor reporting.", true);
  t.bullet("- Led field teams and partner-capacity building on GBV prevention, SRHR and the Women, Peace and");
  t.bullet("Security agenda; strengthened monitoring systems and programme documentation.", true);
  t.bullet("- Coordinated emergency flood-response activities and resource distribution to thousands of");
  t.bullet("households with local government, media, community leaders and programme partners.", true);
  t.bullet("- Delivered GBV/SRHR, emergency preparedness and youth leadership training to 530 head teachers,");
  t.bullet("400 Youth Forum members and 730 students across 30 schools.", true);
  t.bullet("- Helped establish a Youth Forum Alliance across Noakhali, Feni and Khagrachari.");
  t.gap(12);

  t.text("Noakhali Rural Development Society (NRDS) | Aug 2022", { font: "F1", size: 10, gap: 12 });
  t.text("Media & Communication Officer | Monitoring, Evaluation & Shared Learning Officer", { font: "F1", size: 9.5, gap: 12 });
  t.text("Projects included MJF-supported EPR work and The Asia Foundation-supported SPP-2 work", { size: 8.8, color: MUTED, gap: 14 });
  t.bullet("- Designed and used M&E tools and systems for field research, data collection, reporting, shared");
  t.bullet("learning and data-informed programme decisions.", true);
  t.bullet("- Produced campaign and policy content, website and social media material, promotional assets,");
  t.bullet("opinion-piece inputs and policy briefs for diverse audiences.", true);
  t.bullet("- Built communication capacity of programme partners and developed relationships with media and");
  t.bullet("civil society; supported media coverage and documented good practices through photographs and");
  t.bullet("narrative reports.", true);
  t.bullet("- Organized youth and civil-society dialogue supporting localization of the Sustainable");
  t.bullet("Development Goals (SDGs).", true);
  t.gap(12);

  t.text("Globe Soft Drinks Ltd. | Feb 2018", { font: "F1", size: 10, gap: 12 });
  t.text("Senior Executive, Brand", { font: "F1", size: 9.5, gap: 13 });
  t.bullet("- Developed and executed marketing communication plans, analyzed competitor strategies and");
  t.bullet("measured campaign performance against ROI and KPIs.", true);
  t.bullet("- Prepared market and sales trend reports for senior management and conducted research to shape");
  t.bullet("brand strategy.", true);
  t.bullet("- Planned outdoor campaigns, TV/radio schedules, brand launches and events while coordinating");
  t.bullet("agencies, internal teams, media budgets and project schedules.", true);
  t.gap(12);

  t.text("Bangladesh Institute of Theatrical Arts (BITA) | Feb 2013", { font: "F1", size: 10, gap: 12 });
  t.text("Organizer (Folk Drama)", { font: "F1", size: 9.5, gap: 13 });
  t.bullet("- Worked with 30 Union Parishad elected bodies to strengthen community engagement and developed");
  t.bullet("communication strategies to motivate participation in folk-drama programmes.", true);
  t.bullet("- Led a team of nine to create and deliver a drama production within a four-day timeframe.");
});

const p3 = page((t) => {
  t.text("NURE ALAM SIDDIQI | TOOLS, THEMATIC EXPERIENCE & EDUCATION", { size: 9, font: "F1", color: MUTED, gap: 16 });
  t.rule();

  t.section("SELECTED TOOLS");
  t.text("Data & Documentation", { font: "F1", size: 10, gap: 12 });
  t.text("MS Excel, KoboToolbox, Google Forms, MS Word, PowerPoint", { size: 9.5, color: MUTED, gap: 17 });
  t.text("Design & Digital Communication", { font: "F1", size: 10, gap: 12 });
  t.text("Canva, Adobe Photoshop, Illustrator, InDesign, basic video editing", { size: 9.5, color: MUTED, gap: 12 });
  t.text("Facebook, YouTube, LinkedIn, X", { size: 9.5, color: MUTED, gap: 17 });
  t.text("Collaboration", { font: "F1", size: 10, gap: 12 });
  t.text("Zoom, MS Teams, Google Meet, digital project-management tools", { size: 9.5, color: MUTED, gap: 20 });

  t.section("THEMATIC AREAS");
  t.text("Right to Food & Nutrition, food security, human rights, SRHR, GBV, Women, Peace and Security,", { gap: 13 });
  t.text("youth development, humanitarian response, community resilience", { gap: 22 });

  t.section("EDUCATION");
  t.text("2010 | Master of Business Studies (MBS), Management", { font: "F1", size: 10.5, gap: 13 });
  t.text("Noakhali Government College, National University", { size: 9.5, color: MUTED, gap: 20 });
  t.text("2009 | Bachelor of Business Studies (BBS), Management", { font: "F1", size: 10.5, gap: 13 });
  t.text("Noakhali Government College, National University", { size: 9.5, color: MUTED, gap: 24 });

  t.section("REFERENCES");
  t.text("Available upon request.", { gap: 24 });

  t.rule();
  t.text("CONTACT", { size: 11, font: "F1", gap: 14 });
  t.text("Email: rony.opq@gmail.com", { size: 10, gap: 14 });
  t.text("Phone: +8801711-335951 | WhatsApp: +8801712-417417", { size: 10, gap: 14 });
  t.text("LinkedIn: linkedin.com/in/ronysiddiqi | Location: Noakhali, Bangladesh", { size: 10, gap: 14 });
});

const pages = [p1, p2, p3];
const nPages = pages.length;
const fontF1 = 3 + nPages * 2;
const fontF2 = fontF1 + 1;
const total = fontF2;
const objects = new Array(total + 1).fill(null);
objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
objects[2] = `<< /Type /Pages /Kids [${pages.map((_, i) => `${3 + i * 2} 0 R`).join(" ")}] /Count ${nPages} >>`;

pages.forEach((stream, i) => {
  const pageObj = 3 + i * 2;
  const contentObj = pageObj + 1;
  objects[pageObj] =
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] ` +
    `/Resources << /Font << /F1 ${fontF1} 0 R /F2 ${fontF2} 0 R >> >> /Contents ${contentObj} 0 R >>`;
  objects[contentObj] = `<< /Length ${Buffer.byteLength(stream, "latin1")} >>\nstream\n${stream}\nendstream`;
});
objects[fontF1] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>";
objects[fontF2] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";

let pdf = "%PDF-1.4\n";
const offsets = new Array(total + 1).fill(0);
for (let i = 1; i <= total; i++) {
  offsets[i] = Buffer.byteLength(pdf, "latin1");
  pdf += `${i} 0 obj\n${objects[i]}\nendobj\n`;
}
const xrefPos = Buffer.byteLength(pdf, "latin1");
pdf += `xref\n0 ${total + 1}\n0000000000 65535 f \n`;
for (let i = 1; i <= total; i++) pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
pdf += `trailer\n<< /Size ${total + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;

const out = join(outDir, "nure-alam-siddiqi-cv.pdf");
writeFileSync(out, pdf, "latin1");
console.log("CV written:", out, `(${(Buffer.byteLength(pdf, "latin1") / 1024).toFixed(1)} KB, 3 pages)`);
