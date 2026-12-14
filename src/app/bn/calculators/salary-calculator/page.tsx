import { SalaryCalculator } from "@/calculators/salary/salary-calculator";
import { SalaryCalculatorContentBn } from "@/calculators/salary/content.bn";
import { salaryCalculator } from "@/calculators/salary/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(salaryCalculator, "bn");

export default function BanglaSalaryCalculatorPage() {
  return (
    <CalculatorPage calculator={salaryCalculator} locale="bn" content={<SalaryCalculatorContentBn />}>
      <SalaryCalculator />
    </CalculatorPage>
  );
}
