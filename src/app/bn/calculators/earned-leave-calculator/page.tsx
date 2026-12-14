import { LeaveCalculator } from "@/calculators/leave/leave-calculator";
import { LeaveCalculatorContentBn } from "@/calculators/leave/content.bn";
import { leaveCalculator } from "@/calculators/leave/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(leaveCalculator, "bn");

export default function BanglaLeaveCalculatorPage() {
  return (
    <CalculatorPage calculator={leaveCalculator} locale="bn" content={<LeaveCalculatorContentBn />}>
      <LeaveCalculator />
    </CalculatorPage>
  );
}
