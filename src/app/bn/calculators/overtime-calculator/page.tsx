import { OvertimeCalculator } from "@/calculators/overtime/overtime-calculator";
import { OvertimeCalculatorContentBn } from "@/calculators/overtime/content.bn";
import { overtimeCalculator } from "@/calculators/overtime/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(overtimeCalculator, "bn");

export default function BanglaOvertimeCalculatorPage() {
  return (
    <CalculatorPage calculator={overtimeCalculator} locale="bn" content={<OvertimeCalculatorContentBn />}>
      <OvertimeCalculator />
    </CalculatorPage>
  );
}
