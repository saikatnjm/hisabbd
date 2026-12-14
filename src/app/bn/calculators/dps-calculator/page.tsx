import { DpsCalculator } from "@/calculators/dps/dps-calculator";
import { DpsCalculatorContentBn } from "@/calculators/dps/content.bn";
import { dpsCalculator } from "@/calculators/dps/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(dpsCalculator, "bn");

export default function BanglaDpsCalculatorPage() {
  return (
    <CalculatorPage calculator={dpsCalculator} locale="bn" content={<DpsCalculatorContentBn />}>
      <DpsCalculator />
    </CalculatorPage>
  );
}
