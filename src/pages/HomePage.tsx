import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChefHat,
  Clock,
  Droplets,
  Flame,
  Heart,
  MapPin,
  Search,
  ShieldCheck,
  Star,
  Timer,
  Truck,
  Ban,
  Package,
  Sparkles,
  Check,
  GraduationCap,
} from 'lucide-react';
import {
  DISHES,
  Dish,
  GENERATED_IMAGES,
  HOME_CHEFS,
  HYGIENE_POINTS,
  PageRoute,
  STUDENT_COMBOS,
  TESTIMONIALS,
} from '../data/ghorerData';
import { DishCard } from '../components/DishCard';

interface HomePageProps {
  selectedNeighborhood: string;
  onOpenLocation: () => void;
  onNavigate: (route: PageRoute) => void;
  onSearchExplore: (query: string) => void;
  onFilterByChef: (chefId: string) => void;
  onAddToCart: (dish: Dish, qty?: number) => void;
  favorites: string[];
  onToggleFavorite: (dishId: string) => void;
}

type HomeMenuTab =
  | 'all'
  | 'student'
  | 'fish-meat'
  | 'bhorta-dal'
  | 'low-oil';

export const HomePage: React.FC<HomePageProps> = ({
  selectedNeighborhood,
  onOpenLocation,
  onNavigate,
  onSearchExplore,
  onFilterByChef,
  onAddToCart,
  favorites,
  onToggleFavorite,
}) => {
  const [heroQuery, setHeroQuery] = useState('');
  const [activeTab, setActiveTab] = useState<HomeMenuTab>('all');
  const [countdownSeconds, setCountdownSeconds] = useState(42 * 60 + 18);

  // Quick Chef Registration state
  const [chefName, setChefName] = useState('');
  const [chefPhone, setChefPhone] = useState('');
  const [chefZone, setChefZone] = useState('Bashundhara R/A (Block A to M)');
  const [quickSubmitted, setQuickSubmitted] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdownSeconds((prev) => (prev > 60 ? prev - 1 : 45 * 60));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const mins = Math.floor(countdownSeconds / 60);
  const secs = countdownSeconds % 60;

  const filteredHomeDishes = DISHES.filter((dish) => {
    if (activeTab === 'all') return dish.featuredOnHome;
    if (activeTab === 'student') return dish.price <= 120;
    if (activeTab === 'fish-meat')
      return dish.category === 'Bengali Fish' || dish.category === 'Chicken & Beef' || dish.category === 'Weekend Feast';
    if (activeTab === 'bhorta-dal')
      return dish.category === 'Bhorta & Shak' || dish.category === 'Vegetarian & Dal';
    if (activeTab === 'low-oil') return dish.standards.diabeticFriendly;
    return true;
  }).slice(0, 4);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchExplore(heroQuery);
  };

  const handleComboOrder = (dishId: string) => {
    const found = DISHES.find((d) => d.id === dishId) || DISHES[3];
    onAddToCart(found, 1);
  };

  const handleQuickChefSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chefName.trim() || !chefPhone.trim()) return;
    setQuickSubmitted(true);
  };

  const renderHygieneIcon = (icon: string) => {
    switch (icon) {
      case 'droplets':
        return <Droplets className="w-5 h-5 text-tertiary shrink-0" />;
      case 'flame':
        return <Flame className="w-5 h-5 text-tertiary shrink-0" />;
      case 'ban':
        return <Ban className="w-5 h-5 text-tertiary shrink-0" />;
      case 'package':
        return <Package className="w-5 h-5 text-tertiary shrink-0" />;
      case 'sparkles':
        return <Sparkles className="w-5 h-5 text-tertiary shrink-0" />;
      default:
        return <Check className="w-5 h-5 text-tertiary shrink-0" />;
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full bg-surface-container-low overflow-hidden py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-secondary">
                <Heart className="w-3.5 h-3.5 text-primary fill-primary" />
                <span>100% Home Cooked · বিশুদ্ধ খাঁটি সরিষার তেল</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] text-primary leading-[1.12] font-bold">
                Missing Maa&apos;s Ranna?{' '}
                <span className="text-on-surface italic font-semibold block sm:inline">
                  We&apos;ve Got You Covered!
                </span>
              </h1>

              <p className="text-base sm:text-lg text-on-surface-variant max-w-xl leading-relaxed">
                Fresh, affordable, homemade Bengali meals prepared with love by trusted local home
                cooks in Bashundhara R/A &amp; across Dhaka. Wholesome daily tiffins without
                commercial restaurant oil or artificial food colors.
              </p>

              {/* Interactive Search & Neighborhood Bar */}
              <form
                onSubmit={handleHeroSearch}
                className="mt-1 p-2 rounded-2xl bg-surface-container-lowest shadow-md border border-outline-variant/40 flex flex-col sm:flex-row items-stretch gap-2"
              >
                <button
                  type="button"
                  onClick={onOpenLocation}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-surface-container-high hover:bg-surface-container text-on-surface shrink-0 cursor-pointer text-left transition-colors"
                >
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  <div>
                    <span className="block text-[11px] font-medium text-on-surface-variant leading-none">
                      Deliver to
                    </span>
                    <span className="text-xs font-bold text-on-surface truncate max-w-[140px] block mt-0.5">
                      {selectedNeighborhood.split(' (')[0]}
                    </span>
                  </div>
                </button>

                <div className="flex items-center gap-2.5 flex-1 px-3 py-2">
                  <Search className="w-4 h-4 text-on-surface-variant shrink-0" />
                  <input
                    type="text"
                    value={heroQuery}
                    onChange={(e) => setHeroQuery(e.target.value)}
                    placeholder="Search 'Shorshe Ilish', 'Dim Bhuna', 'Alu Bhorta' or chef..."
                    className="w-full bg-transparent text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Find Meals</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Quick Navigation Actions */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mr-1">
                  Quick Links:
                </span>
                <a
                  href="#todays-specials"
                  className="px-4 py-2 rounded-lg bg-surface-container text-on-surface text-xs font-semibold hover:bg-primary hover:text-on-primary transition-colors whitespace-nowrap"
                >
                  Order Your Meal
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('meal-subscriptions')}
                  className="px-4 py-2 rounded-lg bg-secondary-fixed text-on-secondary-fixed text-xs font-bold hover:bg-secondary-fixed-dim transition-colors cursor-pointer whitespace-nowrap"
                >
                  Student Mess Pass
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('become-a-home-chef')}
                  className="px-4 py-2 rounded-lg bg-surface-container-high text-primary text-xs font-semibold hover:bg-surface-dim transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <ChefHat className="w-3.5 h-3.5" />
                  <span>মহিলা উদ্যোক্তা হন</span>
                </button>
              </div>
            </div>

            {/* Right Hero Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="rounded-3xl overflow-hidden shadow-xl bg-surface-container-lowest border border-outline-variant/40">
                  <img
                    src={GENERATED_IMAGES.heroThali}
                    alt="Traditional Bengali lunch thali with steamed rice, Shorshe Ilish mustard hilsa curry, masoor dal, and alu bhorta on banana leaf"
                    referrerPolicy="no-referrer"
                    className="w-full h-80 sm:h-96 object-cover"
                  />
                </div>

                {/* Floating Quality Callout */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-5 bg-surface-container-lowest p-4 rounded-2xl shadow-lg border border-outline-variant/40 flex items-center gap-3.5 max-w-xs">
                  <div className="w-11 h-11 rounded-xl bg-secondary-fixed flex items-center justify-center text-primary shrink-0">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-on-surface">Pure Mustard Oil</p>
                    <p className="text-xs text-on-surface-variant leading-snug">
                      Zero synthetic food color &amp; no industrial tasting salt.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Trust Stats Strip */}
          <div className="mt-12 rounded-2xl bg-surface-container-lowest border border-outline-variant/40 p-6 shadow-sm grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-secondary-fixed flex items-center justify-center text-secondary shrink-0">
                <Star className="w-5 h-5 fill-secondary text-secondary" />
              </div>
              <div>
                <span className="text-lg font-bold text-on-surface tabular-nums block leading-tight">
                  4.9 / 5
                </span>
                <span className="text-xs text-on-surface-variant">Average Meal Rating</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                <ChefHat className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-bold text-on-surface tabular-nums block leading-tight">
                  320+ Cooks
                </span>
                <span className="text-xs text-on-surface-variant">Verified Mothers in Dhaka</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-bold text-on-surface tabular-nums block leading-tight">
                  120,000+
                </span>
                <span className="text-xs text-on-surface-variant">Hot Meals Delivered</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-tertiary-fixed flex items-center justify-center text-tertiary shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-bold text-on-surface tabular-nums block leading-tight">
                  100% Audited
                </span>
                <span className="text-xs text-on-surface-variant">Safe Water &amp; Clean Kitchen</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 1: TODAY'S HANDCRAFTED MENU ================= */}
      <section id="todays-specials" className="w-full py-14 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5 mb-1">
                <Clock className="w-3.5 h-3.5" />
                <span>Cooked Fresh Twice Daily</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface">
                Today&apos;s Handcrafted Menu
              </h2>
              <p className="text-sm text-on-surface-variant mt-1">
                Lunch window: 12:30 PM – 2:00 PM · Dinner dispatch: 7:30 PM – 9:30 PM
              </p>
            </div>

            {/* Live Lunch Cutoff Countdown */}
            <div className="flex items-center gap-3 bg-secondary-fixed/60 px-4 py-2.5 rounded-xl border border-secondary-fixed shrink-0 self-start md:self-auto">
              <Timer className="w-5 h-5 text-secondary shrink-0" />
              <div>
                <span className="text-[11px] font-semibold text-on-secondary-fixed block leading-none">
                  Lunch Order Cutoff In
                </span>
                <span className="text-lg font-bold text-primary tabular-nums">
                  {String(mins).padStart(2, '0')}m : {String(secs).padStart(2, '0')}s
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 no-scrollbar">
            {[
              { id: 'all', label: 'All Specials' },
              { id: 'student', label: 'Student Budget (৳80 - ৳120)' },
              { id: 'fish-meat', label: 'Traditional Fish & Meat' },
              { id: 'bhorta-dal', label: 'Bhorta & Dal Thali' },
              { id: 'low-oil', label: 'Diabetic & Low-Oil Steam' },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as HomeMenuTab)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'bg-surface-container-high text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 4-Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredHomeDishes.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                onAddToCart={(d, qty) => onAddToCart(d, qty)}
                onChefClick={(chefId) => onFilterByChef(chefId)}
                isFavorite={favorites.includes(dish.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('explore-food')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface-container-high hover:bg-primary hover:text-on-primary text-primary text-sm font-bold transition-colors cursor-pointer"
            >
              <span>Explore All {DISHES.length} Fresh Home Dishes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ================= SECTION 2: STUDENT MESS MEALS (UNDER ৳99) ================= */}
      <section id="student-combos" className="w-full py-14 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-secondary-fixed/35 border border-secondary-fixed p-6 sm:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4" />
                  <span>NSU · IUB · AIUB &amp; Bachelor Mess Special</span>
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface mt-1.5">
                  Maa&apos;s Meal on a Student Budget (Under ৳99)
                </h2>
                <p className="text-sm sm:text-base text-on-surface-variant mt-2 leading-relaxed">
                  Stop eating roadside dal-puri or oily mess khabar that triggers acidity. Get
                  nutritious, fresh hot meals prepared daily by mother chefs who treat you like
                  their own family.
                </p>
              </div>

              <div className="bg-surface-container-lowest px-6 py-5 rounded-2xl border border-outline-variant/40 shadow-sm flex flex-col items-center text-center shrink-0">
                <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                  Monthly Mess Pass
                </span>
                <span className="text-3xl font-bold text-primary tabular-nums mt-1">
                  ৳ 2,450<span className="text-xs font-normal text-on-surface-variant">/mo</span>
                </span>
                <span className="text-xs text-on-surface-variant mt-0.5">
                  Lunch + Dinner options available
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('meal-subscriptions')}
                  className="mt-2.5 text-xs font-bold text-primary underline hover:no-underline cursor-pointer"
                >
                  Check Subscription →
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {STUDENT_COMBOS.map((combo) => (
                <div
                  key={combo.id}
                  className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/40 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-bold text-secondary">{combo.tag}</span>
                      <span className="text-xl font-bold text-primary tabular-nums">
                        ৳{combo.price}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-on-surface leading-snug">
                      {combo.title}
                    </h3>
                    <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
                      {combo.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-outline-variant/30 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-tertiary flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {combo.metaLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleComboOrder(combo.dishId)}
                      className="px-4 py-2 rounded-lg bg-surface-container-high hover:bg-primary hover:text-on-primary text-on-surface text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Order ৳{combo.price}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 3: MEET OUR STAR HOME CHEFS ================= */}
      <section className="w-full py-14 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-secondary">
                Mothers Empowering Families
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface mt-1">
                Meet Our Star Home Chefs
              </h2>
              <p className="text-sm text-on-surface-variant mt-1">
                Every meal you enjoy provides financial independence to passionate women cooks in
                your neighborhood.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('our-home-chefs')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-surface-container-high hover:bg-surface-dim text-primary text-sm font-semibold transition-colors self-start md:self-auto cursor-pointer whitespace-nowrap"
            >
              <span>View All Kitchens</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOME_CHEFS.slice(0, 3).map((chef) => (
              <div
                key={chef.id}
                className="rounded-2xl bg-surface-container-lowest border border-outline-variant/40 p-6 shadow-sm flex flex-col justify-between gap-5 hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 bg-surface-container">
                      {chef.image ? (
                        <img
                          src={chef.image}
                          alt={chef.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div
                          className={`w-full h-full flex items-center justify-center font-display text-2xl font-bold ${chef.accentBg}`}
                        >
                          {chef.initial}
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-on-surface truncate">{chef.name}</h3>
                      <p className="text-xs text-on-surface-variant flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span className="truncate">{chef.block}</span>
                      </p>
                      <p className="text-[11px] font-semibold text-tertiary mt-1 truncate">
                        {chef.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-surface-container-low space-y-1.5 text-xs mb-4">
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Clean Water Audit:</span>
                      <span className="font-bold text-tertiary">{chef.waterAudit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Clean Kitchen Score:</span>
                      <span className="font-bold text-primary tabular-nums">{chef.cleanScore}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Total Meals Served:</span>
                      <span className="font-bold text-on-surface tabular-nums">
                        {chef.mealsServed}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-on-surface-variant leading-relaxed">{chef.bio}</p>
                </div>

                <div className="pt-3 border-t border-outline-variant/30 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-primary tabular-nums">
                    Today: {chef.mealsLeftToday} Meals Left
                  </span>
                  <button
                    type="button"
                    onClick={() => onFilterByChef(chef.id)}
                    className="px-4 py-2 rounded-lg bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container transition-colors cursor-pointer whitespace-nowrap"
                  >
                    View Menu
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 4: HOW GHORER RANNA WORKS ================= */}
      <section className="w-full py-14 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">
            Effortless &amp; Transparent
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface mt-1">
            How Ghorer Ranna Works
          </h2>
          <p className="text-sm text-on-surface-variant max-w-2xl mx-auto mt-2">
            From a mother&apos;s kitchen right to your mess or dining table in 4 simple steps.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 text-left">
            {[
              {
                num: '01',
                title: 'Pick Area & Home Chef',
                body: 'Select your block in Bashundhara, Mirpur, or Dhanmondi to view active neighborhood mothers cooking today.',
                meta: '320+ Active Kitchens',
              },
              {
                num: '02',
                title: 'Daily Dish or Tiffin Pass',
                body: 'Order one-off for lunch or dinner, or subscribe to monthly mess packages with pause/resume flexibility during exams.',
                meta: 'Flexible Meal Pause',
              },
              {
                num: '03',
                title: 'Cooked in Small Batches',
                body: 'Each mother cooks only 10–25 boxes to preserve hygiene, authenticity, and avoid large commercial reheating.',
                meta: 'No Industrial Preservatives',
              },
              {
                num: '04',
                title: 'Hot Eco-Tiffin Delivery',
                body: 'Riders pick up straight from kitchen dispatch and deliver steaming hot in thermal containers right to your mess door.',
                meta: 'Guaranteed Timely Lunch',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/40 shadow-sm flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-secondary-fixed text-primary font-display text-lg font-bold flex items-center justify-center mb-4 tabular-nums">
                    {step.num}
                  </div>
                  <h3 className="text-base font-bold text-on-surface">{step.title}</h3>
                  <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">{step.body}</p>
                </div>
                <p className="text-xs font-bold text-primary pt-2 border-t border-outline-variant/30">
                  {step.meta}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 5: 7-POINT HYGIENE PROMISE ================= */}
      <section className="w-full py-14 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-tertiary">
                Maternal Trust Guarantee
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface leading-tight">
                Our 7-Point Kitchen Hygiene Promise
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                Unlike commercial hotel kitchens hidden behind murky curtains, every kitchen in
                Ghorer Ranna is audited monthly by our dedicated inspection team. We don&apos;t
                serve what we wouldn&apos;t feed our own children.
              </p>
              <div className="p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/40 shadow-sm flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-tertiary-fixed/50 flex items-center justify-center text-tertiary shrink-0">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface">
                    BSTI &amp; Ghorer Ranna Verified
                  </p>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    Surprise monthly hygiene audits with water quality testing.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('food-safety')}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline cursor-pointer"
              >
                <span>Read Complete Food Safety Protocol</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {HYGIENE_POINTS.map((point) => (
                <div
                  key={point.title}
                  className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/30 flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-tertiary-fixed/40 flex items-center justify-center shrink-0">
                    {renderHygieneIcon(point.icon)}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-on-surface">{point.title}</h3>
                    <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 6: EMPOWERING DHAKA'S WOMEN ================= */}
      <section id="become-chef" className="w-full py-14 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-primary text-on-primary p-6 sm:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-wider text-secondary-fixed">
                মহিলা উদ্যোক্তা উদ্যোগ · Women Empowerment
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
                Turn Your Cooking Passion Into Financial Independence
              </h2>
              <p className="text-sm sm:text-base text-on-primary/90 max-w-xl leading-relaxed">
                Cook directly from the comfort of your own home kitchen. Set your own daily menu,
                choose your convenient cooking hours, and earn up to{' '}
                <strong className="underline decoration-secondary-fixed">৳45,000+ monthly</strong>{' '}
                while feeding students and professionals in Dhaka.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-semibold">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-tertiary-fixed shrink-0" />
                  Zero Joining Fee
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-tertiary-fixed shrink-0" />
                  Packaging Supplied
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-tertiary-fixed shrink-0" />
                  Weekly bKash Payout
                </span>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('become-a-home-chef')}
                  className="px-6 py-3 rounded-xl bg-secondary-fixed text-on-secondary-fixed text-sm font-bold hover:bg-secondary-fixed-dim transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <span>Apply as Home Chef in 3 Minutes</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="text-xs font-semibold text-on-primary/90">
                  Chef Helpline: 01700-GHORER
                </span>
              </div>
            </div>

            {/* Quick Chef Registration Card */}
            <div className="lg:col-span-5 bg-surface-container-lowest text-on-surface rounded-2xl p-6 shadow-lg">
              {quickSubmitted ? (
                <div className="text-center py-6 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-tertiary-fixed text-tertiary flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-primary">
                    ধন্যবাদ! আবেদন জমা হয়েছে
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Thank you, <strong>{chefName}</strong>. Our female coordinator in{' '}
                    <strong>{chefZone}</strong> will call <strong>{chefPhone}</strong> within 24
                    hours to schedule your kitchen tasting.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuickSubmitted(false);
                      setChefName('');
                      setChefPhone('');
                    }}
                    className="px-4 py-2 rounded-lg bg-surface-container text-xs font-bold text-primary hover:bg-surface-container-high cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-display text-xl font-bold text-primary">
                    Quick Chef Registration
                  </h3>
                  <p className="text-xs text-on-surface-variant mt-1 mb-4">
                    Start earning by next week. Fill basic details &amp; our female representative
                    will visit your kitchen.
                  </p>
                  <form onSubmit={handleQuickChefSubmit} className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-on-surface block mb-1">
                        Your Full Name (আপনার নাম)
                      </label>
                      <input
                        type="text"
                        required
                        value={chefName}
                        onChange={(e) => setChefName(e.target.value)}
                        placeholder="e.g. Salma Khatun"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-on-surface block mb-1">
                        Mobile / bKash Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={chefPhone}
                        onChange={(e) => setChefPhone(e.target.value)}
                        placeholder="017XXXXXXXX"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-on-surface block mb-1">
                        Dhaka Area / Block
                      </label>
                      <select
                        value={chefZone}
                        onChange={(e) => setChefZone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
                      >
                        <option>Bashundhara R/A (Block A to M)</option>
                        <option>Mirpur (DOHS &amp; Sec 1-14)</option>
                        <option>Dhanmondi / Mohammadpur</option>
                        <option>Uttara (Sectors 1-14)</option>
                        <option>Banani &amp; Gulshan</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-primary text-on-primary text-sm font-bold hover:bg-primary-container transition-colors cursor-pointer"
                    >
                      Submit Application (আবেদন করুন)
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 7: STUDENT & BACHELOR TESTIMONIALS ================= */}
      <section className="w-full py-14 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              Nostalgia &amp; Good Health
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface mt-1">
              Loved by Students &amp; Bachelors
            </h2>
            <p className="text-sm text-on-surface-variant mt-2">
              Real stories from Dhaka residents who cured their homesickness and said goodbye to
              messy hotel food.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/40 shadow-sm flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center gap-1 text-secondary-container mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-4 h-4 fill-secondary-container text-secondary-container"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-on-surface italic leading-relaxed">{t.quote}</p>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-outline-variant/30">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${t.avatarBg}`}
                  >
                    {t.initial}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-on-surface">{t.name}</p>
                    <p className="text-xs text-on-surface-variant">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
