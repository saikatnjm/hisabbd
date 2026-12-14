import { ProfitLossCalculator } from "@/calculators/profit-loss/profit-loss-calculator";
import { ProfitLossCalculatorContentBn } from "@/calculators/profit-loss/content.bn";
import { profitLossCalculator } from "@/calculators/profit-loss/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(profitLossCalculator, "bn");

export default function BanglaProfitLossCalculatorPage() {
  return (
    <CalculatorPage calculator={profitLossCalculator} locale="bn" content={<ProfitLossCalculatorContentBn />}>
      <ProfitLossCalculator />
    </CalculatorPage>
  );
}
