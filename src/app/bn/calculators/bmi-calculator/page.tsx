import { BmiCalculator } from "@/calculators/bmi/bmi-calculator";
import { BmiCalculatorContentBn } from "@/calculators/bmi/content.bn";
import { bmiCalculator } from "@/calculators/bmi/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(bmiCalculator, "bn");

export default function BanglaBmiCalculatorPage() {
  return (
    <CalculatorPage calculator={bmiCalculator} locale="bn" content={<BmiCalculatorContentBn />}>
      <BmiCalculator />
    </CalculatorPage>
  );
}
