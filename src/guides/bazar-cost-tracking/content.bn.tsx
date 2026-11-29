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

/** একবারের বাজার: জিনিস, পরিমাণ, দাম আর হিসাব করা একক দাম। */
const TRIP: readonly [item: string, qty: string, price: string, unit: string][] = [
  ["মসুর ডাল", "500 গ্রাম", "110", "কেজি ৳220"],
  ["চাল", "5 kg", "400", "কেজি ৳80"],
  ["ডিম", "12টি", "150", "প্রতিটি ৳12.50"],
  ["সরিষার তেল", "1 লিটার", "240", "লিটার ৳240"],
  ["আলু", "2 kg", "60", "কেজি ৳30"],
];

/** Bangla guide: keeping a monthly bazar account (Server Component, no JS). */
export function BazarCostTrackingGuideContentBn() {
  const unitPrice = localePath("bn", calculatorPath("unit-price-calculator"));
  const mess = localePath("bn", calculatorPath("mess-meal-calculator"));

  return (
    <>
      <ContentSection id="what-to-write" title="প্রতিটি কেনাকাটায় কী লিখবেন">
        <p>
          বাজারের হিসাবে প্রতিটি জিনিসের জন্য চারটি কথা লিখলেই চলে: <strong>কী</strong> কিনলেন,{" "}
          <strong>কতটুকু</strong> (কেজি, লিটার বা পিস), <strong>কত টাকা</strong> দিলেন আর <strong>কবে</strong>। পরিমাণটা
          অবশ্যই লিখুন: পরে এটা দিয়েই বোঝা যায় কেজি প্রতি দাম কত আর জিনিসটা কতদিন চলে। একবারের বাজার এমন দেখাতে পারে:
        </p>
        <div className="overflow-x-auto">
          <table className={table}>
            <thead>
              <tr>
                <th scope="col" className={head}>জিনিস</th>
                <th scope="col" className={headNum}>পরিমাণ</th>
                <th scope="col" className={headNum}>দাম (৳)</th>
                <th scope="col" className={headNum}>একক দাম</th>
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
        <p>এই বাজারে মোট ৳960। সেদিনই লিখে ফেলুন: সপ্তাহ শেষে কারো মনে থাকে না ৳110 কিসের ছিল।</p>
      </ContentSection>

      <ContentSection id="price-per-kg" title="কেজি, লিটার আর পিস প্রতি দাম">
        <p>
          <strong>একক দাম = যত টাকা দিলেন ÷ পরিমাণ।</strong> আগে গ্রামকে কেজিতে নিন (500 গ্রাম = 0.5 kg), আর এক হালি = 4টি,
          এক ডজন = 12টি ধরুন।
        </p>
        <ul>
          <li>মসুর ডাল 500 গ্রাম ৳110: 110 ÷ 0.5 = <strong>কেজি ৳220</strong>।</li>
          <li>ডিম 12টি ৳150: 150 ÷ 12 = <strong>প্রতিটি ৳12.50</strong>, মানে হালি ৳50।</li>
          <li>মাছ “কেজি ৳320”, দিলেন ৳440: 440 ÷ 320 = <strong>1.375 kg</strong>।</li>
        </ul>
        <p>
          সপ্তাহে সপ্তাহে আর ছোট-বড় প্যাকের মধ্যে তুলনা করতে এই একক দামটাই কাজে লাগে। বড় বস্তা আসলেই সস্তা কিনা দেখতে দুটোই{" "}
          <Link href={unitPrice} className={link}>
            ইউনিট প্রাইস ক্যালকুলেটর
          </Link>
          -এ দিন।
        </p>
      </ContentSection>

      <ContentSection id="how-long-it-lasts" title="চাল, ডাল, তেল কতদিন চলে">
        <p>নিত্যপণ্য বারবার কেনা হয়, তাই দুবার কেনার মাঝের দিনগুলো থেকেই বোঝা যায় পরিবারে কত তাড়াতাড়ি লাগে:</p>
        <p>
          <strong>দিনে লাগে = যতটুকু কিনলেন ÷ আবার কেনা পর্যন্ত দিন</strong>
        </p>
        <ol>
          <li>মাসের 1 তারিখে 5 kg চাল কিনলেন, পরের বস্তা কিনলেন 17 তারিখে: চলল 16 দিন।</li>
          <li>
            5,000 গ্রাম ÷ 16 = দিনে প্রায় <strong>312 গ্রাম</strong>।
          </li>
          <li>
            30 দিনের মাসে: 312 × 30 ≈ <strong>9.4 kg</strong>, কেজি ৳80 হলে প্রায় ৳750।
          </li>
        </ol>
        <p>দিনে কতটুকু লাগে জানলে কবে শেষ হবে সেটাও জানা যায়, তাই শেষ হওয়ার আগেই কিনে রাখা যায়, তাড়াহুড়োয় বেশি দামে কিনতে হয় না।</p>
      </ContentSection>

      <ContentSection id="where-the-money-goes" title="মাসের টাকা কোথায় যায়">
        <p>
          মাস শেষে এন্ট্রিগুলো খাত ধরে যোগ করুন। একটা সহজ গাছের মতো সাজালে ভালো হয়: খাদ্য › বাজার › ডাল › মসুর ডাল, তার পাশে বিল,
          যাতায়াত, স্বাস্থ্য আর ঘর-সংসার। প্রতিটি স্তরের যোগফল আলাদা প্রশ্নের উত্তর দেয়: “খাবারে কত গেল?”, “তার মধ্যে সাপ্তাহিক
          বাজারে কত?”, “ডালে কত টাকা গেল, কত কেজি?”
        </p>
        <ul>
          <li>মাস চলাকালীন তুলনা করুন গত মাসের একই তারিখ পর্যন্ত, পুরো মাসের সাথে নয়।</li>
          <li>ট্রান্সফার আর সঞ্চয় (ডিপিএস, বাড়িতে টাকা পাঠানো) আলাদা রাখুন: এগুলো খরচ নয়।</li>
          <li>বড় খাতগুলোর জন্য মাসিক সীমা ঠিক করুন, আর সপ্তাহে একবার দেখে নিন।</li>
        </ul>
        <p>
          মেসে বা রুমমেটদের সাথে খরচ ভাগ করেন?{" "}
          <Link href={mess} className={link}>
            মেস মিল ক্যালকুলেটর
          </Link>{" "}
          মাসের বাজারের মোট থেকে মিল রেট আর প্রত্যেকের ভাগ বের করে দেয়।
        </p>
      </ContentSection>

      <ContentSection id="bazar-hisab-app" title="মুখে বলে হিসাব: বাজার হিসাব অ্যাপ">
        <p>
          প্রতিটি জিনিস হাতে লেখাটাই সবচেয়ে কঠিন, এখানেই মানুষ হাল ছেড়ে দেয়। হিসাবBD-এর আলাদা অ্যাপ{" "}
          <a href={bazarAppHref("bn")} className={link}>
            বাজার হিসাব
          </a>
          -এ শুধু বলুন: “মসুর ডাল পাঁচশো গ্রাম একশো দশ টাকা, ডিম বারোটা দেড়শো টাকা”। অ্যাপ বাক্যটা ভেঙে জিনিস, পরিমাণ আর দাম আলাদা
          করে, প্রতিটিকে ঠিক খাতে বসায়, আর ওপরের মাসিক হিসাব, কেজি প্রতি দাম আর “কতদিন চলে” সবই নিজে বের করে দেয়। বাংলা আর
          ইংরেজি দুই ভাষাতেই চলে।
        </p>
        <p>
          আপনার তালিকা থাকে আপনার ফোনের ব্রাউজারেই, ব্যাকআপ যায় শুধু আপনার নিজের Google Drive-এ। মুখে বলার সুবিধা Google
          Chrome-এর নিজস্ব স্পিচ সার্ভিস দিয়ে চলে, তাই ভয়েসের জন্য Chrome-এ খুলুন; টাইপ করে যেকোনো ব্রাউজারে চলে।
        </p>
      </ContentSection>
    </>
  );
}
