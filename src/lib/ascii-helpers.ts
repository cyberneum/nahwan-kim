// ASCII rendering helpers — pure functions for formatting terminal output

import { FORTUNES, SKILLS_DATA, PROJECTS_DATA, PORTFOLIO } from "./portfolio-data";

/** Calculate visual width accounting for fullwidth (CJK) characters */
function visualWidth(s: string): number {
  let w = 0;
  for (const ch of s) {
    const cp = ch.codePointAt(0) ?? 0;
    // CJK Unified Ideographs, Hangul Syllables, CJK Compatibility, fullwidth forms, etc.
    if (
      (cp >= 0x1100 && cp <= 0x115f) ||  // Hangul Jamo
      (cp >= 0x2e80 && cp <= 0x303e) ||  // CJK Radicals
      (cp >= 0x3040 && cp <= 0x9fff) ||  // Hiragana, Katakana, CJK Unified
      (cp >= 0xac00 && cp <= 0xd7af) ||  // Hangul Syllables
      (cp >= 0xf900 && cp <= 0xfaff) ||  // CJK Compatibility Ideographs
      (cp >= 0xfe30 && cp <= 0xfe6f) ||  // CJK Compatibility Forms
      (cp >= 0xff01 && cp <= 0xff60) ||  // Fullwidth Forms
      (cp >= 0x20000 && cp <= 0x2ffff)   // CJK Unified Extension B+
    ) {
      w += 2;
    } else {
      w += 1;
    }
  }
  return w;
}

/** Pad string to target visual width */
function padEndVisual(s: string, targetWidth: number): string {
  const pad = targetWidth - visualWidth(s);
  return pad > 0 ? s + " ".repeat(pad) : s;
}

/** Wrap text in a fixed-width box (inner width = 41 chars) */
export function fortuneBox(quote: string): string[] {
  const width = 41;
  const lines: string[] = [];
  let remaining = quote;
  while (remaining.length > 0) {
    lines.push(`  │ ${remaining.substring(0, width).padEnd(width)} │`);
    remaining = remaining.substring(width);
  }
  return [
    "",
    "  ┌─────────────────────────────────────────┐",
    ...lines,
    "  └─────────────────────────────────────────┘",
    "",
  ];
}

export function randomFortune(): string[] {
  const quote = FORTUNES[Math.floor(Math.random() * FORTUNES.length)];
  return fortuneBox(quote);
}

/** Render a skill bar: ▓▓▓▓░░░░ style, total 20 chars */
function skillBar(pct: number): string {
  const filled = Math.round((pct / 100) * 20);
  const empty = 20 - filled;
  return "▓".repeat(filled) + "░".repeat(empty) + `  ${pct}%`;
}

export function renderSkills(): string[] {
  const lines: string[] = [
    "Technical Skills",
    "════════════════════════════════════════════════",
    "",
  ];
  for (const section of SKILLS_DATA) {
    lines.push(`  ${section.category}`);
    for (const item of section.items) {
      lines.push(`  ${item.name}  ${skillBar(item.pct)}`);
    }
    lines.push("");
  }
  return lines;
}

/** Render a project card in the box style used by the original commands.ts */
function projectBox(lines: [string, string, string, string | null]): string[] {
  const [name, desc, tags, url] = lines;
  const rows = [
    `  │  ${padEndVisual(name, 40)}│`,
    `  │  ${padEndVisual(desc, 40)}│`,
    `  │  ${padEndVisual(tags, 40)}│`,
  ];
  if (url) rows.push(`  │  → ${padEndVisual(url, 38)}│`);
  return [
    "  ┌──────────────────────────────────────────┐",
    ...rows,
    "  └──────────────────────────────────────────┘",
    "",
  ];
}

export function renderProjects(): string[] {
  const lines: string[] = [
    "Projects",
    "════════════════════════════════════════════════",
    "",
  ];
  for (const p of PROJECTS_DATA) {
    lines.push(
      ...projectBox([p.name, p.description, p.tags, p.url ?? null])
    );
  }
  lines.push('  Type "cat resume.txt" for full history.');
  return lines;
}

export function renderContact(): string[] {
  return [
    "Contact",
    "════════════════════════════════════════════════",
    "",
    `  Personal  → ${PORTFOLIO.email.personal}`,
    `  Business  → ${PORTFOLIO.email.business}`,
    `  Web       → ${PORTFOLIO.web.studio}`,
    "",
    "  Feel free to reach out — I don't bite.",
    '  (Unless you send "Hi" with no context.)',
  ];
}

export function renderSocial(): string[] {
  return [
    "Links",
    "════════════════════════════════════════════════",
    "",
    `  Byteria   → ${PORTFOLIO.web.studio}`,
    `  Portfolio → ${PORTFOLIO.web.portfolio}`,
    `  Email     → ${PORTFOLIO.email.personal}`,
    "",
    "  (More links coming soon...)",
  ];
}

export function renderEmail(): string[] {
  return [
    "",
    `  Personal : ${PORTFOLIO.email.personal}`,
    `  Business : ${PORTFOLIO.email.business}`,
    "",
    "  Both work — pick whichever fits.",
  ];
}
