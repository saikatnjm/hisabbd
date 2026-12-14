import { AmountInWordsCalculator } from "@/calculators/amount-in-words/amount-in-words-calculator";
import { AmountInWordsContentBn } from "@/calculators/amount-in-words/content.bn";
import { amountInWordsCalculator } from "@/calculators/amount-in-words/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(amountInWordsCalculator, "bn");

export default function BanglaAmountInWordsCalculatorPage() {
  return (
    <CalculatorPage calculator={amountInWordsCalculator} locale="bn" content={<AmountInWordsContentBn />}>
      <AmountInWordsCalculator />
    </CalculatorPage>
  );
}
