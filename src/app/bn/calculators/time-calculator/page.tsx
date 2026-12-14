import { TimeAddCalculator } from "@/calculators/time-add/time-add-calculator";
import { TimeAddCalculatorContentBn } from "@/calculators/time-add/content.bn";
import { timeAddCalculator } from "@/calculators/time-add/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(timeAddCalculator, "bn");

export default function BanglaTimeAddCalculatorPage() {
  return (
    <CalculatorPage calculator={timeAddCalculator} locale="bn" content={<TimeAddCalculatorContentBn />}>
      <TimeAddCalculator />
    </CalculatorPage>
  );
}
