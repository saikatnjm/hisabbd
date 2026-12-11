import { simpleInterest } from "@/calculators/interest/logic";
import { formatTaka } from "@/lib/format";

/**
 * Simple interest on common sums for one year, and the same per month (yearly ÷ 12). People search for
 * exactly these ("50000 5 percent interest per year", "1 lakh interest per month"), so the page answers
 * them without typing. Figures come from the calculator's own simpleInterest(). Server Component, no JS.
 */
const PRINCIPALS = [50_000, 1_00_000] as const;
const RATES = [5, 8, 10, 12] as const;

const table = "w-full min-w-[22rem] text-left text-sm";
const cell = "border-b border-slate-200 py-2 pr-3";
const num = "border-b border-slate-200 py-2 pr-3 text-right tabular-nums";
const head = "border-b-2 border-slate-300 py-2 pr-3 font-semibold text-slate-900";
const headNum = "border-b-2 border-slate-300 py-2 pr-3 text-right font-semibold text-slate-900";

export function InterestQuickTable({ labels }: { labels: { rate: string; perYear: string; perMonth: string } }) {
  return (
    <div className="overflow-x-auto">
      <table className={table}>
        <thead>
          <tr>
            <td className="py-1" />
            {PRINCIPALS.map((p) => (
              <th key={p} scope="colgroup" colSpan={2} className="pt-1 pr-3 text-right font-semibold text-slate-900">
                {formatTaka(p)}
              </th>
            ))}
          </tr>
          <tr>
            <th scope="col" className={head}>{labels.rate}</th>
            {PRINCIPALS.map((p) => [
              <th key={`${p}y`} scope="col" className={headNum}>{labels.perYear}</th>,
              <th key={`${p}m`} scope="col" className={headNum}>{labels.perMonth}</th>,
            ])}
          </tr>
        </thead>
        <tbody>
          {RATES.map((r) => (
            <tr key={r}>
              <td className={cell}>{r}%</td>
              {PRINCIPALS.map((p) => {
                const year = simpleInterest(p, r, 1);
                return [
                  <td key={`${p}y`} className={num}>{formatTaka(year)}</td>,
                  <td key={`${p}m`} className={num}>{formatTaka(year / 12)}</td>,
                ];
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
