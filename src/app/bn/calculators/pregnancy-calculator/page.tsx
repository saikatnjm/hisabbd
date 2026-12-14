import { PregnancyCalculator } from "@/calculators/pregnancy/pregnancy-calculator";
import { PregnancyCalculatorContentBn } from "@/calculators/pregnancy/content.bn";
import { pregnancyCalculator } from "@/calculators/pregnancy/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(pregnancyCalculator, "bn");

export default function BanglaPregnancyCalculatorPage() {
  return (
    <CalculatorPage calculator={pregnancyCalculator} locale="bn" content={<PregnancyCalculatorContentBn />}>
      <PregnancyCalculator />
    </CalculatorPage>
  );
}
