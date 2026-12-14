/**
 * Minimal front matter reader for blog posts. Deliberately tiny so the site
 * needs no YAML dependency. Supported between the opening and closing `---`:
 *
 *   key: plain text value
 *   key: "a quoted value, JSON string rules"
 *   key: ["a JSON", "array of strings"]
 *
 * Blank lines and lines starting with `#` are ignored. Anything else is an error.
 */

export type FrontMatterValue = string | string[];

export type FrontMatterResult =
  | { ok: true; data: Record<string, FrontMatterValue>; body: string }
  | { ok: false; error: string };

const LINE = /^([A-Za-z][A-Za-z0-9]*):\s*(.*)$/;

function parseValue(raw: string): FrontMatterValue | null {
  const value = raw.trim();
  if (value.startsWith("[") || value.startsWith('"')) {
    try {
      const parsed: unknown = JSON.parse(value);
      if (typeof parsed === "string") return parsed;
      if (Array.isArray(parsed) && parsed.every((item) => typeof item === "string")) return parsed;
    } catch {
      // fall through to the error below
    }
    return null;
  }
  return value;
}

/** Splits a Markdown file into front matter and body. */
export function parseFrontMatter(source: string): FrontMatterResult {
  const text = source.replace(/^﻿/, "").replace(/\r\n?/g, "\n");
  if (!text.startsWith("---\n")) return { ok: false, error: "file must start with a --- front matter block" };
  const end = text.indexOf("\n---", 3);
  if (end === -1) return { ok: false, error: "front matter is not closed with ---" };
  const afterClose = text.indexOf("\n", end + 4);
  const body = afterClose === -1 ? "" : text.slice(afterClose + 1);

  const data: Record<string, FrontMatterValue> = {};
  const lines = text.slice(4, end).split("\n");
  for (const [index, line] of lines.entries()) {
    if (line.trim() === "" || line.trim().startsWith("#")) continue;
    const match = LINE.exec(line);
    if (!match) return { ok: false, error: `front matter line ${index + 2} is not "key: value"` };
    const key = match[1] ?? "";
    const raw = match[2] ?? "";
    if (key in data) return { ok: false, error: `front matter key "${key}" appears twice` };
    const value = parseValue(raw);
    if (value === null) return { ok: false, error: `front matter "${key}" is not a valid JSON string or string array` };
    data[key] = value;
  }
  return { ok: true, data, body: body.replace(/^\n+/, "") };
}
