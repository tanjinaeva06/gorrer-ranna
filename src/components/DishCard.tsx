import React, { useState } from 'react';
import { Heart, ShoppingBag, Star, Clock, ShieldCheck, Minus, Plus } from 'lucide-react';
import { Dish } from '../data/ghorerData';
import { DishVisual } from './DishVisual';

interface DishCardProps {
  dish: Dish;
  onAddToCart: (dish: Dish, quantity: number) => void;
  onChefClick?: (chefId: string) => void;
  isFavorite: boolean;
  onToggleFavorite: (dishId: string) => void;
  showStepper?: boolean;
}

export const DishCard: React.FC<DishCardProps> = ({
  dish,
  onAddToCart,
  onChefClick,
  isFavorite,
  onToggleFavorite,
  showStepper = false,
}) => {
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(dish, showStepper ? qty : 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article className="bg-surface-container-lowest rounded-2xl border border-outline-variant/40 overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col group">
      {/* Visual Area */}
      <div className="relative w-full h-48 overflow-hidden bg-surface-container">
        <DishVisual dish={dish} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent pointer-events-none" />

        <button
          type="button"
          onClick={() => onToggleFavorite(dish.id)}
          aria-label={isFavorite ? `Remove ${dish.title} from favorites` : `Save ${dish.title} to favorites`}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-lowest/90 backdrop-blur text-on-surface flex items-center justify-center hover:text-primary transition-colors cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-primary"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${isFavorite ? 'fill-primary text-primary' : 'text-on-surface-variant'}`}
          />
        </button>

        <div className="absolute bottom-2.5 left-3 right-3 flex items-center gap-1.5 text-white text-xs font-medium">
          <Clock className="w-3.5 h-3.5 text-secondary-fixed shrink-0" />
          <span className="truncate">{dish.cutoffLabel}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          {/* Clean Unboxed Metadata Line */}
          <div className="flex items-center justify-between gap-2 text-xs text-on-surface-variant mb-1.5">
            <span className="font-semibold text-tertiary flex items-center gap-1 truncate">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{dish.kicker}</span>
            </span>
            <span className="flex items-center gap-1 font-semibold text-on-surface shrink-0 tabular-nums">
              <Star className="w-3.5 h-3.5 fill-secondary-container text-secondary-container" />
              {dish.rating.toFixed(1)}
              <span className="text-on-surface-variant font-normal">({dish.reviewCount})</span>
            </span>
          </div>

          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-base font-bold text-on-surface leading-snug group-hover:text-primary transition-colors">
              {dish.title}
            </h3>
            <span className="text-lg font-bold text-primary tabular-nums shrink-0">
              ৳{dish.price}
            </span>
          </div>

          <p className="text-xs font-medium text-secondary mt-0.5">{dish.bengaliTitle}</p>

          <p className="text-xs text-on-surface-variant line-clamp-2 mt-1.5 leading-relaxed">
            {dish.description}
          </p>
        </div>

        <div className="flex flex-col gap-2.5 pt-2 border-t border-outline-variant/30">
          {/* Cook Attribution Row */}
          <div className="flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={() => onChefClick?.(dish.chefId)}
              className="flex items-center gap-2 text-left hover:text-primary transition-colors cursor-pointer min-w-0"
            >
              <span className="w-6 h-6 rounded-full bg-secondary-fixed text-primary font-bold text-xs flex items-center justify-center shrink-0">
                {dish.chefInitial}
              </span>
              <span className="font-semibold text-on-surface truncate hover:underline">
                {dish.chefName}
              </span>
            </button>
            <span className="text-on-surface-variant shrink-0">{dish.distance}</span>
          </div>

          {/* Action Row */}
          <div className="flex items-center gap-2">
            {showStepper && (
              <div className="flex items-center bg-surface-container rounded-lg p-0.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-8 h-8 flex items-center justify-center rounded-md bg-surface-container-lowest text-on-surface hover:text-primary transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-7 text-center text-sm font-bold tabular-nums text-on-surface">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(15, q + 1))}
                  aria-label="Increase quantity"
                  className="w-8 h-8 flex items-center justify-center rounded-md bg-surface-container-lowest text-on-surface hover:text-primary transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={handleAdd}
              className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
                justAdded
                  ? 'bg-tertiary text-on-tertiary'
                  : 'bg-primary text-on-primary hover:bg-primary-container'
              }`}
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>{justAdded ? 'Added to Tiffin' : showStepper ? 'Add to Tiffin' : 'Add to Meal'}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
