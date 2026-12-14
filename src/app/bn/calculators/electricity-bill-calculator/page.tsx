import { ElectricityCalculator } from "@/calculators/electricity/electricity-calculator";
import { ElectricityCalculatorContentBn } from "@/calculators/electricity/content.bn";
import { electricityCalculator } from "@/calculators/electricity/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(electricityCalculator, "bn");

export default function BanglaElectricityCalculatorPage() {
  return (
    <CalculatorPage calculator={electricityCalculator} locale="bn" content={<ElectricityCalculatorContentBn />}>
      <ElectricityCalculator />
    </CalculatorPage>
  );
}
