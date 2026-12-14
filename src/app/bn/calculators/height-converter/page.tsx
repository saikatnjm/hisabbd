import { HeightCalculator } from "@/calculators/height/height-calculator";
import { HeightCalculatorContentBn } from "@/calculators/height/content.bn";
import { heightConverter } from "@/calculators/height/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(heightConverter, "bn");

export default function BanglaHeightCalculatorPage() {
  return (
    <CalculatorPage calculator={heightConverter} locale="bn" content={<HeightCalculatorContentBn />}>
      <HeightCalculator />
    </CalculatorPage>
  );
}
