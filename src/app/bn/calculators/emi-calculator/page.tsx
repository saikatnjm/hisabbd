import { EmiCalculator } from "@/calculators/emi/emi-calculator";
import { EmiCalculatorContentBn } from "@/calculators/emi/content.bn";
import { emiCalculator } from "@/calculators/emi/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(emiCalculator, "bn");

export default function BanglaEmiCalculatorPage() {
  return (
    <CalculatorPage calculator={emiCalculator} locale="bn" content={<EmiCalculatorContentBn />}>
      <EmiCalculator />
    </CalculatorPage>
  );
}
