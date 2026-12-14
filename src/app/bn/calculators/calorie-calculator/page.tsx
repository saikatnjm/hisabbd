import { CalorieCalculator } from "@/calculators/calorie/calorie-calculator";
import { CalorieCalculatorContentBn } from "@/calculators/calorie/content.bn";
import { calorieCalculator } from "@/calculators/calorie/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(calorieCalculator, "bn");

export default function BanglaCalorieCalculatorPage() {
  return (
    <CalculatorPage calculator={calorieCalculator} locale="bn" content={<CalorieCalculatorContentBn />}>
      <CalorieCalculator />
    </CalculatorPage>
  );
}
