import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Lock,
  Pause,
  School,
  Briefcase,
  Infinity as InfinityIcon,
  CalendarDays,
  Utensils,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  DHAKA_NEIGHBORHOODS,
  GENERATED_IMAGES,
  SUBSCRIPTION_FAQS,
  SUBSCRIPTION_PLANS,
  SubscriptionPlan,
} from '../data/ghorerData';

interface SubscriptionsPageProps {
  selectedNeighborhood: string;
}

type MealSlotOption = 'lunch' | 'dinner' | 'both';
type FrequencyOption = 7 | 5 | 6;

interface RosterDay {
  day: number;
  status: 'delivered' | 'today' | 'scheduled' | 'paused';
}

const INITIAL_ROSTER: RosterDay[] = [
  { day: 1, status: 'delivered' },
  { day: 2, status: 'delivered' },
  { day: 3, status: 'delivered' },
  { day: 4, status: 'delivered' },
  { day: 5, status: 'delivered' },
  { day: 6, status: 'today' },
  { day: 7, status: 'scheduled' },
  { day: 8, status: 'paused' },
  { day: 9, status: 'paused' },
  { day: 10, status: 'scheduled' },
  { day: 11, status: 'scheduled' },
  { day: 12, status: 'scheduled' },
  { day: 13, status: 'scheduled' },
  { day: 14, status: 'scheduled' },
];

export const SubscriptionsPage: React.FC<SubscriptionsPageProps> = ({
  selectedNeighborhood,
}) => {
  const [billingMode, setBillingMode] = useState<'monthly' | 'weekly'>('monthly');

  // Custom Plan Builder State
  const [mealSlot, setMealSlot] = useState<MealSlotOption>('both');
  const [daysPerWeek, setDaysPerWeek] = useState<FrequencyOption>(7);
  const [gastroFriendly, setGastroFriendly] = useState(false);
  const [highProtein, setHighProtein] = useState(false);
  const [diabeticRedRice, setDiabeticRedRice] = useState(false);
  const [customHub, setCustomHub] = useState(selectedNeighborhood);
  const [messRoad, setMessRoad] = useState('Rd 4, House 18');
  const [messPhone, setMessPhone] = useState('01712-345678');

  // Confirmation modal state
  const [confirmedPlanSummary, setConfirmedPlanSummary] = useState<{
    title: string;
    total: number;
    mealsLabel: string;
  } | null>(null);

  // Interactive Roster Calendar state
  const [roster, setRoster] = useState<RosterDay[]>(INITIAL_ROSTER);
  const [specialNote, setSpecialNote] = useState('Extra Patla Dal included');
  const [editingNote, setEditingNote] = useState(false);
  const [noteDraft, setNoteDraft] = useState(specialNote);

  // Calculations for Custom Builder
  const mealsPerDay = mealSlot === 'both' ? 2 : 1;
  const totalMealsPerMonth = daysPerWeek * 4 * mealsPerDay;
  const baseMealPrice = mealSlot === 'both' ? 92 : 98;
  const proteinAddon = highProtein ? 20 : 0;
  const redRiceAddon = diabeticRedRice ? 10 : 0;
  const perMealCost = baseMealPrice + proteinAddon + redRiceAddon;
  const calculatedTotal = Math.round(totalMealsPerMonth * perMealCost * 0.96);

  const toggleRosterDay = (dayNumber: number) => {
    setRoster((prev) =>
      prev.map((d) => {
        if (d.day !== dayNumber) return d;
        if (d.status === 'delivered' || d.status === 'today') return d;
        return {
          ...d,
          status: d.status === 'scheduled' ? 'paused' : 'scheduled',
        };
      })
    );
  };

  const pausedCount = roster.filter((d) => d.status === 'paused').length;

  const renderPlanIcon = (icon: SubscriptionPlan['icon'], highlighted?: boolean) => {
    const cls = highlighted ? 'w-5 h-5 text-on-primary-container' : 'w-5 h-5 text-primary';
    if (icon === 'school') return <School className={cls} />;
    if (icon === 'work') return <Briefcase className={cls} />;
    if (icon === 'all_inclusive') return <InfinityIcon className={cls} />;
    return <CalendarDays className={cls} />;
  };

  return (
    <div className="flex flex-col w-full">
      {/* ================= VALUE PROP RIBBON ================= */}
      <section className="w-full bg-secondary-fixed text-on-secondary-fixed py-2.5 px-4 sm:px-6 lg:px-8 border-b border-outline-variant/30">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-semibold">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span>
              Save up to <strong>25%</strong> compared to daily single orders
            </span>
            <span className="hidden md:inline" aria-hidden="true">
              ·
            </span>
            <span className="hidden md:inline">Free thermal insulated stainless tiffin delivery</span>
            <span className="hidden lg:inline" aria-hidden="true">
              ·
            </span>
            <span className="hidden lg:inline">
              Pause anytime on exam weeks or trips home with 1 click
            </span>
          </div>
          <span className="text-primary font-bold shrink-0">
            NSU / IUB / AIUB Approved · Dhaka Mess Guarantee
          </span>
        </div>
      </section>

      {/* ================= EDITORIAL SECTION HEADER ================= */}
      <section className="w-full bg-surface py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
              <Utensils className="w-4 h-4" />
              <span>Ghorer Khabar Routine · মাসের খাবার সাবস্ক্রিপশন</span>
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-on-surface leading-tight">
              Affordable Daily, Weekly &amp;{' '}
              <span className="text-primary italic">Monthly Meal Subscriptions</span>
            </h1>
            <p className="text-base text-on-surface-variant leading-relaxed">
              Never worry about daily mess cooking, burnt rice, or unhealthy restaurant grease
              again. Pure mustard-oil, home-cooked Bengali meals delivered warm and punctually right
              to your desk or mess hostel room.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-4 shrink-0">
            <div className="flex items-center gap-3 bg-surface-container-low p-3.5 rounded-2xl border border-outline-variant/40">
              <div className="w-10 h-10 rounded-xl bg-tertiary-fixed flex items-center justify-center text-tertiary">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-base font-bold text-on-surface block tabular-nums">
                  4.9 / 5
                </span>
                <span className="text-xs text-on-surface-variant">3,400+ Active Mess Students</span>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-surface-container-low p-3.5 rounded-2xl border border-outline-variant/40">
              <div className="w-10 h-10 rounded-xl bg-secondary-fixed flex items-center justify-center text-secondary">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-base font-bold text-on-surface block tabular-nums">
                  99.4%
                </span>
                <span className="text-xs text-on-surface-variant">On-Time Lunch Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SUBSCRIPTION TIER CARDS ================= */}
      <section className="w-full bg-surface-container-low py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-secondary">
                Handcrafted Monthly Tiers
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface mt-1">
                Pick Your Fixed Meal Routine
              </h2>
            </div>

            <div className="inline-flex p-1 rounded-xl bg-surface-container-high text-xs font-semibold self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setBillingMode('monthly')}
                className={`px-4 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  billingMode === 'monthly'
                    ? 'bg-surface-container-lowest text-primary font-bold shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Monthly (Save 25%)
              </button>
              <button
                type="button"
                onClick={() => setBillingMode('weekly')}
                className={`px-4 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  billingMode === 'weekly'
                    ? 'bg-surface-container-lowest text-primary font-bold shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Weekly Trial
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
            {SUBSCRIPTION_PLANS.map((plan) => {
              const price = billingMode === 'monthly' ? plan.monthlyPrice : plan.weeklyPrice;
              const periodLabel = billingMode === 'monthly' ? '/ month' : '/ 7 days';
              const hi = Boolean(plan.highlighted);

              return (
                <div
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-2xl p-6 transition-shadow ${
                    hi
                      ? 'bg-primary-container text-on-primary shadow-xl'
                      : 'bg-surface-container-lowest text-on-surface border border-outline-variant/40 shadow-sm hover:shadow-md'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span
                        className={`font-bold ${
                          hi ? 'text-secondary-fixed' : 'text-secondary'
                        }`}
                      >
                        {plan.badge}
                      </span>
                      {renderPlanIcon(plan.icon, hi)}
                    </div>

                    <div>
                      <h3 className="text-xl font-bold">{plan.name}</h3>
                      <p
                        className={`text-xs mt-1 leading-relaxed ${
                          hi ? 'text-on-primary-container' : 'text-on-surface-variant'
                        }`}
                      >
                        {plan.subtitle}
                      </p>
                    </div>

                    <div className="flex items-baseline gap-1.5">
                      <span
                        className={`text-4xl font-bold tabular-nums ${
                          hi ? 'text-on-primary' : 'text-primary'
                        }`}
                      >
                        ৳{price.toLocaleString('en-IN')}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          hi ? 'text-on-primary-container' : 'text-on-surface-variant'
                        }`}
                      >
                        {periodLabel}
                      </span>
                    </div>

                    <p
                      className={`text-xs font-semibold px-3 py-1.5 rounded-lg ${
                        hi
                          ? 'bg-black/20 text-on-primary'
                          : 'bg-surface-container-low text-tertiary'
                      }`}
                    >
                      {plan.perMealText}
                    </p>

                    <div className="space-y-2 pt-1 text-xs">
                      {plan.features.map((feat) => (
                        <div key={feat} className="flex items-start gap-2">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              hi ? 'text-tertiary-fixed' : 'text-tertiary'
                            }`}
                          />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setConfirmedPlanSummary({
                        title: `${plan.name} (${billingMode === 'monthly' ? 'Monthly' : '7-Day Weekly'})`,
                        total: price,
                        mealsLabel: plan.perMealText,
                      })
                    }
                    className={`mt-6 w-full py-3 px-4 rounded-xl text-sm font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                      hi
                        ? 'bg-surface-container-lowest text-primary hover:bg-surface-container-high'
                        : 'bg-surface-container-high hover:bg-primary hover:text-on-primary text-primary'
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CUSTOM MESS MEAL PLAN BUILDER ================= */}
      <section className="w-full bg-surface py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              Step-by-Step Tailoring
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface mt-1">
              Build Your Custom Mess Meal Plan
            </h2>
            <p className="text-sm text-on-surface-variant mt-1">
              Customize your timing, dietary needs, and delivery block in Dhaka for an instant
              calculated quote.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 4-Step Builder */}
            <div className="lg:col-span-8 bg-surface-container-lowest p-6 sm:p-8 rounded-2xl border border-outline-variant/40 shadow-sm space-y-8">
              {/* Step 1: Meal Slot */}
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-primary text-on-primary text-xs font-bold flex items-center justify-center">
                    1
                  </span>
                  <h3 className="text-base font-bold text-on-surface">Select Meal Slot(s)</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(
                    [
                      {
                        id: 'lunch',
                        title: 'Lunch Only',
                        sub: 'Dispatched 12:00 PM – 1:00 PM',
                      },
                      {
                        id: 'dinner',
                        title: 'Dinner Only',
                        sub: 'Dispatched 8:00 PM – 9:00 PM',
                      },
                      {
                        id: 'both',
                        title: 'Both (Lunch + Dinner)',
                        sub: 'Dual container fresh drop',
                      },
                    ] as { id: MealSlotOption; title: string; sub: string }[]
                  ).map((opt) => {
                    const active = mealSlot === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setMealSlot(opt.id)}
                        className={`p-4 rounded-xl text-left transition-colors cursor-pointer border ${
                          active
                            ? 'bg-primary-container text-on-primary border-primary-container shadow-sm'
                            : 'bg-surface-container-low hover:bg-surface-container text-on-surface border-outline-variant/30'
                        }`}
                      >
                        <span className="text-sm font-bold block">{opt.title}</span>
                        <span
                          className={`text-xs block mt-1 ${
                            active ? 'text-on-primary-container' : 'text-on-surface-variant'
                          }`}
                        >
                          {opt.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Frequency */}
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-primary text-on-primary text-xs font-bold flex items-center justify-center">
                    2
                  </span>
                  <h3 className="text-base font-bold text-on-surface">Delivery Days Per Week</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(
                    [
                      {
                        days: 7,
                        label: 'All 7 Days (Everyday)',
                        sub: 'For hostellers cooking zero meals',
                      },
                      {
                        days: 5,
                        label: '5 Days (Sun - Thu)',
                        sub: 'Workday office & class focus',
                      },
                      {
                        days: 6,
                        label: 'Custom 6 Days',
                        sub: 'Take Fridays off for outings',
                      },
                    ] as { days: FrequencyOption; label: string; sub: string }[]
                  ).map((opt) => {
                    const active = daysPerWeek === opt.days;
                    return (
                      <button
                        key={opt.days}
                        type="button"
                        onClick={() => setDaysPerWeek(opt.days)}
                        className={`p-4 rounded-xl text-left transition-colors cursor-pointer border ${
                          active
                            ? 'bg-secondary-fixed/60 border-primary text-on-surface'
                            : 'bg-surface-container-low hover:bg-surface-container border-outline-variant/30 text-on-surface'
                        }`}
                      >
                        <span className="text-sm font-bold block">{opt.label}</span>
                        <span className="text-xs text-on-surface-variant block mt-1">
                          {opt.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Dietary Preferences */}
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-primary text-on-primary text-xs font-bold flex items-center justify-center">
                    3
                  </span>
                  <h3 className="text-base font-bold text-on-surface">
                    Dietary &amp; Cooking Style
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/30">
                    <input
                      type="checkbox"
                      checked
                      readOnly
                      className="accent-primary mt-0.5 w-4 h-4"
                    />
                    <div>
                      <span className="text-sm font-semibold text-on-surface block">
                        Standard Authentic Bengali
                      </span>
                      <span className="text-xs text-on-surface-variant">
                        Mustard oil, seasonal fish, chicken &amp; bhortas
                      </span>
                    </div>
                  </div>

                  <label className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-container-low hover:bg-surface-container cursor-pointer border border-outline-variant/30">
                    <input
                      type="checkbox"
                      checked={gastroFriendly}
                      onChange={(e) => setGastroFriendly(e.target.checked)}
                      className="accent-primary mt-0.5 w-4 h-4"
                    />
                    <div>
                      <span className="text-sm font-semibold text-on-surface block">
                        Gastro-Friendly / Low-Spice
                      </span>
                      <span className="text-xs text-on-surface-variant">
                        Light cumin, zero excess red chili, easy digestion
                      </span>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-container-low hover:bg-surface-container cursor-pointer border border-outline-variant/30">
                    <input
                      type="checkbox"
                      checked={highProtein}
                      onChange={(e) => setHighProtein(e.target.checked)}
                      className="accent-primary mt-0.5 w-4 h-4"
                    />
                    <div>
                      <span className="text-sm font-semibold text-on-surface block">
                        High Protein Mess Boost
                      </span>
                      <span className="text-xs text-on-surface-variant">
                        Extra boiled egg or chicken thigh (+৳20/meal)
                      </span>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-container-low hover:bg-surface-container cursor-pointer border border-outline-variant/30">
                    <input
                      type="checkbox"
                      checked={diabeticRedRice}
                      onChange={(e) => setDiabeticRedRice(e.target.checked)}
                      className="accent-primary mt-0.5 w-4 h-4"
                    />
                    <div>
                      <span className="text-sm font-semibold text-on-surface block">
                        Lal Chaal / Diabetic Friendly
                      </span>
                      <span className="text-xs text-on-surface-variant">
                        Hand-pounded red rice &amp; bitter gourd bhaji (+৳10/meal)
                      </span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Step 4: Delivery Hub */}
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-primary text-on-primary text-xs font-bold flex items-center justify-center">
                    4
                  </span>
                  <h3 className="text-base font-bold text-on-surface">Delivery Hub in Dhaka</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <select
                    value={customHub}
                    onChange={(e) => setCustomHub(e.target.value)}
                    className="w-full bg-surface-container-low text-on-surface p-3 rounded-xl border border-outline-variant/40 text-sm focus:outline-none focus:border-primary"
                  >
                    {DHAKA_NEIGHBORHOODS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={messRoad}
                    onChange={(e) => setMessRoad(e.target.value)}
                    placeholder="House / Mess Road No"
                    className="w-full bg-surface-container-low text-on-surface p-3 rounded-xl border border-outline-variant/40 text-sm focus:outline-none focus:border-primary"
                  />
                  <input
                    type="tel"
                    value={messPhone}
                    onChange={(e) => setMessPhone(e.target.value)}
                    placeholder="Mobile / WhatsApp"
                    className="w-full bg-surface-container-low text-on-surface p-3 rounded-xl border border-outline-variant/40 text-sm focus:outline-none focus:border-primary"
                  />
                </div>
              </div>
            </div>

            {/* Sticky Live Plan Calculation */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 bg-surface-container-high p-6 rounded-2xl border border-outline-variant/40 shadow-md space-y-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold uppercase tracking-wider text-primary">
                  Live Plan Calculation
                </span>
                <span className="font-bold text-tertiary">Promo MAA15 Active</span>
              </div>

              <div className="space-y-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-base font-bold text-on-surface">Calculated Total</span>
                  <span className="text-4xl font-bold text-primary tabular-nums">
                    ৳{calculatedTotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-on-surface-variant">
                  <span>Meals per Month:</span>
                  <span className="font-bold text-on-surface tabular-nums">
                    {totalMealsPerMonth} Total Meals
                  </span>
                </div>
                <div className="flex justify-between text-xs text-on-surface-variant">
                  <span>Effective Per-Meal Cost:</span>
                  <span className="font-bold text-tertiary tabular-nums">
                    ৳{Math.round(calculatedTotal / totalMealsPerMonth)} / meal
                  </span>
                </div>
                <div className="flex justify-between text-xs text-on-surface-variant">
                  <span>Thermal Tiffin Deposit:</span>
                  <span className="font-bold text-on-surface">FREE (Promo MAA15)</span>
                </div>
                <div className="flex justify-between text-xs text-on-surface-variant">
                  <span>Delivery Charges:</span>
                  <span className="font-bold text-tertiary">FREE To Mess Gate</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-surface-container-lowest flex items-start gap-2.5 text-xs text-on-surface-variant">
                <Lock className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                <p>
                  Zero upfront mess lock-in. Cancel anytime after the first 7 days with pro-rata
                  instant refund via bKash/Nagad.
                </p>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() =>
                    setConfirmedPlanSummary({
                      title: `Custom ${mealSlot === 'both' ? 'Lunch + Dinner' : mealSlot === 'lunch' ? 'Lunch Only' : 'Dinner Only'} (${daysPerWeek} days/wk)`,
                      total: calculatedTotal,
                      mealsLabel: `${totalMealsPerMonth} meals · ${customHub}`,
                    })
                  }
                  className="w-full py-3.5 px-4 rounded-xl bg-primary hover:bg-primary-container text-on-primary text-sm font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <CalendarDays className="w-4 h-4" />
                  <span>Confirm &amp; Start Subscription</span>
                </button>
                <p className="text-center text-[11px] text-on-surface-variant">
                  Instant confirmation SMS &amp; Chef assigned in 15 mins
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CUSTOMER SELF-SERVE SUBSCRIPTION PORTAL ================= */}
      <section className="w-full bg-surface-container py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                Customer Self-Serve Portal
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface mt-1">
                Manage Your Ongoing Mess Subscription
              </h2>
              <p className="text-sm text-on-surface-variant mt-1">
                Click any upcoming scheduled day below to pause or resume deliveries when traveling
                home or during exam breaks.
              </p>
            </div>
            <span className="text-xs font-bold text-tertiary bg-tertiary-fixed px-3.5 py-2 rounded-lg self-start md:self-auto">
              Subscription Status: ACTIVE · {pausedCount} Days Credited
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Delivery Calendar */}
            <div className="lg:col-span-7 bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/40 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-on-surface">
                    Delivery Roster · Interactive Schedule
                  </h3>
                  <p className="text-xs text-on-surface-variant">
                    Mess #4, Road 11, Block C, Bashundhara R/A
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs font-medium text-on-surface-variant">
                  <span className="text-tertiary font-semibold">Delivered</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-primary font-semibold">Scheduled</span>
                  <span aria-hidden="true">·</span>
                  <span>Paused</span>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2 text-center">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                  <span key={d} className="text-xs font-bold text-on-surface-variant pb-1">
                    {d}
                  </span>
                ))}

                {roster.map((cell) => {
                  const canToggle = cell.status === 'scheduled' || cell.status === 'paused';
                  return (
                    <button
                      key={cell.day}
                      type="button"
                      disabled={!canToggle}
                      onClick={() => toggleRosterDay(cell.day)}
                      title={
                        canToggle
                          ? 'Click to toggle Pause / Resume for this day'
                          : undefined
                      }
                      className={`p-2.5 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-1 tabular-nums transition-colors ${
                        cell.status === 'delivered'
                          ? 'bg-tertiary/15 text-tertiary cursor-default'
                          : cell.status === 'today'
                          ? 'bg-primary text-on-primary ring-2 ring-primary ring-offset-1 cursor-default'
                          : cell.status === 'scheduled'
                          ? 'bg-primary-container/15 text-primary hover:bg-primary-container/25 cursor-pointer'
                          : 'bg-surface-variant text-on-surface-variant opacity-75 hover:opacity-100 cursor-pointer'
                      }`}
                    >
                      <span>{cell.day}</span>
                      {cell.status === 'delivered' && <Check className="w-3.5 h-3.5" />}
                      {cell.status === 'today' && <span className="text-[10px]">Today</span>}
                      {cell.status === 'scheduled' && <Clock className="w-3.5 h-3.5" />}
                      {cell.status === 'paused' && <Pause className="w-3.5 h-3.5" />}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-on-surface-variant">
                Tip: Tap days 7–14 above to pause or resume meals. Paused days roll over
                automatically to next month.
              </p>
            </div>

            {/* Upcoming 3-Day Menu */}
            <div className="lg:col-span-5 bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/40 shadow-sm flex flex-col justify-between gap-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-on-surface">Upcoming 3-Day Tiffin Menu</h3>
                  <span className="text-xs font-bold text-secondary">Cooked by Shireen Akhtar</span>
                </div>

                <div className="space-y-2.5">
                  {[
                    {
                      tag: 'TODAY',
                      day: 'THU',
                      title: 'Chingri Malai Curry & Pulao Special',
                      desc: 'With steamed lentils, begun bhaja & fresh green chili',
                    },
                    {
                      tag: 'TOMORROW',
                      day: 'FRI',
                      title: 'Shorshe Bata Rui & Deshi Aloor Jhol',
                      desc: 'Miniket rice, tok dal & badhakopi bhaji',
                    },
                    {
                      tag: 'SATURDAY',
                      day: 'SAT',
                      title: 'Mutton Bhuna Khichuri & Dim Bhaji',
                      desc: 'Slow-cooked mustard oil khichuri, labra & aamer achaar',
                    },
                  ].map((item) => (
                    <div
                      key={item.day}
                      className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-low"
                    >
                      <div className="w-12 h-12 rounded-lg bg-surface-container-high flex flex-col items-center justify-center shrink-0">
                        <span className="text-[9px] font-bold text-primary">{item.tag}</span>
                        <span className="text-sm font-bold text-on-surface">{item.day}</span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-on-surface truncate">{item.title}</p>
                        <p className="text-xs text-on-surface-variant truncate">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-tertiary-fixed/35 text-xs text-on-tertiary-fixed">
                {editingNote ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={noteDraft}
                      onChange={(e) => setNoteDraft(e.target.value)}
                      className="flex-1 px-2.5 py-1.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant/40 text-xs focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setSpecialNote(noteDraft);
                        setEditingNote(false);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-tertiary text-on-tertiary font-bold cursor-pointer"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold truncate">
                      Special Request: {specialNote}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setNoteDraft(specialNote);
                        setEditingNote(true);
                      }}
                      className="font-bold underline hover:no-underline shrink-0 cursor-pointer"
                    >
                      Edit Notes
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STEEL TIFFIN STORY ================= */}
      <section className="w-full bg-surface py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-secondary">
              Uncompromising Domestic Standard
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface leading-tight">
              Mother-Crafted Nutrition In 100% Food-Grade Steel
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              Say goodbye to single-use hot plastic wrappers releasing microplastics into your warm
              curry. Ghorer Ranna meal subscriptions are packaged in sterilized 3-layer thermal
              stainless steel tiffins that keep your bhat, dal, and torkari piping hot for up to 4
              hours.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-on-surface font-medium">
              {[
                'Pure Teer/Radhuni Mustard Oil',
                'Fresh Halal Poultry & Fish',
                'Zero Tasting Salt (No MSG)',
                'Clean Mineral Water Cooking',
              ].map((pt) => (
                <div key={pt} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-tertiary shrink-0" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-surface-container-high rounded-2xl p-5 border border-outline-variant/40 shadow-md space-y-3">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-on-surface">Sanitized Tiffin Exchange Cycle</span>
                <span className="text-tertiary">Eco Zero-Waste</span>
              </div>
              <div className="rounded-xl overflow-hidden h-56 relative">
                <img
                  src={GENERATED_IMAGES.chefMother}
                  alt="Verified home chef in Dhaka preparing fresh homemade tiffin meals"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/75 to-transparent text-white text-xs font-semibold">
                  Kitchen #104 · Shireen&apos;s Kitchen, Bashundhara R/A
                </div>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Each day during lunch or dinner dispatch, our neighborhood rider delivers today&apos;s
                fresh hot tiffin and picks up yesterday&apos;s empty container.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SUBSCRIPTION FAQs ================= */}
      <section className="w-full bg-surface-container-low py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              Frequently Asked Questions
            </p>
            <h2 className="font-display text-3xl font-bold text-on-surface">
              Got Questions About Your Monthly Pass?
            </h2>
            <p className="text-sm text-on-surface-variant">
              Everything you need to know about our mess meals, pause rules, and delivery schedules.
            </p>
          </div>

          <div className="space-y-3">
            {SUBSCRIPTION_FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/40 shadow-sm cursor-pointer"
              >
                <summary className="flex items-center justify-between gap-4 text-sm sm:text-base font-bold text-on-surface list-none">
                  <span>{faq.q}</span>
                  <ChevronDown className="w-5 h-5 text-primary shrink-0 group-open:rotate-180 transition-transform" />
                </summary>
                <p className="text-sm text-on-surface-variant pt-3 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SUBSCRIPTION CONFIRMATION MODAL ================= */}
      {confirmedPlanSummary && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-on-surface/55 backdrop-blur-xs">
          <div className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-6 shadow-2xl border border-outline-variant/40 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-tertiary">
                Subscription Reserved
              </span>
              <button
                type="button"
                onClick={() => setConfirmedPlanSummary(null)}
                aria-label="Close confirmation modal"
                className="p-1 rounded-lg hover:bg-surface-container cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="w-12 h-12 rounded-full bg-tertiary-fixed text-tertiary flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-on-surface">
                {confirmedPlanSummary.title}
              </h3>
              <p className="text-sm text-on-surface-variant mt-1">
                Our Dhaka Mess Coordinator will reach out within 15 minutes to confirm your kitchen
                match and tiffin delivery slot.
              </p>
            </div>
            <div className="bg-surface-container-low p-4 rounded-xl text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Selected Routine</span>
                <span className="font-bold text-on-surface">{confirmedPlanSummary.mealsLabel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Total Payable</span>
                <span className="font-bold text-primary tabular-nums">
                  ৳{confirmedPlanSummary.total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setConfirmedPlanSummary(null)}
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
