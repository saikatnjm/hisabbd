import { SplitCalculator } from "@/calculators/split/split-calculator";
import { SplitCalculatorContentBn } from "@/calculators/split/content.bn";
import { expenseSplitCalculator } from "@/calculators/split/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(expenseSplitCalculator, "bn");

export default function BanglaSplitCalculatorPage() {
  return (
    <CalculatorPage calculator={expenseSplitCalculator} locale="bn" content={<SplitCalculatorContentBn />}>
      <SplitCalculator />
    </CalculatorPage>
  );
}
