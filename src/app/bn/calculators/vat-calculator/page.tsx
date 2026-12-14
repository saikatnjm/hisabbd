import { VatCalculator } from "@/calculators/vat/vat-calculator";
import { VatCalculatorContentBn } from "@/calculators/vat/content.bn";
import { vatCalculator } from "@/calculators/vat/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(vatCalculator, "bn");

export default function BanglaVatCalculatorPage() {
  return (
    <CalculatorPage calculator={vatCalculator} locale="bn" content={<VatCalculatorContentBn />}>
      <VatCalculator />
    </CalculatorPage>
  );
}
