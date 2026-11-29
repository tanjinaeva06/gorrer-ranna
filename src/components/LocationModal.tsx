import React from 'react';
import { MapPin, X, Check } from 'lucide-react';
import { DHAKA_NEIGHBORHOODS } from '../data/ghorerData';

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedNeighborhood: string;
  onSelectNeighborhood: (area: string) => void;
}

export const LocationModal: React.FC<LocationModalProps> = ({
  isOpen,
  onClose,
  selectedNeighborhood,
  onSelectNeighborhood,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-on-surface/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/40 overflow-hidden">
        <div className="p-5 border-b border-outline-variant/40 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            <h3 className="font-display text-lg font-bold text-on-surface">
              Select Dhaka Delivery Hub
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close neighborhood selector"
            className="w-8 h-8 rounded-lg hover:bg-surface-container flex items-center justify-center text-on-surface-variant cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-2 max-h-[65vh] overflow-y-auto">
          {DHAKA_NEIGHBORHOODS.map((area) => {
            const active = selectedNeighborhood === area;
            return (
              <button
                key={area}
                type="button"
                onClick={() => {
                  onSelectNeighborhood(area);
                  onClose();
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-low hover:bg-surface-container text-on-surface'
                }`}
              >
                <span>{area}</span>
                {active && <Check className="w-4 h-4" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
