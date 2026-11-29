import React, { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Calculator,
  Camera,
  CheckCircle2,
  ChefHat,
  FileText,
  Gift,
  GraduationCap,
  Headphones,
  Package,
  Phone,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  UploadCloud,
  Wallet,
} from 'lucide-react';
import { GENERATED_IMAGES } from '../data/ghorerData';

const SPECIALTY_OPTIONS = [
  'Traditional Fish Curries (Rui, Ilish)',
  'Deshi 5-Item Bhorta Platter',
  'Chicken Korma & Morog Polao',
  'Old Dhaka Style Tehari / Biryani',
  'Diabetic & Low-Oil Healthy Thali',
  'Afternoon Snacks (Shingara, Pitha)',
];

export const BecomeChefPage: React.FC = () => {
  // Earnings Calculator State
  const [dailyBoxes, setDailyBoxes] = useState(18);
  const [cookingDays, setCookingDays] = useState<26 | 30>(26);

  const pricePerMeal = 125;
  const ingredientRatio = 0.36;
  const grossRevenue = dailyBoxes * pricePerMeal * cookingDays;
  const rawCost = Math.round(grossRevenue * ingredientRatio);
  const netProfit = grossRevenue - rawCost;

  // 4-Step Application Wizard State
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [bkash, setBkash] = useState('');
  const [nid, setNid] = useState('');
  const [hubZone, setHubZone] = useState('Bashundhara R/A (Blocks A to M)');
  const [kitchenAddress, setKitchenAddress] = useState('');
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([
    'Traditional Fish Curries (Rui, Ilish)',
    'Deshi 5-Item Bhorta Platter',
    'Old Dhaka Style Tehari / Biryani',
  ]);
  const [boxCap, setBoxCap] = useState('15 - 25 Boxes (Recommended popular cap)');
  const [serviceSlot, setServiceSlot] = useState('Lunch Only (Pickup at 12:15 PM)');
  const [uploadedFileNames, setUploadedFileNames] = useState<string[]>([]);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const toggleSpecialty = (label: string) => {
    setSelectedSpecialties((prev) =>
      prev.includes(label) ? prev.filter((s) => s !== label) : [...prev, label]
    );
  };

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const names = Array.from(files).map((f) => f.name);
    setUploadedFileNames((prev) => [...prev, ...names].slice(0, 4));
  };

  const handleSubmitWizard = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccessModal(true);
  };

  const handleResetWizard = () => {
    setShowSuccessModal(false);
    setStep(1);
    setFullName('');
    setPhone('');
    setBkash('');
    setNid('');
    setKitchenAddress('');
    setUploadedFileNames([]);
  };

  return (
    <div className="flex flex-col w-full">
      {/* ================= TOP HERO & IMPACT SHOWCASE ================= */}
      <section className="w-full bg-surface-container-low py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-wider text-secondary flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-secondary text-secondary" />
                <span>Maa Shakti Kitchen Initiative · ঢাকা</span>
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-on-surface leading-tight">
                Empowering Women Through Cooking — Become a{' '}
                <span className="text-primary italic">Ghorer Ranna</span> Home Chef
              </h1>
              <p className="text-base text-on-surface-variant max-w-2xl leading-relaxed">
                Turn your love for cooking into a respected, thriving home business. Cook from your
                own kitchen, set your own daily schedule, and earn{' '}
                <strong className="text-on-surface">৳25,000 to ৳50,000+</strong> per month with
                complete dignity and doorstep logistics support.
              </p>

              {/* 4-Column Quick Stats Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                <div className="bg-surface-container-lowest p-3.5 rounded-xl border border-outline-variant/40 shadow-sm">
                  <span className="text-xl font-bold text-primary tabular-nums block">320+</span>
                  <span className="text-xs text-on-surface-variant">Active Women Chefs</span>
                </div>
                <div className="bg-surface-container-lowest p-3.5 rounded-xl border border-outline-variant/40 shadow-sm">
                  <span className="text-xl font-bold text-tertiary tabular-nums block">
                    ৳42,000
                  </span>
                  <span className="text-xs text-on-surface-variant">Avg. Monthly Income</span>
                </div>
                <div className="bg-surface-container-lowest p-3.5 rounded-xl border border-outline-variant/40 shadow-sm">
                  <span className="text-xl font-bold text-secondary tabular-nums block">৳0</span>
                  <span className="text-xs text-on-surface-variant">Upfront Reg. Fee</span>
                </div>
                <div className="bg-surface-container-lowest p-3.5 rounded-xl border border-outline-variant/40 shadow-sm">
                  <span className="text-xl font-bold text-primary-container tabular-nums flex items-center gap-1">
                    <Gift className="w-4 h-4" /> 100%
                  </span>
                  <span className="text-xs text-on-surface-variant">Free Starter Kit</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#chef-application"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-on-primary text-sm font-bold shadow-sm hover:bg-primary-container transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>Apply in 3 Minutes (আবেদন করুন)</span>
                </a>
                <a
                  href="#earnings-calculator"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary text-sm font-bold transition-colors"
                >
                  <Calculator className="w-4 h-4" />
                  <span>Calculate Income</span>
                </a>
              </div>
            </div>

            {/* Right Photographic Spotlight */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl bg-surface-container-highest border border-outline-variant/40">
                <img
                  src={GENERATED_IMAGES.chefMother}
                  alt="Chef Sultana Begum smiling in her spotless Dhaka home kitchen"
                  referrerPolicy="no-referrer"
                  className="w-full h-[420px] object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/85 via-black/45 to-transparent text-white">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-tertiary-fixed mb-1">
                    <BadgeCheck className="w-4 h-4" />
                    <span>VERIFIED CHEF PARTNER</span>
                  </div>
                  <p className="font-display text-xl font-bold">Chef Sultana Begum</p>
                  <p className="text-xs text-white/85">
                    Uttara Sector 7 · Partner since 2023 · 3,400+ meals cooked
                  </p>
                </div>
              </div>

              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-4 sm:-left-4 bg-surface-container-lowest p-3.5 rounded-xl shadow-lg border border-outline-variant/40 flex items-center gap-3 max-w-xs">
                <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-tertiary shrink-0">
                  <Wallet className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-on-surface-variant">Last Weekly Payout</p>
                  <p className="text-sm font-bold text-tertiary tabular-nums">
                    ৳14,850 via bKash
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4-STEP PROCESS STRIP ================= */}
      <section className="w-full py-14 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-secondary">
              Zero Hassle · Pure Cooking
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface mt-1">
              How It Works for Home Chefs
            </h2>
            <p className="text-sm text-on-surface-variant mt-2">
              We handle customer orders, payments, packaging boxes, and bicycle pickup. You focus
              only on genuine home taste.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                num: '1',
                title: 'Simple Registration',
                body: 'Fill out your details with Dhaka residence address and National ID (NID) for maternal safety certification.',
                meta: 'Takes 3 minutes',
                icon: FileText,
                badgeCls: 'bg-primary-fixed text-primary',
              },
              {
                num: '2',
                title: 'Free Kitchen Tasting',
                body: 'Our food quality officer visits your home for a friendly 15-minute hygiene walk-through and signature dish tasting.',
                meta: 'Friendly Home Visit',
                icon: ShieldCheck,
                badgeCls: 'bg-secondary-fixed text-secondary',
              },
              {
                num: '3',
                title: 'Cook at Your Rhythm',
                body: 'Accept orders via simple SMS or Chef App. Set your exact daily cap (10 to 25 boxes) based on family comfort.',
                meta: 'No Forced Quota',
                icon: ChefHat,
                badgeCls: 'bg-tertiary-fixed text-tertiary',
              },
              {
                num: '4',
                title: 'Doorstep Pickup & Pay',
                body: 'Riders arrive promptly at 12:15 PM & 7:15 PM. Every Thursday, earnings are credited straight to bKash or Nagad.',
                meta: 'Weekly Direct Transfer',
                icon: Truck,
                badgeCls: 'bg-primary-fixed text-primary',
              },
            ].map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.num}
                  className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`w-10 h-10 rounded-full font-display font-bold text-lg flex items-center justify-center ${item.badgeCls}`}
                      >
                        {item.num}
                      </span>
                      <IconComp className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-base font-bold text-on-surface">{item.title}</h3>
                    <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                  <p className="text-xs font-bold text-primary pt-2 border-t border-outline-variant/30">
                    {item.meta}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= INTERACTIVE EARNINGS CALCULATOR ================= */}
      <section id="earnings-calculator" className="w-full py-14 bg-surface-container-high">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-surface-container-lowest rounded-3xl border border-outline-variant/40 shadow-md p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-wider text-secondary flex items-center gap-1.5">
                <Calculator className="w-4 h-4" />
                <span>Transparency Estimator</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface">
                Estimate Your Monthly Profit
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                See what you could comfortably earn by cooking wholesome homestyle meals for
                university students and neighborhood families in Dhaka.
              </p>

              {/* Slider */}
              <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-on-surface">
                    Daily Meal Capacity:
                  </span>
                  <span className="text-lg font-bold text-primary tabular-nums">
                    {dailyBoxes} Boxes / Day
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={50}
                  step={1}
                  value={dailyBoxes}
                  onChange={(e) => setDailyBoxes(Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer h-2 bg-surface-container-highest rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-on-surface-variant">
                  <span>5 Boxes (Part-time)</span>
                  <span>25 Boxes (Regular)</span>
                  <span>50 Boxes (Full Mess)</span>
                </div>
              </div>

              {/* Cooking Schedule Toggle */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold text-on-surface-variant">
                  Cooking schedule:
                </span>
                <div className="inline-flex bg-surface-container p-1 rounded-xl text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setCookingDays(26)}
                    className={`px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      cookingDays === 26
                        ? 'bg-primary text-on-primary font-bold'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    26 Days (Mon–Sat)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCookingDays(30)}
                    className={`px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      cookingDays === 30
                        ? 'bg-primary text-on-primary font-bold'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    30 Days (Full Month)
                  </button>
                </div>
              </div>
            </div>

            {/* Output Box */}
            <div className="lg:col-span-6 bg-surface-container-low p-6 rounded-2xl border border-outline-variant/40 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  Projected Net Monthly Profit
                </p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-4xl font-extrabold text-primary tabular-nums">
                    ৳ {netProfit.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-on-surface-variant">/ month into your pocket</span>
                </div>
                <p className="text-xs font-semibold text-tertiary flex items-center gap-1.5 mt-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  Calculated after ingredient costs &amp; standard raw bazaar budgeting.
                </p>
              </div>

              <div className="bg-surface-container-lowest p-4 rounded-xl space-y-2 text-xs">
                <div className="flex justify-between text-on-surface-variant">
                  <span>Gross Monthly Revenue (Avg ৳125/meal):</span>
                  <span className="font-bold text-on-surface tabular-nums">
                    ৳ {grossRevenue.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Raw Ingredients &amp; Spices Budget:</span>
                  <span className="font-semibold text-error tabular-nums">
                    - ৳ {rawCost.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Packaging &amp; Delivery Logistics:</span>
                  <span className="font-bold text-tertiary">৳ 0 (Covered by Ghorer Ranna)</span>
                </div>
              </div>

              <div className="bg-secondary-fixed/55 p-3.5 rounded-xl text-xs text-on-secondary-fixed">
                Chef partners enjoy up to <strong>18% wholesale discounts</strong> on mustard oil,
                premium Miniket rice, and lentils through our collective bazaar card.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4-STEP KITCHEN PARTNER APPLICATION WIZARD ================= */}
      <section id="chef-application" className="w-full py-14 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Women Chef Induction · ২০২৬
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface">
              Kitchen Partner Application
            </h2>
            <p className="text-sm text-on-surface-variant max-w-lg mx-auto">
              Join Dhaka&apos;s safest and most respectful home culinary community. Complete these 4
              brief steps to book your tasting session.
            </p>
          </div>

          <div className="bg-surface-container-lowest p-6 sm:p-10 rounded-3xl border border-outline-variant/40 shadow-md space-y-8">
            {/* Step Indicators */}
            <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2 no-scrollbar">
              {[
                { num: 1 as const, label: 'Chef & Identity' },
                { num: 2 as const, label: 'Signature Menu' },
                { num: 3 as const, label: 'Clean Kitchen Checklist' },
                { num: 4 as const, label: 'Dish Photos' },
              ].map((s, idx) => {
                const isCurrent = step === s.num;
                const isCompleted = step > s.num;
                return (
                  <React.Fragment key={s.num}>
                    <button
                      type="button"
                      onClick={() => setStep(s.num)}
                      className="flex items-center gap-2 shrink-0 cursor-pointer"
                    >
                      <span
                        className={`w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center ${
                          isCurrent
                            ? 'bg-primary text-on-primary'
                            : isCompleted
                            ? 'bg-tertiary-fixed text-tertiary'
                            : 'bg-surface-container-high text-on-surface-variant'
                        }`}
                      >
                        {s.num}
                      </span>
                      <span
                        className={`text-xs font-bold whitespace-nowrap ${
                          isCurrent ? 'text-on-surface' : 'text-on-surface-variant'
                        }`}
                      >
                        {s.label}
                      </span>
                    </button>
                    {idx < 3 && <div className="h-0.5 flex-1 bg-surface-container-high min-w-4" />}
                  </React.Fragment>
                );
              })}
            </div>

            <form onSubmit={handleSubmitWizard}>
              {/* Step 1 */}
              {step === 1 && (
                <div className="space-y-5">
                  <h3 className="text-base font-bold text-primary">
                    Personal &amp; Delivery Address Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-on-surface block mb-1">
                        Full Name (নাম) *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Nasreen Sultana"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-on-surface block mb-1">
                        Primary Phone Number (+880) *
                      </label>
                      <div className="flex">
                        <span className="inline-flex items-center px-3 rounded-l-xl bg-surface-container text-xs font-bold text-on-surface-variant border border-r-0 border-outline-variant/40">
                          +880
                        </span>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="1712-345678"
                          className="w-full px-3.5 py-2.5 rounded-r-xl bg-surface-container-low border border-outline-variant/40 text-sm focus:outline-none focus:border-primary"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-on-surface block mb-1">
                        bKash / Nagad Wallet for Payouts *
                      </label>
                      <input
                        type="tel"
                        required
                        value={bkash}
                        onChange={(e) => setBkash(e.target.value)}
                        placeholder="e.g. 01819-000000"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-on-surface block mb-1">
                        National ID (NID) Number *
                      </label>
                      <input
                        type="text"
                        required
                        value={nid}
                        onChange={(e) => setNid(e.target.value)}
                        placeholder="10 or 17 digit NID number"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-on-surface block mb-1">
                        Dhaka Hub Zone *
                      </label>
                      <select
                        value={hubZone}
                        onChange={(e) => setHubZone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm focus:outline-none focus:border-primary"
                      >
                        <option>Bashundhara R/A (Blocks A to M)</option>
                        <option>Mirpur (DOHS, Sec 1, 2, 10, 11)</option>
                        <option>Dhanmondi (Road 2 to 32)</option>
                        <option>Uttara (Sectors 1 to 14)</option>
                        <option>Mohammadpur &amp; Japan Garden City</option>
                        <option>Banani, Mohakhali &amp; Gulshan</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-on-surface block mb-1">
                        Detailed Kitchen Address *
                      </label>
                      <input
                        type="text"
                        required
                        value={kitchenAddress}
                        onChange={(e) => setKitchenAddress(e.target.value)}
                        placeholder="House #, Road #, Floor/Flat"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-6 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-bold flex items-center gap-1.5 hover:bg-primary-container cursor-pointer"
                    >
                      <span>Continue to Specialties</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <div className="space-y-5">
                  <h3 className="text-base font-bold text-primary">
                    Your Signature Dishes &amp; Daily Prep Capacity
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {SPECIALTY_OPTIONS.map((spec) => (
                      <label
                        key={spec}
                        className="flex items-center gap-2.5 p-3 rounded-xl bg-surface-container-low hover:bg-surface-container cursor-pointer text-xs font-medium"
                      >
                        <input
                          type="checkbox"
                          checked={selectedSpecialties.includes(spec)}
                          onChange={() => toggleSpecialty(spec)}
                          className="accent-primary w-4 h-4"
                        />
                        <span>{spec}</span>
                      </label>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-on-surface block mb-1">
                        Maximum daily meal boxes *
                      </label>
                      <select
                        value={boxCap}
                        onChange={(e) => setBoxCap(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
                      >
                        <option>10 - 15 Boxes (Ideal for beginners)</option>
                        <option>15 - 25 Boxes (Recommended popular cap)</option>
                        <option>25 - 40 Boxes (High capacity home chef)</option>
                        <option>50+ Boxes (With kitchen helper)</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-on-surface block mb-1">
                        Preferred Meal Service Slots *
                      </label>
                      <select
                        value={serviceSlot}
                        onChange={(e) => setServiceSlot(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
                      >
                        <option>Lunch Only (Pickup at 12:15 PM)</option>
                        <option>Dinner Only (Pickup at 7:15 PM)</option>
                        <option>Both Lunch &amp; Dinner Slots</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-5 py-2.5 rounded-xl bg-surface-container text-on-surface text-sm font-semibold hover:bg-surface-container-high cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="px-6 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-bold flex items-center gap-1.5 hover:bg-primary-container cursor-pointer"
                    >
                      <span>Continue to Hygiene Checklist</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3 */}
              {step === 3 && (
                <div className="space-y-5">
                  <h3 className="text-base font-bold text-primary">
                    Maa-Certified Kitchen Hygiene Standards
                  </h3>
                  <div className="space-y-2.5">
                    {[
                      {
                        title: 'Reliable Water & Filter Filtration',
                        desc: 'My kitchen uses boiled or RO-filtered water for washing salad veggies and preparing gravies.',
                      },
                      {
                        title: 'Separate Cookware & Strict Cleanliness',
                        desc: 'Dedicated clean pots, chopping boards, and food-grade stainless steel or glass containers.',
                      },
                      {
                        title: 'Unannounced Friendly Quality Audits',
                        desc: 'I agree to periodic supportive hygiene inspections by Ghorer Ranna’s female quality officers.',
                      },
                      {
                        title: 'Pure Halal Meat & Unadulterated Spices',
                        desc: 'Commitment to never reuse burnt frying oil and use only certified halal meat and fresh produce.',
                      },
                    ].map((rule) => (
                      <label
                        key={rule.title}
                        className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-container-low cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          defaultChecked
                          required
                          className="accent-primary w-4 h-4 mt-0.5"
                        />
                        <div>
                          <p className="text-sm font-semibold text-on-surface">{rule.title}</p>
                          <p className="text-xs text-on-surface-variant mt-0.5">{rule.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-5 py-2.5 rounded-xl bg-surface-container text-on-surface text-sm font-semibold hover:bg-surface-container-high cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="px-6 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-bold flex items-center gap-1.5 hover:bg-primary-container cursor-pointer"
                    >
                      <span>Upload Sample Photos</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4 */}
              {step === 4 && (
                <div className="space-y-5">
                  <h3 className="text-base font-bold text-primary flex items-center gap-2">
                    <Camera className="w-4 h-4" />
                    <span>Showcase Your Cooking (Optional)</span>
                  </h3>
                  <p className="text-xs text-on-surface-variant">
                    Upload 1 to 3 pictures of meals you have cooked recently. Smartphone photos are
                    completely fine.
                  </p>

                  <label className="p-8 rounded-2xl bg-surface-container-low border border-dashed border-outline-variant text-center flex flex-col items-center justify-center cursor-pointer hover:bg-surface-container transition-colors">
                    <div className="w-14 h-14 rounded-full bg-primary-fixed flex items-center justify-center text-primary mb-3">
                      <UploadCloud className="w-7 h-7" />
                    </div>
                    <p className="text-sm font-bold text-on-surface">
                      Click to select dish photos from Phone / Computer
                    </p>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Supports JPG, PNG up to 10MB (e.g. fish curry, bhorta, rice thali)
                    </p>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handlePhotoSelect}
                      className="hidden"
                    />
                  </label>

                  {uploadedFileNames.length > 0 && (
                    <div className="flex flex-wrap gap-2 text-xs">
                      {uploadedFileNames.map((name) => (
                        <span
                          key={name}
                          className="px-3 py-1.5 rounded-lg bg-tertiary-fixed/40 text-tertiary font-semibold"
                        >
                          {name}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="bg-tertiary-fixed/30 p-4 rounded-xl flex items-center gap-3 text-xs text-on-tertiary-fixed-variant">
                    <ShieldCheck className="w-5 h-5 text-tertiary shrink-0" />
                    <p>
                      No hidden charges. Once submitted, our Dhaka coordinator (Shahana Apa) will
                      call you within 24 hours to schedule the complimentary tasting.
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="px-5 py-2.5 rounded-xl bg-surface-container text-on-surface text-sm font-semibold hover:bg-surface-container-high cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-xl bg-primary text-on-primary text-sm font-bold hover:bg-primary-container transition-colors cursor-pointer"
                    >
                      Submit Chef Application
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* ================= REAL STORIES OF DHAKA HOME CHEFS ================= */}
      <section className="w-full py-14 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-secondary">
              Pride · Dignity · Independence
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface mt-1">
              Real Stories of Dhaka&apos;s Home Chefs
            </h2>
            <p className="text-sm text-on-surface-variant mt-1">
              Mothers and homemakers transforming daily family culinary craft into self-reliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/40 p-6 shadow-sm flex flex-col sm:flex-row gap-5 items-center">
              <div className="w-full sm:w-40 h-44 shrink-0 rounded-xl overflow-hidden bg-surface-container">
                <img
                  src={GENERATED_IMAGES.chefMother}
                  alt="Khala Jahanara Begum"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center gap-1 text-secondary-container text-xs font-bold">
                  <Star className="w-4 h-4 fill-secondary-container" />
                  <span className="text-on-surface tabular-nums">
                    4.96 Rating (890+ reviews)
                  </span>
                </div>
                <p className="text-sm text-on-surface italic leading-relaxed">
                  &ldquo;I paid for my daughter&apos;s entire semester tuition at North South
                  University (NSU) through my daily Mustard Fish Thali sales. Ghorer Ranna riders
                  pick up everything right on time.&rdquo;
                </p>
                <div>
                  <p className="text-sm font-bold text-primary">Khala Jahanara Begum</p>
                  <p className="text-xs text-on-surface-variant">
                    Bashundhara R/A Block D · 18 Months on Platform
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/40 p-6 shadow-sm flex flex-col sm:flex-row gap-5 items-center">
              <div className="w-full sm:w-40 h-44 shrink-0 rounded-xl bg-secondary-fixed text-primary flex flex-col items-center justify-center p-4 text-center">
                <span className="font-display text-4xl font-bold">R</span>
                <span className="text-xs font-semibold mt-1">Mirpur-10 Kitchen</span>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center gap-1 text-secondary-container text-xs font-bold">
                  <Star className="w-4 h-4 fill-secondary-container" />
                  <span className="text-on-surface tabular-nums">
                    4.92 Rating (1,240+ reviews)
                  </span>
                </div>
                <p className="text-sm text-on-surface italic leading-relaxed">
                  &ldquo;Cooking for 15 mess students every day gives me ৳38,000 net income each
                  month without sacrificing my family time or stepping out into Dhaka
                  traffic.&rdquo;
                </p>
                <div>
                  <p className="text-sm font-bold text-primary">Ruma Akter</p>
                  <p className="text-xs text-on-surface-variant">
                    Mirpur-10 · Specialist in Bhorta &amp; Chicken Roast
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHAT GHORER RANNA PROVIDES FREE ================= */}
      <section className="w-full py-14 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Unmatched Backing
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface mt-1">
              What Ghorer Ranna Provides Free
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-3">
              <div className="w-11 h-11 rounded-xl bg-secondary-fixed text-secondary flex items-center justify-center">
                <Package className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-on-surface">
                Free Branded Packaging Supplies
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Receive monthly allocations of hygienic, spill-proof biodegradable lunch boxes, foil
                seals, and thermal curry cups at zero expense.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-3">
              <div className="w-11 h-11 rounded-xl bg-tertiary-fixed text-tertiary flex items-center justify-center">
                <ShoppingCart className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-on-surface">
                Bulk Wholesale Ingredient Pass
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Access certified cold-pressed mustard oil, high-grade aromatics, and lentils at
                discounted mandi wholesale rates delivered to your doorstep.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-3">
              <div className="w-11 h-11 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-on-surface">
                Hands-On Culinary Masterclasses
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Free digital and in-person workshops on safe meal preservation, dietary portioning
                for diabetic clients, and photo presentation.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-surface-container-highest flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <Headphones className="w-7 h-7 text-primary shrink-0" />
              <div>
                <p className="text-sm font-bold text-on-surface">
                  Have questions before applying? Talk to our Sister Support Team!
                </p>
                <p className="text-xs text-on-surface-variant">
                  Dedicated female coordinators ready to guide you in Bengali.
                </p>
              </div>
            </div>
            <a
              href="tel:09612446737"
              className="px-5 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-bold hover:bg-primary-container transition-colors inline-flex items-center gap-2 shrink-0"
            >
              <Phone className="w-4 h-4" />
              <span>09612-GHORER</span>
            </a>
          </div>
        </div>
      </section>

      {/* ================= SUCCESS CONFIRMATION MODAL ================= */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/60 backdrop-blur-xs px-4">
          <div className="bg-surface-container-lowest max-w-md w-full p-7 rounded-3xl shadow-2xl border border-outline-variant/40 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-tertiary-fixed text-tertiary flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-on-surface">
                আবেদন সফলভাবে গৃহীত হয়েছে!
              </h3>
              <p className="text-sm font-semibold text-primary mt-1">
                Application Submitted Successfully
              </p>
              <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
                Thank you for taking this step toward financial self-reliance. Our female team will
                contact you within 24 hours to schedule the complimentary 15-minute kitchen tasting
                session.
              </p>
            </div>
            <div className="bg-surface-container-low p-4 rounded-xl text-left text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Application ID:</span>
                <span className="font-bold text-on-surface tabular-nums">#GR-CHEF-2026-084</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Assigned Inspection Hub:</span>
                <span className="font-bold text-on-surface">{hubZone}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleResetWizard}
              className="w-full py-3 rounded-xl bg-primary text-on-primary text-sm font-bold hover:bg-primary-container cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
