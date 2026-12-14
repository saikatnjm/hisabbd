import { GoldCalculator } from "@/calculators/gold/gold-calculator";
import { GoldCalculatorContentBn } from "@/calculators/gold/content.bn";
import { goldCalculator } from "@/calculators/gold/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(goldCalculator, "bn");

export default function BanglaGoldCalculatorPage() {
  return (
    <CalculatorPage calculator={goldCalculator} locale="bn" content={<GoldCalculatorContentBn />}>
      <GoldCalculator />
    </CalculatorPage>
  );
}
