import { CashCalculator } from "@/calculators/cash/cash-calculator";
import { CashCalculatorContentBn } from "@/calculators/cash/content.bn";
import { cashCounter } from "@/calculators/cash/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(cashCounter, "bn");

export default function BanglaCashCalculatorPage() {
  return (
    <CalculatorPage calculator={cashCounter} locale="bn" content={<CashCalculatorContentBn />}>
      <CashCalculator />
    </CalculatorPage>
  );
}
