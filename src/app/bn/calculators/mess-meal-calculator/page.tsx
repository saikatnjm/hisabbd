import { MessCalculator } from "@/calculators/mess/mess-calculator";
import { MessCalculatorContentBn } from "@/calculators/mess/content.bn";
import { messMealCalculator } from "@/calculators/mess/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(messMealCalculator, "bn");

export default function BanglaMessCalculatorPage() {
  return (
    <CalculatorPage calculator={messMealCalculator} locale="bn" content={<MessCalculatorContentBn />}>
      <MessCalculator />
    </CalculatorPage>
  );
}
