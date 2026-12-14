import { AUTHOR, siteConfig } from "@/config/site";

/*
 * The maker's signature in the browser console (DevTools): name, a sloth, a
 * line, and the portfolio and Buy Me a Coffee links. A plain inline script
 * with no dependencies; it logs nothing about the visitor and sends nothing.
 */

const NAME_ART = [
  "  ___       _ _        _   ",
  " / __| __ _(_) |____ _| |_ ",
  " \\__ \\/ _` | | / / _` |  _|",
  " |___/\\__,_|_|_\\_\\__,_|\\__|",
].join("\n");

const SLOTH = [
  " _____________________________",
  "      \\\\  //                  ",
  "       \\\\//    .-\"\"\"-.         ",
  "        ||    / -   - \\    z  ",
  "        ||   | (o) (o) |  z   ",
  "        ||    \\   ^   /  z    ",
  "        ||   / '-...-' \\      ",
  "        ||__/ /|     |\\ \\__   ",
  "        \\____/ |_____| \\____/ ",
].join("\n");

const LINES: readonly (readonly [text: string, css: string])[] = [
  [NAME_ART, "color:#0b6e6e;font-weight:bold;font-family:monospace"],
  [`${siteConfig.name} — made by ${AUTHOR.name}`, "font-weight:bold"],
  [SLOTH, "color:#92400e;font-family:monospace"],
  ["I'm a sloth: slow to move, quick with your hisab. 🦥", "font-style:italic"],
  [`🌐 Portfolio: ${AUTHOR.portfolio}`, "color:#2563eb"],
  [`☕ Buy me a coffee: ${AUTHOR.coffee}`, "color:#b45309;font-weight:bold"],
];

/** Inline script that prints the signature once per page load. Must never throw. */
export const CONSOLE_SIGNATURE_SCRIPT = `try{if(!window.__hisabSig){window.__hisabSig=1;${LINES.map(
  ([text, css]) => `console.log(${JSON.stringify(`%c${text}`)},${JSON.stringify(css)});`,
).join("")}}}catch(e){}`;
