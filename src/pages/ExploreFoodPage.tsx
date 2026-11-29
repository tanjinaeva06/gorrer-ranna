import React, { useMemo, useState } from 'react';
import {
  Search,
  SlidersHorizontal,
  ShieldCheck,
  Truck,
  ChefHat,
  Flame,
  Utensils,
  HeartHandshake,
} from 'lucide-react';
import {
  DISHES,
  DHAKA_NEIGHBORHOODS,
  Dish,
  HOME_CHEFS,
  MealFormat,
  MealSlot,
  SpiceLevel,
} from '../data/ghorerData';
import { DishCard } from '../components/DishCard';

interface ExploreFoodPageProps {
  initialSearchQuery?: string;
  initialChefFilter?: string | null;
  selectedNeighborhood: string;
  onSelectNeighborhood: (area: string) => void;
  onAddToCart: (dish: Dish, quantity: number) => void;
  favorites: string[];
  onToggleFavorite: (dishId: string) => void;
}

const CATEGORY_TABS: { id: 'All' | Dish['category']; label: string }[] = [
  { id: 'All', label: 'All Dishes' },
  { id: 'Student Budget', label: 'Student Budget <৳100' },
  { id: 'Bengali Fish', label: 'Bengali Fish' },
  { id: 'Chicken & Beef', label: 'Chicken & Beef' },
  { id: 'Bhorta & Shak', label: 'Bhorta & Shak' },
  { id: 'Vegetarian & Dal', label: 'Vegetarian & Dal' },
  { id: 'Weekend Feast', label: 'Weekend Roast' },
];

export const ExploreFoodPage: React.FC<ExploreFoodPageProps> = ({
  initialSearchQuery = '',
  initialChefFilter = null,
  selectedNeighborhood,
  onSelectNeighborhood,
  onAddToCart,
  favorites,
  onToggleFavorite,
}) => {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [mealSlot, setMealSlot] = useState<MealSlot>('All Day');
  const [selectedCategory, setSelectedCategory] = useState<'All' | Dish['category']>('All');
  const [maxPrice, setMaxPrice] = useState(350);
  const [selectedFormats, setSelectedFormats] = useState<MealFormat[]>([]);
  const [mustardOnly, setMustardOnly] = useState(false);
  const [noMsgOnly, setNoMsgOnly] = useState(true);
  const [diabeticOnly, setDiabeticOnly] = useState(false);
  const [halalOnly, setHalalOnly] = useState(false);
  const [selectedChefIds, setSelectedChefIds] = useState<string[]>(
    initialChefFilter ? [initialChefFilter] : []
  );
  const [spiceFilter, setSpiceFilter] = useState<'All' | SpiceLevel>('All');
  const [sortBy, setSortBy] = useState<'rating' | 'price-asc' | 'hygiene' | 'delivery'>('rating');
  const [page, setPage] = useState(1);

  const toggleFormat = (fmt: MealFormat) => {
    setPage(1);
    setSelectedFormats((prev) =>
      prev.includes(fmt) ? prev.filter((f) => f !== fmt) : [...prev, fmt]
    );
  };

  const toggleChef = (chefId: string) => {
    setPage(1);
    setSelectedChefIds((prev) =>
      prev.includes(chefId) ? prev.filter((id) => id !== chefId) : [...prev, chefId]
    );
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setMealSlot('All Day');
    setSelectedCategory('All');
    setMaxPrice(350);
    setSelectedFormats([]);
    setMustardOnly(false);
    setNoMsgOnly(false);
    setDiabeticOnly(false);
    setHalalOnly(false);
    setSelectedChefIds([]);
    setSpiceFilter('All');
    setSortBy('rating');
    setPage(1);
  };

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = DISHES.filter((dish) => {
      if (q) {
        const matchesText =
          dish.title.toLowerCase().includes(q) ||
          dish.bengaliTitle.includes(q) ||
          dish.ingredients.toLowerCase().includes(q) ||
          dish.chefName.toLowerCase().includes(q) ||
          dish.description.toLowerCase().includes(q);
        if (!matchesText) return false;
      }

      if (mealSlot !== 'All Day' && dish.mealSlot !== 'All Day' && dish.mealSlot !== mealSlot) {
        return false;
      }

      if (selectedCategory !== 'All' && dish.category !== selectedCategory) {
        return false;
      }

      if (dish.price > maxPrice) return false;

      if (selectedFormats.length > 0 && !selectedFormats.includes(dish.mealFormat)) {
        return false;
      }

      if (mustardOnly && !dish.standards.mustardOil) return false;
      if (noMsgOnly && !dish.standards.noMsg) return false;
      if (diabeticOnly && !dish.standards.diabeticFriendly) return false;
      if (halalOnly && !dish.standards.halal) return false;

      if (selectedChefIds.length > 0 && !selectedChefIds.includes(dish.chefId)) {
        return false;
      }

      if (spiceFilter !== 'All' && dish.spiceLevel !== spiceFilter) {
        return false;
      }

      return true;
    });

    const sorted = [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'hygiene') return b.hygieneScore - a.hygieneScore;
      if (sortBy === 'delivery') return a.deliveryMinutes - b.deliveryMinutes;
      return b.rating - a.rating;
    });

    return sorted;
  }, [
    searchQuery,
    mealSlot,
    selectedCategory,
    maxPrice,
    selectedFormats,
    mustardOnly,
    noMsgOnly,
    diabeticOnly,
    halalOnly,
    selectedChefIds,
    spiceFilter,
    sortBy,
  ]);

  const pageSize = 6;
  const totalPages = Math.max(1, Math.ceil(filteredDishes.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginatedDishes = filteredDishes.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <div className="flex flex-col w-full">
      {/* ================= SUB-HERO MARKETPLACE HEADER ================= */}
      <section className="w-full bg-surface-container-low pt-8 pb-6 border-b border-outline-variant/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5 mb-1.5">
                <Flame className="w-3.5 h-3.5" />
                <span>Live Home Kitchens Active in {selectedNeighborhood.split(' (')[0]}</span>
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-on-surface tracking-tight">
                Homemade Food Marketplace —{' '}
                <span className="text-primary italic">Fresh Dishes Cooking Today</span>
              </h1>
              <p className="text-sm sm:text-base text-on-surface-variant mt-2 leading-relaxed">
                Browse authentic home-style dishes prepared by verified neighborhood home chefs.
                Pure mustard oil, zero artificial tasting salts, and packed hot in hygienic tiffin
                containers.
              </p>
            </div>

            {/* Quick Kitchen Stat Summary */}
            <div className="flex items-center gap-5 bg-surface-container-lowest px-5 py-3.5 rounded-2xl border border-outline-variant/40 shadow-sm shrink-0 self-start lg:self-auto">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-tertiary-fixed flex items-center justify-center text-tertiary">
                  <ChefHat className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-base font-bold text-on-surface tabular-nums">48 Kitchens</div>
                  <div className="text-xs text-on-surface-variant">Active for Lunch</div>
                </div>
              </div>
              <div className="w-px h-8 bg-outline-variant/50" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary-fixed flex items-center justify-center text-secondary">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-base font-bold text-on-surface">100% Halal</div>
                  <div className="text-xs text-on-surface-variant">Maa Verified</div>
                </div>
              </div>
            </div>
          </div>

          {/* Search & Delivery Slot Bar */}
          <div className="mt-6 bg-surface-container-lowest p-3 rounded-2xl border border-outline-variant/40 shadow-sm flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search dishes, ingredients (e.g. mustard hilsa, bhorta, chicken curry, moong dal)..."
                className="w-full bg-surface-container-low pl-10 pr-4 py-2.5 rounded-xl text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            {/* Timing Segmented Control */}
            <div className="flex items-center bg-surface-container-low p-1 rounded-xl overflow-x-auto no-scrollbar">
              {(
                [
                  { id: 'Lunch', label: 'Lunch (12:30 - 2:00 PM)' },
                  { id: 'Dinner', label: 'Dinner (7:30 - 9:30 PM)' },
                  { id: 'All Day', label: 'All Day' },
                ] as { id: MealSlot; label: string }[]
              ).map((slot) => (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => {
                    setMealSlot(slot.id);
                    setPage(1);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    mealSlot === slot.id
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {slot.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-primary bg-primary-fixed/40 px-3.5 py-2.5 rounded-xl whitespace-nowrap shrink-0">
              <Truck className="w-4 h-4 shrink-0" />
              <span>Delivery in 25–40 mins</span>
            </div>
          </div>

          {/* Quick Category Filter Tabs */}
          <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORY_TABS.map((tab) => {
              const count =
                tab.id === 'All'
                  ? DISHES.length
                  : DISHES.filter((d) => d.category === tab.id).length;
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(tab.id);
                    setPage(1);
                  }}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    active
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'bg-surface-container hover:bg-surface-container-high text-on-surface'
                  }`}
                >
                  {tab.label} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= TWO-COLUMN MARKETPLACE CONTENT HUB ================= */}
      <section className="w-full py-10 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Filter Sidebar */}
            <aside className="lg:col-span-3 space-y-4">
              <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/40 shadow-sm space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-bold text-on-surface text-base">
                    <SlidersHorizontal className="w-4 h-4 text-primary" />
                    <span>Filter Meals</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                  >
                    Reset All
                  </button>
                </div>

                {/* Neighborhood Selector */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-on-surface block">
                    Neighborhood Block
                  </label>
                  <select
                    value={selectedNeighborhood}
                    onChange={(e) => onSelectNeighborhood(e.target.value)}
                    className="w-full bg-surface-container-low text-on-surface text-sm py-2 px-3 rounded-lg border border-outline-variant/40 focus:outline-none focus:border-primary"
                  >
                    {DHAKA_NEIGHBORHOODS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Price Range Slider */}
                <div className="space-y-2 pt-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-on-surface">Max Meal Price</span>
                    <span className="font-bold text-primary tabular-nums">৳50 – ৳{maxPrice}</span>
                  </div>
                  <input
                    type="range"
                    min={80}
                    max={350}
                    step={10}
                    value={maxPrice}
                    onChange={(e) => {
                      setMaxPrice(Number(e.target.value));
                      setPage(1);
                    }}
                    className="w-full accent-primary h-1.5 bg-surface-container rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-on-surface-variant tabular-nums">
                    <span>৳80 (Mess Saver)</span>
                    <span>৳350 (Feast)</span>
                  </div>
                </div>

                <div className="h-px bg-outline-variant/30" />

                {/* Meal Format */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-on-surface block">Meal Format</span>
                  {(
                    [
                      'Thali Combo',
                      'Student Mess Box',
                      'Single Bowl Curry',
                      'Family Tiffin',
                    ] as MealFormat[]
                  ).map((fmt) => (
                    <label
                      key={fmt}
                      className="flex items-center gap-2.5 cursor-pointer text-xs text-on-surface hover:text-primary"
                    >
                      <input
                        type="checkbox"
                        checked={selectedFormats.includes(fmt)}
                        onChange={() => toggleFormat(fmt)}
                        className="accent-primary w-4 h-4 rounded"
                      />
                      <span>{fmt}</span>
                    </label>
                  ))}
                </div>

                <div className="h-px bg-outline-variant/30" />

                {/* Dietary & Maternal Standards */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-on-surface block">
                    Dietary &amp; Maternal Standards
                  </span>
                  <label className="flex items-center gap-2.5 cursor-pointer text-xs text-on-surface">
                    <input
                      type="checkbox"
                      checked={mustardOnly}
                      onChange={(e) => {
                        setMustardOnly(e.target.checked);
                        setPage(1);
                      }}
                      className="accent-primary w-4 h-4 rounded"
                    />
                    <span>Pure Mustard Oil Cooked</span>
                  </label>
                  <label className="flex items-center gap-2.5 cursor-pointer text-xs text-on-surface">
                    <input
                      type="checkbox"
                      checked={noMsgOnly}
                      onChange={(e) => {
                        setNoMsgOnly(e.target.checked);
                        setPage(1);
                      }}
                      className="accent-primary w-4 h-4 rounded"
                    />
                    <span>Zero Tasting Salt (No MSG)</span>
                  </label>
                  <label className="flex items-center gap-2.5 cursor-pointer text-xs text-on-surface">
                    <input
                      type="checkbox"
                      checked={diabeticOnly}
                      onChange={(e) => {
                        setDiabeticOnly(e.target.checked);
                        setPage(1);
                      }}
                      className="accent-primary w-4 h-4 rounded"
                    />
                    <span>Diabetic / Low-Oil / Shobji</span>
                  </label>
                  <label className="flex items-center gap-2.5 cursor-pointer text-xs text-on-surface">
                    <input
                      type="checkbox"
                      checked={halalOnly}
                      onChange={(e) => {
                        setHalalOnly(e.target.checked);
                        setPage(1);
                      }}
                      className="accent-primary w-4 h-4 rounded"
                    />
                    <span>100% Halal Deshi Meat</span>
                  </label>
                </div>

                <div className="h-px bg-outline-variant/30" />

                {/* Verified Top Home Chefs */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-on-surface block">
                    Verified Star Kitchens
                  </span>
                  {HOME_CHEFS.map((chef) => (
                    <label
                      key={chef.id}
                      className="flex items-center justify-between gap-2 cursor-pointer text-xs text-on-surface hover:text-primary"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <input
                          type="checkbox"
                          checked={selectedChefIds.includes(chef.id)}
                          onChange={() => toggleChef(chef.id)}
                          className="accent-primary w-4 h-4 rounded shrink-0"
                        />
                        <span className="truncate">{chef.name}</span>
                      </span>
                      <span className="text-tertiary font-bold tabular-nums shrink-0">
                        ★ {chef.rating.toFixed(1)}
                      </span>
                    </label>
                  ))}
                </div>

                <div className="h-px bg-outline-variant/30" />

                {/* Spice Level */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-on-surface block">Spice Profile</span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['Mild', 'Home Spiced', 'Jhal (Hot)'] as SpiceLevel[]).map((sp) => {
                      const active = spiceFilter === sp;
                      return (
                        <button
                          key={sp}
                          type="button"
                          onClick={() => {
                            setSpiceFilter(active ? 'All' : sp);
                            setPage(1);
                          }}
                          className={`py-2 px-1.5 text-center rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-primary text-on-primary shadow-sm'
                              : 'bg-surface-container hover:bg-surface-container-high text-on-surface'
                          }`}
                        >
                          {sp === 'Jhal (Hot)' ? 'Jhal' : sp}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Kitchen Guarantee Callout */}
                <div className="bg-tertiary-fixed/35 p-3.5 rounded-xl flex items-start gap-2.5 text-on-tertiary-fixed">
                  <ShieldCheck className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                  <p className="text-xs leading-relaxed">
                    <strong>Ghorer Assurance:</strong> Every kitchen is audited every 14 days for
                    potable water, clean counters &amp; fresh produce.
                  </p>
                </div>
              </div>
            </aside>

            {/* Right Main Product Grid */}
            <div className="lg:col-span-9 flex flex-col gap-5">
              {/* Sorting Bar */}
              <div className="bg-surface-container-lowest px-5 py-3.5 rounded-2xl border border-outline-variant/40 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <span className="text-base font-bold text-on-surface tabular-nums">
                    Showing {filteredDishes.length} Fresh Meals Available Now
                  </span>
                  <p className="text-xs text-on-surface-variant">
                    Prepared fresh for {selectedNeighborhood.split(' (')[0]} batch · Order before
                    cutoff
                  </p>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <span className="text-xs font-medium text-on-surface-variant">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="bg-surface-container-low text-xs font-semibold text-on-surface py-2 px-3 rounded-lg border border-outline-variant/40 focus:outline-none focus:border-primary"
                  >
                    <option value="rating">Popularity &amp; Best Rated</option>
                    <option value="price-asc">Price: Low to High (Student Mess)</option>
                    <option value="hygiene">Chef Hygiene Rating</option>
                    <option value="delivery">Quickest Delivery Time</option>
                  </select>
                </div>
              </div>

              {/* Dishes Grid */}
              {paginatedDishes.length === 0 ? (
                <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/40 p-12 text-center space-y-3">
                  <p className="font-display text-2xl font-bold text-on-surface">
                    No Matching Dishes Found
                  </p>
                  <p className="text-sm text-on-surface-variant max-w-md mx-auto">
                    Try widening your price range or clearing some chef/dietary filters to view all
                    fresh dishes cooking today.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="px-5 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container cursor-pointer"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {paginatedDishes.map((dish) => (
                    <DishCard
                      key={dish.id}
                      dish={dish}
                      showStepper
                      onAddToCart={onAddToCart}
                      onChefClick={(chefId) => {
                        setSelectedChefIds([chefId]);
                        setPage(1);
                      }}
                      isFavorite={favorites.includes(dish.id)}
                      onToggleFavorite={onToggleFavorite}
                    />
                  ))}
                </div>
              )}

              {/* Pagination Bar */}
              {filteredDishes.length > 0 && (
                <div className="mt-2 flex flex-col sm:flex-row items-center justify-between gap-4 bg-surface-container-lowest p-4 rounded-2xl border border-outline-variant/40 shadow-sm">
                  <span className="text-xs text-on-surface-variant tabular-nums">
                    Showing <strong>{paginatedDishes.length}</strong> of{' '}
                    <strong>{filteredDishes.length}</strong> hot home meals currently in prep
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={currentPage <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="px-3.5 py-2 rounded-lg bg-surface-container text-on-surface text-xs font-semibold hover:bg-surface-container-high disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      Previous
                    </button>
                    {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => setPage(pageNum)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-bold tabular-nums cursor-pointer ${
                          pageNum === currentPage
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                        }`}
                      >
                        {pageNum}
                      </button>
                    ))}
                    <button
                      type="button"
                      disabled={currentPage >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      className="px-3.5 py-2 rounded-lg bg-surface-container text-on-surface text-xs font-semibold hover:bg-surface-container-high disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================= COMMUNITY TRANSPARENCY BANNER ================= */}
      <section className="w-full bg-surface-container py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-3.5 bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/40 shadow-sm">
            <div className="p-2.5 bg-tertiary-fixed text-tertiary rounded-xl shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-on-surface">Uncompromising Hygiene</h3>
              <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                Every home kitchen undergoes mandatory water purity and sanitization audits verified
                by our field officers.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/40 shadow-sm">
            <div className="p-2.5 bg-secondary-fixed text-secondary rounded-xl shrink-0">
              <Utensils className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-on-surface">Thermal Stainless Tiffins</h3>
              <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                Say goodbye to soggy plastic packets. Meals arrive in hygienic heat-retentive steel
                boxes with eco collection.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/40 shadow-sm">
            <div className="p-2.5 bg-primary-fixed text-primary rounded-xl shrink-0">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-on-surface">Mothers Empowered</h3>
              <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                88% of your meal payment goes directly to the woman entrepreneur who cooked your
                meal with maternal affection.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
