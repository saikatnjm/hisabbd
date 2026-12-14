import { ZakatCalculator } from "@/calculators/zakat/zakat-calculator";
import { ZakatCalculatorContentBn } from "@/calculators/zakat/content.bn";
import { zakatCalculator } from "@/calculators/zakat/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(zakatCalculator, "bn");

export default function BanglaZakatCalculatorPage() {
  return (
    <CalculatorPage calculator={zakatCalculator} locale="bn" content={<ZakatCalculatorContentBn />}>
      <ZakatCalculator />
    </CalculatorPage>
  );
}
