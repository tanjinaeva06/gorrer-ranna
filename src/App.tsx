import { lazy, Suspense, useState } from 'react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { DISHES, Dish, PageRoute } from './data/ghorerData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { LocationModal } from './components/LocationModal';
import { HomePage } from './pages/HomePage';

const ExploreFoodPage = lazy(() =>
  import('./pages/ExploreFoodPage').then((m) => ({ default: m.ExploreFoodPage }))
);
const SubscriptionsPage = lazy(() =>
  import('./pages/SubscriptionsPage').then((m) => ({ default: m.SubscriptionsPage }))
);
const BecomeChefPage = lazy(() =>
  import('./pages/BecomeChefPage').then((m) => ({ default: m.BecomeChefPage }))
);
const HomeChefsPage = lazy(() =>
  import('./pages/HomeChefsPage').then((m) => ({ default: m.HomeChefsPage }))
);
const FoodSafetyPage = lazy(() =>
  import('./pages/FoodSafetyPage').then((m) => ({ default: m.FoodSafetyPage }))
);

export function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>('home');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState(
    'Bashundhara R/A (Blocks A-I)'
  );
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { dish: DISHES[0], quantity: 1 },
  ]);
  const [favorites, setFavorites] = useState<string[]>(['5-bhorta-thali']);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);

  // Cross-page Explore filters
  const [exploreQuery, setExploreQuery] = useState('');
  const [exploreChefFilter, setExploreChefFilter] = useState<string | null>(null);

  const handleAddToCart = (dish: Dish, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.dish.id === dish.id);
      if (existing) {
        return prev.map((item) =>
          item.dish.id === dish.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { dish, quantity }];
    });
  };

  const handleUpdateQty = (dishId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.dish.id === dishId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (dishId: string) => {
    setCartItems((prev) => prev.filter((item) => item.dish.id !== dishId));
  };

  const handleToggleFavorite = (dishId: string) => {
    setFavorites((prev) =>
      prev.includes(dishId) ? prev.filter((id) => id !== dishId) : [...prev, dishId]
    );
  };

  const handleSearchExplore = (query: string) => {
    setExploreQuery(query);
    setExploreChefFilter(null);
    setActiveRoute('explore-food');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFilterByChef = (chefId: string) => {
    setExploreChefFilter(chefId);
    setExploreQuery('');
    setActiveRoute('explore-food');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (route: PageRoute) => {
    if (route === 'explore-food') {
      setExploreChefFilter(null);
    }
    setActiveRoute(route);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce(
    (sum, item) => sum + item.dish.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        cartCount={cartCount}
        cartSubtotal={cartSubtotal}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenLocation={() => setLocationOpen(true)}
        selectedNeighborhood={selectedNeighborhood}
      />

      <main className="flex-1 w-full">
        <Suspense
          fallback={
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-sm text-on-surface-variant">
              Loading kitchen menu...
            </div>
          }
        >
          {activeRoute === 'home' && (
            <HomePage
              selectedNeighborhood={selectedNeighborhood}
              onOpenLocation={() => setLocationOpen(true)}
              onNavigate={handleNavigate}
              onSearchExplore={handleSearchExplore}
              onFilterByChef={handleFilterByChef}
              onAddToCart={handleAddToCart}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {activeRoute === 'explore-food' && (
            <ExploreFoodPage
              key={`${exploreQuery}-${exploreChefFilter ?? 'all'}`}
              initialSearchQuery={exploreQuery}
              initialChefFilter={exploreChefFilter}
              selectedNeighborhood={selectedNeighborhood}
              onSelectNeighborhood={setSelectedNeighborhood}
              onAddToCart={handleAddToCart}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {activeRoute === 'meal-subscriptions' && (
            <SubscriptionsPage selectedNeighborhood={selectedNeighborhood} />
          )}

          {activeRoute === 'our-home-chefs' && (
            <HomeChefsPage
              onFilterByChef={handleFilterByChef}
              onNavigate={handleNavigate}
            />
          )}

          {activeRoute === 'food-safety' && (
            <FoodSafetyPage onNavigate={handleNavigate} />
          )}

          {activeRoute === 'become-a-home-chef' && <BecomeChefPage />}
        </Suspense>
      </main>

      <Footer
        onNavigate={handleNavigate}
        onSelectNeighborhood={setSelectedNeighborhood}
      />

      {/* Floating Tiffin Mini-Cart Pill when cart has items and drawer is closed */}
      {cartCount > 0 && !cartOpen && (
        <aside className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 max-w-sm w-[calc(100vw-2rem)]">
          <div className="bg-inverse-surface text-inverse-on-surface p-2.5 pl-4 rounded-2xl shadow-2xl flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-white tabular-nums truncate">
                  ৳{cartSubtotal.toLocaleString('en-IN')} · {cartCount}{' '}
                  {cartCount === 1 ? 'Dish' : 'Dishes'}
                </p>
                <p className="text-[11px] text-inverse-on-surface/75 truncate">
                  {selectedNeighborhood.split(' (')[0]}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-container text-on-primary text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
            >
              <span>View Tiffin</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </aside>
      )}

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
        neighborhood={selectedNeighborhood}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectDish={(dish) => handleAddToCart(dish, 1)}
        onSearchSubmit={handleSearchExplore}
      />

      <LocationModal
        isOpen={locationOpen}
        onClose={() => setLocationOpen(false)}
        selectedNeighborhood={selectedNeighborhood}
        onSelectNeighborhood={setSelectedNeighborhood}
      />
    </div>
  );
}

export default App;
