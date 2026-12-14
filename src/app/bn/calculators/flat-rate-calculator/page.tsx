import { FlatRateCalculator } from "@/calculators/flat-rate/flat-rate-calculator";
import { FlatRateCalculatorContentBn } from "@/calculators/flat-rate/content.bn";
import { flatRateCalculator } from "@/calculators/flat-rate/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(flatRateCalculator, "bn");

export default function BanglaFlatRateCalculatorPage() {
  return (
    <CalculatorPage calculator={flatRateCalculator} locale="bn" content={<FlatRateCalculatorContentBn />}>
      <FlatRateCalculator />
    </CalculatorPage>
  );
}
