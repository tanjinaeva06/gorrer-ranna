import React, { useState } from 'react';
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  Truck,
  ShieldCheck,
  Phone,
  MapPin,
  ChefHat,
} from 'lucide-react';
import { PageRoute } from '../data/ghorerData';

interface NavbarProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  cartCount: number;
  cartSubtotal: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenLocation: () => void;
  selectedNeighborhood: string;
}

const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'explore-food', label: 'Explore Food' },
  { route: 'meal-subscriptions', label: 'Subscriptions' },
  { route: 'our-home-chefs', label: 'Home Chefs' },
  { route: 'food-safety', label: 'Food Safety' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeRoute,
  onNavigate,
  cartCount,
  cartSubtotal,
  onOpenCart,
  onOpenSearch,
  onOpenLocation,
  selectedNeighborhood,
}) => {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-xl border-b border-outline-variant/40">
      {/* Slim Dismissible Announcement Ribbon (hidden on tiny mobile to respect 15% mobile sticky cap) */}
      {bannerVisible && (
        <div className="hidden sm:block bg-primary text-on-primary py-1.5 px-4 lg:px-8">
          <div className="max-w-7xl mx-auto flex items-center justify-between text-xs font-medium gap-4">
            <div className="flex items-center gap-2 truncate">
              <Truck className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                Delivering fresh homemade meals in {selectedNeighborhood} · 15% off first student
                subscription with code <strong className="underline tracking-wider">MAA15</strong>
              </span>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <span className="hidden lg:inline-flex items-center gap-1 text-on-primary/90">
                <ShieldCheck className="w-3.5 h-3.5 text-tertiary-fixed" />
                Safe Kitchen Certified
              </span>
              <span className="hidden lg:inline-flex items-center gap-1 text-on-primary/90">
                <Phone className="w-3.5 h-3.5" />
                09612-GHORER
              </span>
              <button
                type="button"
                onClick={() => setBannerVisible(false)}
                aria-label="Dismiss announcement"
                className="p-0.5 rounded hover:bg-primary-container text-on-primary/80 hover:text-on-primary cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main 3-Zone Top Bar */}
      <div className="h-16 md:h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="text-left flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary rounded-lg"
        >
          <span className="w-9 h-9 rounded-xl bg-primary text-on-primary flex items-center justify-center font-display font-bold text-lg shadow-sm">
            ঘ
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-primary">
            GHORER RANNA
          </span>
        </button>

        {/* Zone 2: 5 Concise Single-Line Nav Links */}
        <nav className="hidden lg:flex items-center gap-2" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`px-3 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-primary-container text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Action Cluster */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenLocation}
            title="Change Dhaka Delivery Neighborhood"
            className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-surface-container-low text-xs font-semibold text-on-surface hover:bg-surface-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-primary" />
            <span className="max-w-[140px] truncate">{selectedNeighborhood}</span>
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search meals and kitchens"
            className="w-10 h-10 rounded-lg bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 bg-surface-container-low hover:bg-surface-container px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-primary" />
            <span className="text-sm font-bold text-on-surface tabular-nums">
              ৳{cartSubtotal.toLocaleString('en-IN')}
            </span>
            <span className="text-xs font-medium text-on-surface-variant tabular-nums">
              ({cartCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNav('become-a-home-chef')}
            className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeRoute === 'become-a-home-chef'
                ? 'bg-primary text-on-primary'
                : 'bg-secondary-fixed text-on-secondary-fixed hover:bg-secondary-fixed-dim'
            }`}
          >
            <ChefHat className="w-4 h-4" />
            <span>Join as Chef</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle mobile menu"
            className="lg:hidden w-10 h-10 rounded-lg bg-surface-container-low text-on-surface flex items-center justify-center cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface border-t border-outline-variant/40 px-4 py-4 space-y-2 shadow-lg">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenLocation();
            }}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg bg-surface-container-low text-sm font-semibold text-on-surface"
          >
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              {selectedNeighborhood}
            </span>
            <span className="text-xs text-primary underline">Change</span>
          </button>

          <div className="grid grid-cols-1 gap-1 pt-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-primary-container text-on-primary'
                      : 'text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('become-a-home-chef')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold bg-secondary-fixed text-on-secondary-fixed mt-1 flex items-center gap-2"
            >
              <ChefHat className="w-4 h-4" />
              <span>Join as Home Chef</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
