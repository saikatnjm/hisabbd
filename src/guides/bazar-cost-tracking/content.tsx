import { LazyLink as Link } from "@/components/ui/lazy-link";
import { calculatorPath } from "@/calculators/paths";
import { ContentSection } from "@/components/ui/content-section";
import { bazarAppHref } from "@/config/bazar";
import { localePath } from "@/i18n/locales";

const link = "font-semibold text-brand-700 underline underline-offset-4";
const table = "w-full min-w-[18rem] text-left text-sm";
const cell = "border-b border-slate-200 py-2 pr-3";
const num = "border-b border-slate-200 py-2 pr-3 text-right tabular-nums";
const head = "border-b-2 border-slate-300 py-2 pr-3 font-semibold text-slate-900";
const headNum = "border-b-2 border-slate-300 py-2 pr-3 text-right font-semibold text-slate-900";

/** One example shopping trip: item, quantity, price paid, and the worked-out unit price. */
const TRIP: readonly [item: string, qty: string, price: string, unit: string][] = [
  ["Red lentils", "500 g", "110", "৳220 per kg"],
  ["Rice", "5 kg", "400", "৳80 per kg"],
  ["Eggs", "12 pieces", "150", "৳12.50 each"],
  ["Mustard oil", "1 litre", "240", "৳240 per litre"],
  ["Potatoes", "2 kg", "60", "৳30 per kg"],
];

/** English guide: keeping a monthly bazar account (Server Component, no JS). */
export function BazarCostTrackingGuideContent() {
  const unitPrice = localePath("en", calculatorPath("unit-price-calculator"));
  const mess = localePath("en", calculatorPath("mess-meal-calculator"));

  return (
    <>
      <ContentSection id="what-to-write" title="What to write down for each purchase">
        <p>
          A bazar account only needs four things for every item: <strong>what</strong> you bought,{" "}
          <strong>how much</strong> (kg, litre or pieces), <strong>how much you paid</strong> and the{" "}
          <strong>date</strong>. Write the quantity even when it feels obvious: it is what later tells you the price per
          kg and how long things last. One trip might look like this:
        </p>
        <div className="overflow-x-auto">
          <table className={table}>
            <thead>
              <tr>
                <th scope="col" className={head}>Item</th>
                <th scope="col" className={headNum}>Quantity</th>
                <th scope="col" className={headNum}>Paid (৳)</th>
                <th scope="col" className={headNum}>Unit price</th>
              </tr>
            </thead>
            <tbody>
              {TRIP.map(([item, qty, price, unit]) => (
                <tr key={item}>
                  <th scope="row" className={`${cell} font-normal`}>{item}</th>
                  <td className={num}>{qty}</td>
                  <td className={num}>{price}</td>
                  <td className={num}>{unit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          That trip cost ৳960. Write it the same day: by the end of the week nobody remembers what the ৳110 was for.
        </p>
      </ContentSection>

      <ContentSection id="price-per-kg" title="Price per kg, per litre and per piece">
        <p>
          <strong>Unit price = price paid ÷ quantity.</strong> Turn grams into kg first (500 g = 0.5 kg), and count a
          hali as 4 and a dozen as 12.
        </p>
        <ul>
          <li>Red lentils, 500 g for ৳110: 110 ÷ 0.5 = <strong>৳220 per kg</strong>.</li>
          <li>Eggs, 12 for ৳150: 150 ÷ 12 = <strong>৳12.50 each</strong>, which is ৳50 a hali.</li>
          <li>Fish at “৳320 a kg” for which you paid ৳440: 440 ÷ 320 = <strong>1.375 kg</strong>.</li>
        </ul>
        <p>
          The unit price is what you compare from week to week and between pack sizes. To check whether the big bag is
          really cheaper, put both options into the{" "}
          <Link href={unitPrice} className={link}>
            Unit Price Calculator
          </Link>
          .
        </p>
      </ContentSection>

      <ContentSection id="how-long-it-lasts" title="How long rice, lentils and oil last">
        <p>
          Staples are bought again and again, so the gap between two purchases tells you how fast the family uses them:
        </p>
        <p>
          <strong>Use per day = quantity bought ÷ days until you bought it again</strong>
        </p>
        <ol>
          <li>You buy 5 kg of rice on the 1st and the next bag on the 17th: it lasted 16 days.</li>
          <li>5,000 g ÷ 16 = about <strong>312 g a day</strong>.</li>
          <li>
            For a 30-day month: 312 × 30 ≈ <strong>9.4 kg</strong>, which is about ৳750 at ৳80 per kg.
          </li>
        </ol>
        <p>
          Once you know the daily use, you also know when the bag will run out, so you can buy before it does instead of
          paying corner-shop prices for one emergency kilo.
        </p>
      </ContentSection>

      <ContentSection id="where-the-money-goes" title="Where the month’s money goes">
        <p>
          At the end of the month, add the entries up by group. A simple tree works well: Food › Bazar › Lentils ›
          Red lentils, and next to it Bills, Transport, Health and Household. The totals at each level answer different
          questions: “how much was food?”, “how much of that was the weekly bazar?”, “how much did we spend on lentils
          and how many kg was that?”.
        </p>
        <ul>
          <li>Compare with the same date last month, not the full month, while the month is still running.</li>
          <li>Keep transfers and savings (DPS, sending money home) apart: they are not spending.</li>
          <li>Give the biggest groups a monthly limit, and look at them once a week.</li>
        </ul>
        <p>
          Sharing the cost with flatmates? The{" "}
          <Link href={mess} className={link}>
            Mess Meal Calculator
          </Link>{" "}
          turns the month’s bazar total into a meal rate and each person’s share.
        </p>
      </ContentSection>

      <ContentSection id="bazar-hisab-app" title="Doing it by voice: the Bazar Hisab app">
        <p>
          Writing every item by hand is the part people give up on. HisabBD’s separate app,{" "}
          <a href={bazarAppHref("en")} className={link}>
            Bazar Hisab
          </a>
          , lets you say it instead: “red lentils 500 gram 110 taka, eggs 12 pieces 150 taka”. It splits the sentence
          into items, works out the quantity and price, files each one under its category, and builds the monthly report,
          the price per kg and the “how long it lasts” figures above for you. It works in Bangla and English.
        </p>
        <p>
          Your list stays in your phone’s browser and is backed up only to your own Google Drive. Voice typing uses the
          speech service built into Google Chrome, so for voice open it in Chrome; typing works in any browser.
        </p>
      </ContentSection>
    </>
  );
}
