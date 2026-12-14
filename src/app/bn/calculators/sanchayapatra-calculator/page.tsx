import { SanchayapatraCalculator } from "@/calculators/sanchayapatra/sanchayapatra-calculator";
import { SanchayapatraCalculatorContentBn } from "@/calculators/sanchayapatra/content.bn";
import { sanchayapatraCalculator } from "@/calculators/sanchayapatra/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(sanchayapatraCalculator, "bn");

export default function BanglaSanchayapatraCalculatorPage() {
  return (
    <CalculatorPage calculator={sanchayapatraCalculator} locale="bn" content={<SanchayapatraCalculatorContentBn />}>
      <SanchayapatraCalculator />
    </CalculatorPage>
  );
}
