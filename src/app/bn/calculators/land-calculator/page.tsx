import { LandCalculator } from "@/calculators/land/land-calculator";
import { LandCalculatorContentBn } from "@/calculators/land/content.bn";
import { landCalculator } from "@/calculators/land/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(landCalculator, "bn");

export default function BanglaLandCalculatorPage() {
  return (
    <CalculatorPage calculator={landCalculator} locale="bn" content={<LandCalculatorContentBn />}>
      <LandCalculator />
    </CalculatorPage>
  );
}
