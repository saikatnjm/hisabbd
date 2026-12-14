import { CgpaCalculator } from "@/calculators/cgpa/cgpa-calculator";
import { CgpaCalculatorContentBn } from "@/calculators/cgpa/content.bn";
import { cgpaCalculator } from "@/calculators/cgpa/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(cgpaCalculator, "bn");

export default function BanglaCgpaCalculatorPage() {
  return (
    <CalculatorPage calculator={cgpaCalculator} locale="bn" content={<CgpaCalculatorContentBn />}>
      <CgpaCalculator />
    </CalculatorPage>
  );
}
