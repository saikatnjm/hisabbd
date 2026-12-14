import { InterestCalculator } from "@/calculators/interest/interest-calculator";
import { InterestCalculatorContentBn } from "@/calculators/interest/content.bn";
import { interestCalculator } from "@/calculators/interest/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(interestCalculator, "bn");

export default function BanglaInterestCalculatorPage() {
  return (
    <CalculatorPage calculator={interestCalculator} locale="bn" content={<InterestCalculatorContentBn />}>
      <InterestCalculator />
    </CalculatorPage>
  );
}
