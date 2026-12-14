import { WorkHoursCalculator } from "@/calculators/work-hours/work-hours-calculator";
import { WorkHoursCalculatorContentBn } from "@/calculators/work-hours/content.bn";
import { workHoursCalculator } from "@/calculators/work-hours/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(workHoursCalculator, "bn");

export default function BanglaWorkHoursCalculatorPage() {
  return (
    <CalculatorPage calculator={workHoursCalculator} locale="bn" content={<WorkHoursCalculatorContentBn />}>
      <WorkHoursCalculator />
    </CalculatorPage>
  );
}
