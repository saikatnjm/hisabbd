import { AgeCalculator } from "@/calculators/age/age-calculator";
import { AgeCalculatorContentBn } from "@/calculators/age/content.bn";
import { ageCalculator } from "@/calculators/age/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(ageCalculator, "bn");

export default function BanglaAgeCalculatorPage() {
  return (
    <CalculatorPage calculator={ageCalculator} locale="bn" content={<AgeCalculatorContentBn />}>
      <AgeCalculator />
    </CalculatorPage>
  );
}
