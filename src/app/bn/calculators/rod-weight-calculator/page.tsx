import { RodCalculator } from "@/calculators/rod/rod-calculator";
import { RodCalculatorContentBn } from "@/calculators/rod/content.bn";
import { rodWeightCalculator } from "@/calculators/rod/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(rodWeightCalculator, "bn");

export default function BanglaRodCalculatorPage() {
  return (
    <CalculatorPage calculator={rodWeightCalculator} locale="bn" content={<RodCalculatorContentBn />}>
      <RodCalculator />
    </CalculatorPage>
  );
}
