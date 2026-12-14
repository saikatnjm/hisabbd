import { OvulationCalculator } from "@/calculators/ovulation/ovulation-calculator";
import { OvulationCalculatorContentBn } from "@/calculators/ovulation/content.bn";
import { ovulationCalculator } from "@/calculators/ovulation/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(ovulationCalculator, "bn");

export default function BanglaOvulationCalculatorPage() {
  return (
    <CalculatorPage calculator={ovulationCalculator} locale="bn" content={<OvulationCalculatorContentBn />}>
      <OvulationCalculator />
    </CalculatorPage>
  );
}
