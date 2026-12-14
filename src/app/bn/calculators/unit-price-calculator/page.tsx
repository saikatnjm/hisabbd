import { UnitPriceCalculator } from "@/calculators/unit-price/unit-price-calculator";
import { UnitPriceCalculatorContentBn } from "@/calculators/unit-price/content.bn";
import { unitPriceCalculator } from "@/calculators/unit-price/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(unitPriceCalculator, "bn");

export default function BanglaUnitPriceCalculatorPage() {
  return (
    <CalculatorPage calculator={unitPriceCalculator} locale="bn" content={<UnitPriceCalculatorContentBn />}>
      <UnitPriceCalculator />
    </CalculatorPage>
  );
}
