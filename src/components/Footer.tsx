import React from 'react';
import { MapPin, ShieldCheck, Utensils, Award } from 'lucide-react';
import { PageRoute } from '../data/ghorerData';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onSelectNeighborhood: (area: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSelectNeighborhood }) => {
  const go = (route: PageRoute) => {
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-surface-container-low text-on-surface border-t border-outline-variant/40 pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-outline-variant/40">
          {/* Brand Summary */}
          <div className="lg:col-span-2 flex flex-col gap-4 pr-4">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-primary text-on-primary flex items-center justify-center font-display font-bold text-lg">
                ঘ
              </span>
              <div>
                <span className="font-display text-xl font-bold text-primary tracking-tight block leading-none">
                  GHORER RANNA
                </span>
                <span className="text-[11px] font-semibold tracking-widest text-secondary uppercase">
                  ঘরের রান্না · Bangladesh
                </span>
              </div>
            </div>
            <p className="text-sm text-on-surface-variant max-w-md leading-relaxed">
              Empowering 320+ local women home chefs across Dhaka while serving wholesome, pure
              mustard-oil cooked hygienic meals to university students, bachelors, and working
              families.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-on-surface-variant pt-1">
              <span className="inline-flex items-center gap-1.5 text-tertiary">
                <Award className="w-3.5 h-3.5" />
                100% Halal Meat
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                Maa-Certified Hygiene
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 text-secondary">
                <Utensils className="w-3.5 h-3.5" />
                Eco Stainless Tiffins
              </span>
            </div>
          </div>

          {/* Dhaka Delivery Hubs */}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-bold text-primary">Dhaka Delivery Hubs</h4>
            <div className="flex flex-col gap-2 text-sm text-on-surface-variant">
              {[
                'Bashundhara R/A (Blocks A-I)',
                'Mirpur DOHS & Sec 10',
                'Dhanmondi (Road 27/32)',
                'Uttara (Sectors 1-14)',
                'Banani & Gulshan',
                'Rampura & Banasree',
              ].map((hub) => (
                <button
                  key={hub}
                  type="button"
                  onClick={() => {
                    onSelectNeighborhood(hub);
                    go('explore-food');
                  }}
                  className="flex items-center gap-1.5 text-left hover:text-primary transition-colors cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>{hub}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Meal Solutions */}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-bold text-primary">Meal Solutions</h4>
            <nav className="flex flex-col gap-2 text-sm text-on-surface-variant">
              <button
                type="button"
                onClick={() => go('meal-subscriptions')}
                className="text-left hover:text-primary transition-colors cursor-pointer"
              >
                Student Mess Pass (Monthly)
              </button>
              <button
                type="button"
                onClick={() => go('meal-subscriptions')}
                className="text-left hover:text-primary transition-colors cursor-pointer"
              >
                Corporate &amp; Office Lunch Box
              </button>
              <button
                type="button"
                onClick={() => go('explore-food')}
                className="text-left hover:text-primary transition-colors cursor-pointer"
              >
                Diabetic &amp; Low-Oil Thali
              </button>
              <button
                type="button"
                onClick={() => go('explore-food')}
                className="text-left hover:text-primary transition-colors cursor-pointer"
              >
                Traditional Weekend Polao
              </button>
              <button
                type="button"
                onClick={() => go('explore-food')}
                className="text-left hover:text-primary transition-colors cursor-pointer"
              >
                Daily Bhorta &amp; Dal Combos
              </button>
            </nav>
          </div>

          {/* Empowerment & Trust */}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-bold text-primary">Empowerment &amp; Trust</h4>
            <nav className="flex flex-col gap-2 text-sm text-on-surface-variant">
              <button
                type="button"
                onClick={() => go('become-a-home-chef')}
                className="text-left hover:text-primary transition-colors cursor-pointer"
              >
                Register as Home Chef
              </button>
              <button
                type="button"
                onClick={() => go('food-safety')}
                className="text-left hover:text-primary transition-colors cursor-pointer"
              >
                BSTI &amp; Kitchen Audit Rules
              </button>
              <button
                type="button"
                onClick={() => go('our-home-chefs')}
                className="text-left hover:text-primary transition-colors cursor-pointer"
              >
                Mothers&apos; Success Stories
              </button>
              <button
                type="button"
                onClick={() => go('meal-subscriptions')}
                className="text-left hover:text-primary transition-colors cursor-pointer"
              >
                Subscription Pause &amp; Refunds
              </button>
            </nav>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant">
          <div className="flex items-center gap-3 flex-wrap justify-center md:justify-start">
            <span className="font-semibold text-on-surface">Seamless Payment:</span>
            <span>bKash</span>
            <span aria-hidden="true">·</span>
            <span>Nagad</span>
            <span aria-hidden="true">·</span>
            <span>Upay</span>
            <span aria-hidden="true">·</span>
            <span>Visa / Mastercard</span>
            <span aria-hidden="true">·</span>
            <span>Cash on Delivery</span>
          </div>
          <p className="text-center md:text-right">
            © 2026 Ghorer Ranna Ltd. A Taste of Home, Delivered to Your Door.
          </p>
        </div>
      </div>
    </footer>
  );
};
