import { GpaCalculator } from "@/calculators/gpa/gpa-calculator";
import { GpaCalculatorContentBn } from "@/calculators/gpa/content.bn";
import { gpaCalculator } from "@/calculators/gpa/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(gpaCalculator, "bn");

export default function BanglaGpaCalculatorPage() {
  return (
    <CalculatorPage calculator={gpaCalculator} locale="bn" content={<GpaCalculatorContentBn />}>
      <GpaCalculator />
    </CalculatorPage>
  );
}
