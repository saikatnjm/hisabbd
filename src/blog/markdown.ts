/**
 * A small Markdown parser for blog posts: pure functions, no React, no
 * dependency. It returns a plain tree that markdown-view.tsx renders as React
 * elements (never raw HTML, so a post cannot inject markup or scripts).
 *
 * Supported (one construct per line, as most editors write it):
 *   ## Heading, ### Subheading     (no # H1: the post title is the H1)
 *   paragraphs                     (consecutive lines join with a space)
 *   - item / * item                (bullet list; indented lines continue an item)
 *   1. item                        (numbered list)
 *   > text                         (a highlighted note)
 *   | a | b |                      (table: header row, |---|---:| row, body rows;
 *                                   ---: right-aligns a column, e.g. for amounts)
 *   ---                            (divider)
 * Inline: **bold**, *italic*, `code`, [text](/calculators/x or https://…),
 * and \* to write a literal character.
 * Raw HTML is not supported and shows as text.
 */

export type Inline =
  | { type: "text"; text: string }
  | { type: "strong"; children: Inline[] }
  | { type: "em"; children: Inline[] }
  | { type: "code"; text: string }
  | { type: "link"; href: string; children: Inline[] };

export type Block =
  | { type: "heading"; level: 2 | 3; children: Inline[] }
  | { type: "paragraph"; children: Inline[] }
  | { type: "list"; ordered: boolean; items: Inline[][] }
  | { type: "note"; children: Inline[] }
  | { type: "table"; align: ("left" | "right")[]; header: Inline[][]; rows: Inline[][][] }
  | { type: "divider" }
  /** A `# ` line: reported by validation, rendered as an h2. */
  | { type: "h1"; children: Inline[] };

function pushText(out: Inline[], text: string) {
  if (!text) return;
  const last = out.at(-1);
  if (last?.type === "text") last.text += text;
  else out.push({ type: "text", text });
}

/** Parses inline Markdown (bold, italic, code, links). */
export function parseInline(source: string): Inline[] {
  const out: Inline[] = [];
  let i = 0;
  while (i < source.length) {
    const ch = source.charAt(i);

    if (ch === "\\" && i + 1 < source.length) {
      pushText(out, source.charAt(i + 1));
      i += 2;
      continue;
    }

    if (ch === "`") {
      const close = source.indexOf("`", i + 1);
      if (close > i + 1) {
        out.push({ type: "code", text: source.slice(i + 1, close) });
        i = close + 1;
        continue;
      }
    }

    if (ch === "*" && source.charAt(i + 1) === "*") {
      const close = source.indexOf("**", i + 2);
      if (close > i + 2) {
        out.push({ type: "strong", children: parseInline(source.slice(i + 2, close)) });
        i = close + 2;
        continue;
      }
    }

    if (ch === "*" && source.charAt(i + 1) !== "*" && source.charAt(i + 1) !== " ") {
      let close = source.indexOf("*", i + 1);
      while (close !== -1 && source.charAt(close + 1) === "*") close = source.indexOf("*", close + 2);
      if (close > i + 1) {
        out.push({ type: "em", children: parseInline(source.slice(i + 1, close)) });
        i = close + 1;
        continue;
      }
    }

    if (ch === "[") {
      const closeText = source.indexOf("](", i + 1);
      const closeHref = closeText === -1 ? -1 : source.indexOf(")", closeText + 2);
      if (closeText > i + 1 && closeHref > closeText + 2) {
        const href = source.slice(closeText + 2, closeHref).trim();
        if (!/\s/.test(href)) {
          out.push({ type: "link", href, children: parseInline(source.slice(i + 1, closeText)) });
          i = closeHref + 1;
          continue;
        }
      }
    }

    pushText(out, ch);
    i += 1;
  }
  return out;
}

const HEADING = /^(#{1,3})\s+(.+?)\s*#*\s*$/;
const BULLET = /^[-*]\s+(.*)$/;
const ORDERED = /^\d+[.)]\s+(.*)$/;
const DIVIDER = /^(?:-{3,}|\*{3,})\s*$/;
const TABLE_SEPARATOR = /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/;

function tableCells(line: string): string[] {
  let row = line.trim();
  if (row.startsWith("|")) row = row.slice(1);
  if (row.endsWith("|") && !row.endsWith("\\|")) row = row.slice(0, -1);
  return row.split(/(?<!\\)\|/).map((cell) => cell.trim().replace(/\\\|/g, "|"));
}

/** Parses a Markdown body into blocks. */
export function parseMarkdown(source: string): Block[] {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const at = (index: number): string => lines[index] ?? "";
  const blocks: Block[] = [];
  let i = 0;

  while (i < lines.length) {
    const trimmed = at(i).trim();

    if (trimmed === "") {
      i += 1;
      continue;
    }

    const heading = HEADING.exec(trimmed);
    if (heading) {
      const level = (heading[1] ?? "").length;
      const children = parseInline(heading[2] ?? "");
      blocks.push(level === 1 ? { type: "h1", children } : { type: "heading", level: level as 2 | 3, children });
      i += 1;
      continue;
    }

    if (DIVIDER.test(trimmed)) {
      blocks.push({ type: "divider" });
      i += 1;
      continue;
    }

    if (trimmed.startsWith("|") && i + 1 < lines.length && TABLE_SEPARATOR.test(at(i + 1).trim())) {
      const header = tableCells(trimmed);
      const align = tableCells(at(i + 1)).map((cell) => (cell.endsWith(":") ? "right" : "left") as "left" | "right");
      const rows: Inline[][][] = [];
      i += 2;
      while (i < lines.length && at(i).trim().startsWith("|")) {
        const cells = tableCells(at(i));
        rows.push(header.map((_, column) => parseInline(cells[column] ?? "")));
        i += 1;
      }
      blocks.push({ type: "table", align: header.map((_, column) => align[column] ?? "left"), header: header.map(parseInline), rows });
      continue;
    }

    if (trimmed.startsWith(">")) {
      const parts: string[] = [];
      while (i < lines.length && at(i).trim().startsWith(">")) {
        parts.push(at(i).trim().replace(/^>\s?/, ""));
        i += 1;
      }
      blocks.push({ type: "note", children: parseInline(parts.join(" ").trim()) });
      continue;
    }

    const bullet = BULLET.exec(trimmed);
    const ordered = ORDERED.exec(trimmed);
    if (bullet || ordered) {
      const isOrdered = !bullet;
      const pattern = isOrdered ? ORDERED : BULLET;
      const items: string[] = [];
      while (i < lines.length) {
        const current = at(i);
        const match = pattern.exec(current.trim());
        if (match && !/^\s{2,}/.test(current)) {
          items.push(match[1] ?? "");
        } else if (current.trim() !== "" && /^\s+/.test(current) && items.length > 0) {
          items[items.length - 1] += ` ${current.trim()}`;
        } else {
          break;
        }
        i += 1;
      }
      blocks.push({ type: "list", ordered: isOrdered, items: items.map(parseInline) });
      continue;
    }

    const parts: string[] = [];
    while (i < lines.length) {
      const current = at(i).trim();
      if (
        current === "" ||
        HEADING.test(current) ||
        DIVIDER.test(current) ||
        current.startsWith(">") ||
        current.startsWith("|") ||
        BULLET.test(current) ||
        ORDERED.test(current)
      ) {
        break;
      }
      parts.push(current);
      i += 1;
    }
    blocks.push({ type: "paragraph", children: parseInline(parts.join(" ")) });
  }

  return blocks;
}

function collect(inlines: readonly Inline[], visit: (node: Inline) => void) {
  for (const node of inlines) {
    visit(node);
    if (node.type === "strong" || node.type === "em" || node.type === "link") collect(node.children, visit);
  }
}

function blockInlines(block: Block): Inline[][] {
  switch (block.type) {
    case "heading":
    case "paragraph":
    case "note":
    case "h1":
      return [block.children];
    case "list":
      return block.items;
    case "table":
      return [...block.header, ...block.rows.flat()];
    case "divider":
      return [];
  }
}

/** Every link target in the body, in order. */
export function markdownLinks(blocks: readonly Block[]): string[] {
  const hrefs: string[] = [];
  for (const block of blocks) {
    for (const inlines of blockInlines(block)) collect(inlines, (node) => node.type === "link" && hrefs.push(node.href));
  }
  return hrefs;
}

/** Plain text of inline nodes (for headings' ids, word counts, RSS). */
export function inlineText(inlines: readonly Inline[]): string {
  return inlines
    .map((node) => (node.type === "text" || node.type === "code" ? node.text : inlineText(node.children)))
    .join("");
}

/** Number of words in the body's visible text. */
export function markdownWordCount(blocks: readonly Block[]): number {
  return blocks
    .flatMap(blockInlines)
    .map(inlineText)
    .join(" ")
    .split(/\s+/)
    .filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
}
