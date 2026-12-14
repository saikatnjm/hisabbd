import { DateDifferenceCalculator } from "@/calculators/date-difference/date-difference-calculator";
import { DateDifferenceContentBn } from "@/calculators/date-difference/content.bn";
import { dateDifferenceCalculator } from "@/calculators/date-difference/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(dateDifferenceCalculator, "bn");

export default function BanglaDateDifferenceCalculatorPage() {
  return (
    <CalculatorPage calculator={dateDifferenceCalculator} locale="bn" content={<DateDifferenceContentBn />}>
      <DateDifferenceCalculator />
    </CalculatorPage>
  );
}
