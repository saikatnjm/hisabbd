import { FdrCalculator } from "@/calculators/fdr/fdr-calculator";
import { FdrCalculatorContentBn } from "@/calculators/fdr/content.bn";
import { fdrCalculator } from "@/calculators/fdr/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(fdrCalculator, "bn");

export default function BanglaFdrCalculatorPage() {
  return (
    <CalculatorPage calculator={fdrCalculator} locale="bn" content={<FdrCalculatorContentBn />}>
      <FdrCalculator />
    </CalculatorPage>
  );
}
