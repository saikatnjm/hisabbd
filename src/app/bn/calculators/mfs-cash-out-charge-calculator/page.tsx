import { MfsChargeCalculator } from "@/calculators/mfs-charge/mfs-charge-calculator";
import { MfsChargeCalculatorContentBn } from "@/calculators/mfs-charge/content.bn";
import { mfsChargeCalculator } from "@/calculators/mfs-charge/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(mfsChargeCalculator, "bn");

export default function BanglaMfsChargeCalculatorPage() {
  return (
    <CalculatorPage calculator={mfsChargeCalculator} locale="bn" content={<MfsChargeCalculatorContentBn />}>
      <MfsChargeCalculator />
    </CalculatorPage>
  );
}
