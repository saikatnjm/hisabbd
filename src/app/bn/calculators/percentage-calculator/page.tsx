import { PercentageCalculator } from "@/calculators/percentage/percentage-calculator";
import { PercentageCalculatorContentBn } from "@/calculators/percentage/content.bn";
import { percentageCalculator } from "@/calculators/percentage/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(percentageCalculator, "bn");

export default function BanglaPercentageCalculatorPage() {
  return (
    <CalculatorPage calculator={percentageCalculator} locale="bn" content={<PercentageCalculatorContentBn />}>
      <PercentageCalculator />
    </CalculatorPage>
  );
}
