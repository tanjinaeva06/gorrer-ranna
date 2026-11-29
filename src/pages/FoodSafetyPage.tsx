import React from 'react';
import {
  ShieldCheck,
  Droplets,
  Flame,
  Ban,
  Package,
  Sparkles,
  Check,
  ArrowRight,
  ClipboardCheck,
} from 'lucide-react';
import { HYGIENE_POINTS, PageRoute } from '../data/ghorerData';

interface FoodSafetyPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const FoodSafetyPage: React.FC<FoodSafetyPageProps> = ({ onNavigate }) => {
  const renderIcon = (icon: string) => {
    switch (icon) {
      case 'droplets':
        return <Droplets className="w-6 h-6 text-tertiary" />;
      case 'flame':
        return <Flame className="w-6 h-6 text-tertiary" />;
      case 'ban':
        return <Ban className="w-6 h-6 text-tertiary" />;
      case 'package':
        return <Package className="w-6 h-6 text-tertiary" />;
      case 'sparkles':
        return <Sparkles className="w-6 h-6 text-tertiary" />;
      default:
        return <Check className="w-6 h-6 text-tertiary" />;
    }
  };

  return (
    <div className="flex flex-col w-full">
      <section className="w-full bg-surface-container-low py-12 border-b border-outline-variant/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-tertiary flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>BSTI &amp; Ghorer Ranna Maternal Trust Standard</span>
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-on-surface">
              Our 7-Point Kitchen Hygiene &amp; Food Safety Promise
            </h1>
            <p className="text-base text-on-surface-variant leading-relaxed">
              Every home kitchen on Ghorer Ranna passes an unannounced 14-day field audit for
              filtered water, fresh single-use mustard oil, zero artificial tasting salt, and clean
              steel tiffin sanitization.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('explore-food')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-on-primary text-sm font-bold hover:bg-primary-container transition-colors self-start lg:self-auto cursor-pointer shrink-0"
          >
            <span>Order Verified Meals</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      <section className="w-full py-14 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HYGIENE_POINTS.map((point) => (
              <div
                key={point.title}
                className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/40 shadow-sm space-y-3"
              >
                <div className="w-12 h-12 rounded-xl bg-tertiary-fixed/40 flex items-center justify-center">
                  {renderIcon(point.icon)}
                </div>
                <h2 className="text-lg font-bold text-on-surface">{point.title}</h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {point.description}
                </p>
              </div>
            ))}
          </div>

          {/* 3-Step Bi-Weekly Field Audit Breakdown */}
          <div className="rounded-3xl bg-surface-container-low border border-outline-variant/40 p-6 sm:p-10 space-y-6">
            <div className="flex items-center gap-2.5 text-primary">
              <ClipboardCheck className="w-6 h-6" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-on-surface">
                Bi-Weekly Field Audit Checklist
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/30 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-tertiary">
                  01 · Water &amp; Wash Verification
                </span>
                <p className="text-on-surface-variant text-xs leading-relaxed">
                  TDS meter water testing at kitchen tap/RO filter plus verification of dedicated
                  raw vegetable soaking stations.
                </p>
              </div>
              <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/30 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                  02 · Pantry &amp; Oil Purity Check
                </span>
                <p className="text-on-surface-variant text-xs leading-relaxed">
                  Inspection of mustard oil bottles, spice storage seals, and strict zero-tolerance
                  check against tasting salt (MSG) or commercial food dye.
                </p>
              </div>
              <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/30 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  03 · Stainless Tiffin Sanitization
                </span>
                <p className="text-on-surface-variant text-xs leading-relaxed">
                  Hot-water sterilization check on returnable 3-tier stainless steel tiffin boxes
                  and sealed thermal rider dispatch bags.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
