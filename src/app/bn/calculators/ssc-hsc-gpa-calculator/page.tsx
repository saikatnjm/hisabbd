import { SscHscGpaCalculator } from "@/calculators/ssc-hsc-gpa/ssc-hsc-gpa-calculator";
import { SscHscGpaCalculatorContentBn } from "@/calculators/ssc-hsc-gpa/content.bn";
import { sscHscGpaCalculator } from "@/calculators/ssc-hsc-gpa/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(sscHscGpaCalculator, "bn");

export default function BanglaSscHscGpaCalculatorPage() {
  return (
    <CalculatorPage calculator={sscHscGpaCalculator} locale="bn" content={<SscHscGpaCalculatorContentBn />}>
      <SscHscGpaCalculator />
    </CalculatorPage>
  );
}
