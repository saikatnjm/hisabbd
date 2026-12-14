import { Fragment } from "react";
import { LazyLink as Link } from "@/components/ui/lazy-link";
import { localePath, type Locale } from "@/i18n/locales";
import { cn } from "@/lib/cn";
import { parseMarkdown, type Block, type Inline } from "./markdown";

const linkClasses = "font-semibold text-brand-700 underline underline-offset-4";

function InlineNodes({ nodes, locale }: { nodes: readonly Inline[]; locale: Locale }) {
  return nodes.map((node, index) => {
    switch (node.type) {
      case "text":
        return <Fragment key={index}>{node.text}</Fragment>;
      case "strong":
        return (
          <strong key={index}>
            <InlineNodes nodes={node.children} locale={locale} />
          </strong>
        );
      case "em":
        return (
          <em key={index}>
            <InlineNodes nodes={node.children} locale={locale} />
          </em>
        );
      case "code":
        return (
          <code key={index} className="rounded bg-slate-100 px-1 py-0.5 text-[0.9em]">
            {node.text}
          </code>
        );
      case "link":
        // Site links are written without /bn; each language's page adds its own prefix.
        return node.href.startsWith("/") ? (
          <Link key={index} href={localePath(locale, node.href)} className={linkClasses}>
            <InlineNodes nodes={node.children} locale={locale} />
          </Link>
        ) : (
          <a key={index} href={node.href} className={linkClasses} rel="noopener noreferrer" target="_blank">
            <InlineNodes nodes={node.children} locale={locale} />
          </a>
        );
    }
  });
}

function BlockNode({ block, locale }: { block: Block; locale: Locale }) {
  switch (block.type) {
    case "h1":
    case "heading":
      return block.type === "heading" && block.level === 3 ? (
        <h3 className="pt-2 font-display text-lg font-semibold text-slate-900">
          <InlineNodes nodes={block.children} locale={locale} />
        </h3>
      ) : (
        <h2 className="pt-6 font-display text-2xl font-bold tracking-tight text-slate-900">
          <InlineNodes nodes={block.children} locale={locale} />
        </h2>
      );
    case "paragraph":
      return (
        <p>
          <InlineNodes nodes={block.children} locale={locale} />
        </p>
      );
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List className={cn("space-y-2 pl-5", block.ordered ? "list-decimal" : "list-disc")}>
          {block.items.map((item, index) => (
            <li key={index}>
              <InlineNodes nodes={item} locale={locale} />
            </li>
          ))}
        </List>
      );
    }
    case "note":
      return (
        <p className="rounded-2xl border border-brand-200 bg-brand-50 p-4 text-slate-800 sm:p-5">
          <InlineNodes nodes={block.children} locale={locale} />
        </p>
      );
    case "table":
      return (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[20rem] text-left text-sm">
            <thead>
              <tr>
                {block.header.map((cell, column) => (
                  <th
                    key={column}
                    scope="col"
                    className={cn(
                      "border-b-2 border-slate-300 py-2 pr-3 font-semibold text-slate-900",
                      block.align[column] === "right" && "text-right",
                    )}
                  >
                    <InlineNodes nodes={cell} locale={locale} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, column) => (
                    <td
                      key={column}
                      className={cn(
                        "border-b border-slate-200 py-2 pr-3",
                        block.align[column] === "right" && "text-right tabular-nums",
                      )}
                    >
                      <InlineNodes nodes={cell} locale={locale} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "divider":
      return <hr className="border-slate-200" />;
  }
}

/** Renders a post's Markdown body as article markup (Server Component, no client JS besides links). */
export function MarkdownView({ source, locale }: { source: string; locale: Locale }) {
  return (
    <div className="space-y-4 text-lg leading-relaxed text-slate-700 [&_strong]:text-slate-900">
      {parseMarkdown(source).map((block, index) => (
        <BlockNode key={index} block={block} locale={locale} />
      ))}
    </div>
  );
}
