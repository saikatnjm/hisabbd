import { bmiFromMetric, classifyBmi } from "@/calculators/bmi/logic";
import { roundTo } from "@/lib/number";

/**
 * A BMI lookup chart: rows are heights in cm, columns weights in kg, each cell the BMI rounded to one
 * decimal (the calculator's rule 4). People search for one pair ("weight 50 height 162", "bmi 22.6"),
 * so a chart answers that without typing. Healthy cells are bold. Server Component, no JS.
 */
const HEIGHTS_CM = [150, 155, 160, 165, 170, 175, 180] as const;
const WEIGHTS_KG = [45, 50, 55, 60, 65, 70, 75, 80, 85, 90] as const;

const table = "w-full min-w-[36rem] text-sm";
const cell = "border-b border-slate-200 py-2 pr-2 text-right tabular-nums";
const head = "border-b-2 border-slate-300 py-2 pr-2 text-right font-semibold text-slate-900";

export function BmiChart({ heightLabel, weightLabel }: { heightLabel: string; weightLabel: string }) {
  return (
    <div className="overflow-x-auto">
      <table className={table}>
        <thead>
          <tr>
            <th scope="col" className="border-b-2 border-slate-300 py-2 pr-2 text-left font-semibold text-slate-900">
              {heightLabel} ↓ {weightLabel} →
            </th>
            {WEIGHTS_KG.map((kg) => (
              <th key={kg} scope="col" className={head}>
                {kg}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {HEIGHTS_CM.map((cm) => (
            <tr key={cm}>
              <th scope="row" className="border-b border-slate-200 py-2 pr-2 text-left font-semibold tabular-nums text-slate-900">
                {cm}
              </th>
              {WEIGHTS_KG.map((kg) => {
                const bmi = roundTo(bmiFromMetric(kg, cm), 1);
                const healthy = classifyBmi(bmi).category === "healthy";
                return (
                  <td key={kg} className={healthy ? `${cell} font-bold text-brand-700` : cell}>
                    {bmi.toFixed(1)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
