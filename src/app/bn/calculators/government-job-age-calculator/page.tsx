import { JobAgeCalculator } from "@/calculators/job-age/job-age-calculator";
import { JobAgeCalculatorContentBn } from "@/calculators/job-age/content.bn";
import { jobAgeCalculator } from "@/calculators/job-age/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(jobAgeCalculator, "bn");

export default function BanglaJobAgeCalculatorPage() {
  return (
    <CalculatorPage calculator={jobAgeCalculator} locale="bn" content={<JobAgeCalculatorContentBn />}>
      <JobAgeCalculator />
    </CalculatorPage>
  );
}
