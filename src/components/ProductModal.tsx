import { useEffect, useState } from 'react';
import { X, ChevronDown, ChevronUp } from 'lucide-react';
import { formatVnd, type LinenProduct } from '../data/collection';
import { SwatchFolioVisual } from './SwatchFolioVisual';

interface ProductModalProps {
  product: LinenProduct | null;
  initialShadeIndex: number;
  onClose: () => void;
  onAddToBag: (product: LinenProduct, shadeName: string, size: string) => void;
}

export function ProductModal({
  product,
  initialShadeIndex,
  onClose,
  onAddToBag,
}: ProductModalProps) {
  const [selectedShadeIdx, setSelectedShadeIdx] = useState(initialShadeIndex);
  const [selectedSize, setSelectedSize] = useState('');
  const [showMeasurements, setShowMeasurements] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedShadeIdx(initialShadeIndex);
      setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
      setShowMeasurements(false);
      setImageError(false);
    }
  }, [product, initialShadeIndex]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeShade = product.shades[selectedShadeIdx] ?? product.shades[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181917]/45 p-4 sm:p-6 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto bg-[#FAFAF8] border border-[#E3E2DD] md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng chi tiết sản phẩm"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center bg-[#FAFAF8]/90 text-[#181917] border border-[#E3E2DD] transition-colors hover:bg-[#1D2B24] hover:text-[#FAFAF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2B24]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Left: Studio Image / Swatch Folio */}
        <div className="aspect-[3/4] w-full bg-[#F2F1EE] md:h-full md:aspect-auto">
          {product.isSwatchFolio ? (
            <SwatchFolioVisual />
          ) : product.image && !imageError ? (
            <img
              src={product.image}
              alt={`${product.name} màu ${activeShade.name}`}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full min-h-[360px] w-full flex-col items-center justify-center bg-[#ECEAE4] p-8 text-center">
              <span className="font-serif text-2xl text-[#181917]">{product.name}</span>
              <span className="mt-1 text-xs text-[#575854]">{product.weaveType}</span>
            </div>
          )}
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#575854]">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{product.weaveType}</span>
              <span aria-hidden="true">·</span>
              <span>{product.availability}</span>
            </div>

            <div className="mt-2 flex items-baseline justify-between gap-4">
              <h2
                id="pdp-modal-title"
                className="font-serif text-3xl font-medium tracking-tight text-[#181917]"
              >
                {product.name}
              </h2>
              <span className="text-lg font-medium text-[#181917] tabular-nums shrink-0">
                {formatVnd(product.price)}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#575854]">
              {product.description}
            </p>

            {/* Shade Selector */}
            <div className="mt-6 border-t border-[#E3E2DD] pt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#181917]">Màu sắc</span>
                <span className="text-[#575854]">{activeShade.name}</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {product.shades.map((shade, idx) => {
                  const selected = idx === selectedShadeIdx;
                  return (
                    <button
                      key={shade.name}
                      type="button"
                      onClick={() => setSelectedShadeIdx(idx)}
                      className={`flex min-h-[40px] items-center gap-2 px-3 py-1.5 text-xs border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2B24] whitespace-nowrap shrink-0 ${
                        selected
                          ? 'border-[#181917] bg-[#F2F1EE] text-[#181917] font-medium'
                          : 'border-[#E3E2DD] bg-transparent text-[#575854] hover:border-[#181917]/40'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-[#181917]/15"
                        style={{ backgroundColor: shade.hex }}
                      />
                      <span>{shade.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#181917]">Kích cỡ</span>
                <button
                  type="button"
                  onClick={() => setShowMeasurements((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-[#575854] underline underline-offset-4 hover:text-[#181917] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2B24]"
                >
                  <span>Bảng thông số chi tiết</span>
                  {showMeasurements ? (
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const selected = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-h-[40px] min-w-[48px] px-3.5 py-2 text-xs font-medium border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2B24] whitespace-nowrap shrink-0 ${
                        selected
                          ? 'border-[#1D2B24] bg-[#1D2B24] text-[#FAFAF8]'
                          : 'border-[#E3E2DD] bg-[#FAFAF8] text-[#181917] hover:border-[#181917]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {showMeasurements && (
                <div className="mt-4 overflow-x-auto border border-[#E3E2DD] bg-[#F2F1EE]">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E3E2DD] text-[#575854]">
                        <th className="px-3 py-2 font-medium">Size</th>
                        <th className="px-3 py-2 font-medium">Ngực</th>
                        <th className="px-3 py-2 font-medium">Eo</th>
                        <th className="px-3 py-2 font-medium">Dài</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E3E2DD] tabular-nums text-[#181917]">
                      {product.measurements.map((row) => (
                        <tr key={row.size}>
                          <td className="px-3 py-2 font-medium">{row.size}</td>
                          <td className="px-3 py-2">{row.chest}</td>
                          <td className="px-3 py-2">{row.waist}</td>
                          <td className="px-3 py-2">{row.length}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Fit & Care */}
            <div className="mt-5 space-y-2 border-t border-[#E3E2DD] pt-4 text-xs text-[#575854]">
              <p>
                <span className="font-medium text-[#181917]">Phom dáng:</span> {product.fitNotes}
              </p>
              <p>
                <span className="font-medium text-[#181917]">Bảo quản:</span> {product.careSummary}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4">
            <button
              type="button"
              onClick={() => {
                onAddToBag(product, activeShade.name, selectedSize || product.sizes[0]);
                onClose();
              }}
              className="min-h-[44px] w-full bg-[#1D2B24] px-6 py-3 text-sm font-medium text-[#FAFAF8] transition-colors duration-200 hover:bg-[#141F19] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2B24]"
            >
              Thêm vào túi — {formatVnd(product.price)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
