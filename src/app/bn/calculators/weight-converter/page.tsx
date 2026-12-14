import { WeightCalculator } from "@/calculators/weight/weight-calculator";
import { WeightCalculatorContentBn } from "@/calculators/weight/content.bn";
import { weightConverter } from "@/calculators/weight/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(weightConverter, "bn");

export default function BanglaWeightCalculatorPage() {
  return (
    <CalculatorPage calculator={weightConverter} locale="bn" content={<WeightCalculatorContentBn />}>
      <WeightCalculator />
    </CalculatorPage>
  );
}
