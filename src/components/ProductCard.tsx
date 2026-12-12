import { useState } from 'react';
import { formatVnd, type LinenProduct } from '../data/collection';
import { SwatchFolioVisual } from './SwatchFolioVisual';

interface ProductCardProps {
  product: LinenProduct;
  onSelect: (product: LinenProduct, initialShadeIndex: number) => void;
  onQuickAdd: (product: LinenProduct, shadeName: string, size: string) => void;
}

export function ProductCard({ product, onSelect, onQuickAdd }: ProductCardProps) {
  const [activeShadeIdx, setActiveShadeIdx] = useState(0);
  const [imageError, setImageError] = useState(false);

  const activeShade = product.shades[activeShadeIdx] ?? product.shades[0];
  const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0];

  return (
    <article className="group flex flex-col">
      {/* 3:4 Media Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F2F1EE] border border-[#E3E2DD]">
        <button
          type="button"
          onClick={() => onSelect(product, activeShadeIdx)}
          className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1D2B24]"
          aria-label={`Xem chi tiết ${product.name}`}
        >
          {product.isSwatchFolio ? (
            <SwatchFolioVisual />
          ) : product.image && !imageError ? (
            <img
              src={product.image}
              alt={`${product.name} màu ${activeShade.name}`}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#ECEAE4] p-6 text-center">
              <span className="font-serif text-xl text-[#181917]">{product.name}</span>
              <span className="mt-1 text-xs text-[#575854]">{product.weaveType}</span>
            </div>
          )}
        </button>

        {/* Subtle Quick Add action */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onQuickAdd(product, activeShade.name, defaultSize);
          }}
          className="absolute right-3 bottom-3 min-h-[40px] bg-[#FAFAF8]/95 px-3.5 py-2 text-xs font-medium text-[#181917] border border-[#E3E2DD] backdrop-blur-sm transition-all duration-200 hover:bg-[#1D2B24] hover:text-[#FAFAF8] hover:border-[#1D2B24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2B24] whitespace-nowrap shrink-0"
          aria-label={`Thêm nhanh ${product.name} cỡ ${defaultSize} vào túi`}
        >
          + Thêm ({defaultSize})
        </button>
      </div>

      {/* Product Card Metadata */}
      <div className="mt-4 flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#575854]">
          <span className="truncate">
            {product.category}
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span className="tabular-nums">{product.gsm} GSM</span>
          </span>
          <span className="shrink-0 text-[#575854]">{product.availability}</span>
        </div>

        <div className="flex items-baseline justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelect(product, activeShadeIdx)}
            className="text-left text-base font-semibold text-[#181917] transition-colors hover:text-[#1D2B24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2B24]"
          >
            {product.name}
          </button>
          <span className="shrink-0 text-[15px] font-medium text-[#181917] tabular-nums">
            {formatVnd(product.price)}
          </span>
        </div>

        {/* Shade Swatch Selectors */}
        <div className="mt-1 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2" role="group" aria-label={`Các màu của ${product.name}`}>
            {product.shades.map((shade, idx) => {
              const selected = idx === activeShadeIdx;
              return (
                <button
                  key={shade.name}
                  type="button"
                  onClick={() => setActiveShadeIdx(idx)}
                  aria-label={`Chọn màu ${shade.name}`}
                  aria-pressed={selected}
                  className={`flex h-6 w-6 items-center justify-center rounded-full transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2B24] ${
                    selected ? 'ring-1 ring-[#181917] ring-offset-2 ring-offset-[#FAFAF8]' : 'hover:scale-110'
                  }`}
                >
                  <span
                    className="h-4 w-4 rounded-full border border-[#181917]/15"
                    style={{ backgroundColor: shade.hex }}
                  />
                </button>
              );
            })}
          </div>
          <span className="text-xs text-[#575854] truncate">{activeShade.name}</span>
        </div>
      </div>
    </article>
  );
}
