import React, { useState } from 'react';
import { MapPin, ShieldCheck, Star, ArrowRight, ChefHat } from 'lucide-react';
import { HOME_CHEFS, PageRoute } from '../data/ghorerData';

interface HomeChefsPageProps {
  onFilterByChef: (chefId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

export const HomeChefsPage: React.FC<HomeChefsPageProps> = ({
  onFilterByChef,
  onNavigate,
}) => {
  const [selectedArea, setSelectedArea] = useState<'All' | string>('All');

  const filteredChefs = HOME_CHEFS.filter(
    (chef) => selectedArea === 'All' || chef.block.includes(selectedArea)
  );

  return (
    <div className="flex flex-col w-full">
      <section className="w-full bg-surface-container-low py-12 border-b border-outline-variant/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-secondary">
              Verified Neighborhood Kitchens · Dhaka
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-on-surface">
              Meet Our Star Home Chefs
            </h1>
            <p className="text-base text-on-surface-variant leading-relaxed">
              Every Ghorer Ranna kitchen is led by a verified local mother or culinary homemaker
              audited every 14 days for water purity, oil freshness, and kitchen cleanliness.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('become-a-home-chef')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-on-primary text-sm font-bold hover:bg-primary-container transition-colors self-start lg:self-auto cursor-pointer shrink-0"
          >
            <ChefHat className="w-4 h-4" />
            <span>Apply as a Home Chef</span>
          </button>
        </div>
      </section>

      <section className="w-full py-12 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center gap-2">
            {['All', 'Block B', 'Block C', 'Block D', 'Block F', 'Block I'].map((blk) => (
              <button
                key={blk}
                type="button"
                onClick={() => setSelectedArea(blk)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  selectedArea === blk
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container hover:bg-surface-container-high text-on-surface'
                }`}
              >
                {blk === 'All' ? 'All Bashundhara Blocks' : blk}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredChefs.map((chef) => (
              <article
                key={chef.id}
                className="bg-surface-container-lowest rounded-2xl border border-outline-variant/40 p-6 shadow-sm flex flex-col justify-between gap-5 hover:shadow-md transition-shadow"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3.5">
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
                      <div className="flex items-center gap-1.5">
                        <h2 className="text-base font-bold text-on-surface truncate">
                          {chef.name}
                        </h2>
                        <ShieldCheck className="w-4 h-4 text-tertiary shrink-0" />
                      </div>
                      <p className="text-xs text-on-surface-variant flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span className="truncate">{chef.block}</span>
                      </p>
                      <p className="text-xs font-semibold text-on-surface mt-1 flex items-center gap-1 tabular-nums">
                        <Star className="w-3.5 h-3.5 fill-secondary-container text-secondary-container" />
                        <span>{chef.rating.toFixed(1)}</span>
                        <span className="text-on-surface-variant font-normal">
                          ({chef.reviews} reviews)
                        </span>
                      </p>
                    </div>
                  </div>

                  <p className="text-xs font-semibold text-tertiary">{chef.tagline}</p>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{chef.bio}</p>

                  <div className="p-3 rounded-xl bg-surface-container-low space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Water Audit:</span>
                      <span className="font-bold text-tertiary">{chef.waterAudit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Kitchen Score:</span>
                      <span className="font-bold text-primary tabular-nums">{chef.cleanScore}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Specialties:</span>
                      <span className="font-semibold text-on-surface truncate max-w-[160px]">
                        {chef.specialties[0]}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-outline-variant/30 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-primary tabular-nums">
                    {chef.mealsLeftToday} Plates Left Today
                  </span>
                  <button
                    type="button"
                    onClick={() => onFilterByChef(chef.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container cursor-pointer"
                  >
                    <span>View Kitchen Menu</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
