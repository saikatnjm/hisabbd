import { SettlementCalculator } from "@/calculators/settlement/settlement-calculator";
import { SettlementCalculatorContentBn } from "@/calculators/settlement/content.bn";
import { settlementCalculator } from "@/calculators/settlement/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(settlementCalculator, "bn");

export default function BanglaSettlementCalculatorPage() {
  return (
    <CalculatorPage calculator={settlementCalculator} locale="bn" content={<SettlementCalculatorContentBn />}>
      <SettlementCalculator />
    </CalculatorPage>
  );
}
