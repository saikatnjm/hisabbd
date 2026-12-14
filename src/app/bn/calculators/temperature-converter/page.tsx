import { TemperatureCalculator } from "@/calculators/temperature/temperature-calculator";
import { TemperatureCalculatorContentBn } from "@/calculators/temperature/content.bn";
import { temperatureConverter } from "@/calculators/temperature/meta";
import { calculatorMetadata } from "@/calculators/metadata";
import { CalculatorPage } from "@/components/calculator/calculator-page";

export const metadata = calculatorMetadata(temperatureConverter, "bn");

export default function BanglaTemperatureCalculatorPage() {
  return (
    <CalculatorPage calculator={temperatureConverter} locale="bn" content={<TemperatureCalculatorContentBn />}>
      <TemperatureCalculator />
    </CalculatorPage>
  );
}
