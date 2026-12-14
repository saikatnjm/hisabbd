import { BanglaDateCalculator } from "@/calculators/bangla-date/bangla-date-calculator";
import { BanglaDateCalculatorContentBn } from "@/calculators/bangla-date/content.bn";
import { banglaDateCalculator } from "@/calculators/bangla-date/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(banglaDateCalculator, "bn");

export default function BanglaBanglaDateCalculatorPage() {
  return (
    <CalculatorPage calculator={banglaDateCalculator} locale="bn" content={<BanglaDateCalculatorContentBn />}>
      <BanglaDateCalculator />
    </CalculatorPage>
  );
}
