import React, { useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { DISHES, HOME_CHEFS, Dish } from '../data/ghorerData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectDish: (dish: Dish) => void;
  onSearchSubmit: (query: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectDish,
  onSearchSubmit,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const matchingDishes = DISHES.filter(
    (d) =>
      !q ||
      d.title.toLowerCase().includes(q) ||
      d.bengaliTitle.includes(q) ||
      d.ingredients.toLowerCase().includes(q) ||
      d.chefName.toLowerCase().includes(q)
  ).slice(0, 5);

  const matchingChefs = HOME_CHEFS.filter(
    (c) =>
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.specialties.some((s) => s.toLowerCase().includes(q))
  ).slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-on-surface/50 backdrop-blur-xs">
      <div className="w-full max-w-2xl bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/40 overflow-hidden">
        <div className="p-4 border-b border-outline-variant/40 flex items-center gap-3">
          <Search className="w-5 h-5 text-primary shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                onSearchSubmit(query);
                onClose();
              }
            }}
            placeholder="Search Morog Polao, Rui Macher Jhol, Bhorta, Dim Bhuna, or Chef..."
            className="flex-1 bg-transparent text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 rounded-lg hover:bg-surface-container flex items-center justify-center text-on-surface-variant cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-4 max-h-[70vh] overflow-y-auto">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
              Fresh Dishes Today
            </p>
            <div className="space-y-1.5">
              {matchingDishes.map((dish) => (
                <div
                  key={dish.id}
                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-surface-container-low transition-colors"
                >
                  <div className="min-w-0 pr-3">
                    <p className="text-sm font-bold text-on-surface truncate">{dish.title}</p>
                    <p className="text-xs text-on-surface-variant truncate">
                      {dish.chefName} · ৳{dish.price}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectDish(dish);
                      onClose();
                    }}
                    className="px-3 py-1.5 rounded-lg bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container transition-colors shrink-0 cursor-pointer"
                  >
                    Add ৳{dish.price}
                  </button>
                </div>
              ))}
              {matchingDishes.length === 0 && (
                <p className="text-sm text-on-surface-variant py-2">
                  No dishes matched &ldquo;{query}&rdquo;. Try searching &ldquo;Rui&rdquo;,
                  &ldquo;Bhorta&rdquo;, or &ldquo;Dim&rdquo;.
                </p>
              )}
            </div>
          </div>

          {matchingChefs.length > 0 && (
            <div className="pt-2 border-t border-outline-variant/30">
              <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
                Home Kitchens
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {matchingChefs.map((chef) => (
                  <button
                    key={chef.id}
                    type="button"
                    onClick={() => {
                      onSearchSubmit(chef.name);
                      onClose();
                    }}
                    className="p-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-left transition-colors cursor-pointer"
                  >
                    <p className="text-xs font-bold text-on-surface truncate">{chef.name}</p>
                    <p className="text-[11px] text-on-surface-variant truncate">{chef.block}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              onSearchSubmit(query);
              onClose();
            }}
            className="w-full py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>Browse Full Food Marketplace</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
