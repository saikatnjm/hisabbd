import { RetirementCalculator } from "@/calculators/retirement/retirement-calculator";
import { RetirementCalculatorContentBn } from "@/calculators/retirement/content.bn";
import { retirementCalculator } from "@/calculators/retirement/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(retirementCalculator, "bn");

export default function BanglaRetirementCalculatorPage() {
  return (
    <CalculatorPage calculator={retirementCalculator} locale="bn" content={<RetirementCalculatorContentBn />}>
      <RetirementCalculator />
    </CalculatorPage>
  );
}
