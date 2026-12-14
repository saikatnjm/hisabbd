import { DiscountCalculator } from "@/calculators/discount/discount-calculator";
import { DiscountCalculatorContentBn } from "@/calculators/discount/content.bn";
import { discountCalculator } from "@/calculators/discount/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(discountCalculator, "bn");

export default function BanglaDiscountCalculatorPage() {
  return (
    <CalculatorPage calculator={discountCalculator} locale="bn" content={<DiscountCalculatorContentBn />}>
      <DiscountCalculator />
    </CalculatorPage>
  );
}
