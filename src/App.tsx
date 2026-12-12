import { useEffect, useMemo, useState } from 'react';
import { Search, X, ArrowDownUp } from 'lucide-react';
import {
  HERO_CAMPAIGN_IMAGE,
  LINEN_PRODUCTS,
  type GarmentCategory,
  type LinenProduct,
} from './data/collection';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { BagDrawer, type BagItem } from './components/BagDrawer';
import { WeaveInspector } from './components/WeaveInspector';

const BAG_STORAGE_KEY = 'calm_linen_bag_v1';
const CATEGORIES: GarmentCategory[] = ['Tất cả', 'May đo', 'Đầm linen', 'Áo sơ mi', 'Mẫu vải'];
type SortOption = 'featured' | 'price-asc' | 'price-desc';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<GarmentCategory>('Tất cả');
  const [selectedGsmFilter, setSelectedGsmFilter] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [heroImageError, setHeroImageError] = useState(false);

  const [activeProduct, setActiveProduct] = useState<{
    product: LinenProduct;
    shadeIndex: number;
  } | null>(null);

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [bagNotice, setBagNotice] = useState<string | null>(null);

  const [bagItems, setBagItems] = useState<BagItem[]>(() => {
    try {
      const saved = localStorage.getItem(BAG_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors in restricted sandboxes
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage errors
    }
  }, [bagItems]);

  useEffect(() => {
    if (!bagNotice) return;
    const timer = window.setTimeout(() => setBagNotice(null), 2600);
    return () => window.clearTimeout(timer);
  }, [bagNotice]);

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = LINEN_PRODUCTS.filter((item) => {
      if (selectedCategory !== 'Tất cả' && item.category !== selectedCategory) {
        return false;
      }
      if (selectedGsmFilter !== null && item.gsm !== selectedGsmFilter) {
        return false;
      }
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.weaveType.toLowerCase().includes(query) ||
        item.shades.some((s) => s.name.toLowerCase().includes(query))
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, selectedGsmFilter, searchQuery, sortBy]);

  const handleAddToBag = (product: LinenProduct, shadeName: string, size: string) => {
    const key = `${product.id}__${shadeName}__${size}`;
    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { key, product, shadeName, size, quantity: 1 }];
    });
    setBagNotice(`Đã thêm ${product.name} (${shadeName}, ${size}) vào túi`);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleFilterByGsm = (gsm: number) => {
    setSelectedCategory('Tất cả');
    setSelectedGsmFilter(gsm);
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  };

  const resetCatalogFilters = () => {
    setSelectedCategory('Tất cả');
    setSelectedGsmFilter(null);
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#181917]">
      {/* Top Bar Contract: Exactly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-[#E3E2DD] bg-[#FAFAF8]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 sm:px-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-serif text-2xl font-semibold tracking-[0.08em] text-[#181917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D2B24]"
          >
            Calm Linen
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-7 text-sm text-[#575854]"
          >
            <a
              href="#collection"
              className="hover:text-[#181917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Bộ sưu tập
            </a>
            <a
              href="#weave"
              className="hover:text-[#181917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Chất liệu & Dệt
            </a>
            <a
              href="#care"
              className="hover:text-[#181917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Bảo quản
            </a>
            <a
              href="#contact"
              className="hover:text-[#181917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Liên hệ
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              className="min-h-[40px] bg-[#1D2B24] px-4 py-2 text-xs font-medium text-[#FAFAF8] transition-colors duration-200 hover:bg-[#141F19] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2B24] whitespace-nowrap shrink-0 tabular-nums"
            >
              Túi đồ ({totalBagCount})
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Section 1: Storefront Hero */}
        <section className="mx-auto max-w-[1200px] px-6 pt-10 pb-14 sm:px-8 lg:pt-14 lg:pb-20">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-between py-2 lg:col-span-5">
              <div>
                <p className="text-xs text-[#575854]">
                  Calm Linen · 04 Nguyễn Khuyến, P.Bình Thạnh, Tp. HCM
                </p>
                <h1 className="mt-4 font-serif text-[clamp(2.5rem,4.2vw,3.75rem)] leading-[1.08] font-medium tracking-tight text-[#181917] [text-wrap:balance]">
                  Linen tinh giản, dệt cho sự thoáng nhẹ và an nhiên.
                </h1>
                <p className="mt-5 max-w-md text-base leading-relaxed text-[#575854]">
                  Trang phục linen may đo không lót, áo sơ mi thoáng mát và đầm xếp ly từ sợi lanh dài tự nhiên, xử lý mềm mịn ngay từ lần mặc đầu tiên.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <a
                    href="#collection"
                    className="inline-flex min-h-[44px] items-center justify-center bg-[#1D2B24] px-6 py-3 text-sm font-medium text-[#FAFAF8] transition-colors duration-200 hover:bg-[#141F19] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2B24] whitespace-nowrap shrink-0"
                  >
                    Khám phá bộ sưu tập
                  </a>
                  <a
                    href="#weave"
                    className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#181917] underline underline-offset-4 transition-colors hover:text-[#575854] whitespace-nowrap shrink-0"
                  >
                    Tìm hiểu định lượng vải
                  </a>
                </div>
              </div>

              <div className="mt-10 border-t border-[#E3E2DD] pt-5 text-xs text-[#575854]">
                <p>
                  Miễn phí giao hàng đơn từ 2.500.000 ₫ · Tư vấn trực tiếp: 867246772 - Ms.Hường Hilary
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="aspect-[16/9] w-full overflow-hidden border border-[#E3E2DD] bg-[#F2F1EE] lg:h-full lg:aspect-auto">
                {!heroImageError ? (
                  <img
                    src={HERO_CAMPAIGN_IMAGE}
                    alt="Bộ sưu tập Calm Linen với áo blazer lanh mộc và quần ống rộng trong sân nắng"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[340px] w-full flex-col items-center justify-center bg-[#ECEAE4] p-8 text-center">
                    <span className="font-serif text-3xl text-[#181917]">Calm Linen</span>
                    <span className="mt-2 text-sm text-[#575854]">
                      Bộ sưu tập Thời trang Linen
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Full-width 4-column Provenance Strip */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-b border-[#E3E2DD] py-6 md:grid-cols-4">
            <div>
              <p className="text-xs text-[#575854]">Tiêu chuẩn sợi</p>
              <p className="mt-1 text-sm font-medium text-[#181917]">100% Sợi Lanh Tự Nhiên</p>
            </div>
            <div>
              <p className="text-xs text-[#575854]">Định lượng dệt</p>
              <p className="mt-1 text-sm font-medium text-[#181917] tabular-nums">155 – 245 GSM</p>
            </div>
            <div>
              <p className="text-xs text-[#575854]">Xử lý bề mặt</p>
              <p className="mt-1 text-sm font-medium text-[#181917]">Wash Enzyme Mềm Mại</p>
            </div>
            <div>
              <p className="text-xs text-[#575854]">Hoàn thiện may đo</p>
              <p className="mt-1 text-sm font-medium text-[#181917]">Đường may bọc viền tinh tế</p>
            </div>
          </div>
        </section>

        {/* Section 2: Featured Collection */}
        <section id="collection" className="mx-auto max-w-[1200px] px-6 py-14 sm:px-8 lg:py-20">
          <div className="flex flex-col gap-6 border-b border-[#E3E2DD] pb-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs text-[#575854]">Thiết kế theo mùa</p>
                <h2 className="mt-1 font-serif text-3xl font-medium tracking-tight text-[#181917] sm:text-4xl">
                  Bộ Sưu Tập Linen
                </h2>
              </div>
              <p className="text-xs text-[#575854] tabular-nums">
                Hiển thị {filteredProducts.length} trên {LINEN_PRODUCTS.length} thiết kế
              </p>
            </div>

            {/* Interactive Filter & Search Toolbar */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <div
                  className="inline-flex flex-wrap gap-1 bg-[#F2F1EE] p-1 border border-[#E3E2DD]"
                  role="group"
                  aria-label="Lọc theo danh mục sản phẩm"
                >
                  {CATEGORIES.map((category) => {
                    const active = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        aria-pressed={active}
                        className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2B24] ${
                          active
                            ? 'bg-[#FAFAF8] text-[#181917] border border-[#E3E2DD]'
                            : 'text-[#575854] hover:text-[#181917] border border-transparent'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                {selectedGsmFilter !== null && (
                  <button
                    type="button"
                    onClick={() => setSelectedGsmFilter(null)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#1D2B24] bg-[#1D2B24] px-3 py-1.5 text-xs font-medium text-[#FAFAF8] whitespace-nowrap shrink-0 tabular-nums"
                  >
                    <span>Chỉ lọc {selectedGsmFilter} GSM</span>
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex-1 sm:w-64">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#575854]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm tên áo, màu sắc hoặc GSM"
                    aria-label="Tìm kiếm thiết kế linen"
                    className="min-h-[40px] w-full border border-[#E3E2DD] bg-[#FAFAF8] py-2 pr-8 pl-9 text-xs text-[#181917] placeholder:text-[#575854]/70 focus:border-[#1D2B24] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Xóa từ khóa tìm kiếm"
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#575854] hover:text-[#181917]"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div className="relative flex items-center">
                  <ArrowDownUp
                    className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#575854]"
                    aria-hidden="true"
                  />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="Sắp xếp sản phẩm"
                    className="min-h-[40px] appearance-none border border-[#E3E2DD] bg-[#FAFAF8] py-2 pr-8 pl-9 text-xs font-medium text-[#181917] focus:border-[#1D2B24] focus:outline-none"
                  >
                    <option value="featured">Sắp xếp: Nổi bật</option>
                    <option value="price-asc">Giá: Thấp đến Cao</option>
                    <option value="price-desc">Giá: Cao đến Thấp</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* 3-Column Desktop / 2-Column Tablet Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={(item, shadeIndex) =>
                    setActiveProduct({ product: item, shadeIndex })
                  }
                  onQuickAdd={handleAddToBag}
                />
              ))}
            </div>
          ) : (
            <div className="mt-12 border border-[#E3E2DD] bg-[#F2F1EE] px-6 py-16 text-center">
              <p className="font-serif text-2xl text-[#181917]">
                Không tìm thấy sản phẩm phù hợp
              </p>
              <p className="mt-2 text-sm text-[#575854]">
                Hãy thử xóa từ khóa tìm kiếm hoặc chọn lại tất cả danh mục linen.
              </p>
              <button
                type="button"
                onClick={resetCatalogFilters}
                className="mt-6 min-h-[40px] bg-[#1D2B24] px-5 py-2 text-xs font-medium text-[#FAFAF8] transition-colors hover:bg-[#141F19]"
              >
                Đặt lại bộ lọc
              </button>
            </div>
          )}
        </section>

        {/* Section 3: Interactive Weave & Care Craftsmanship */}
        <WeaveInspector onFilterByGsm={handleFilterByGsm} />
      </main>

      {/* Section 4: Quiet Showroom Footer */}
      <footer id="contact" className="border-t border-[#E3E2DD] bg-[#F2F1EE] py-14">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-serif text-2xl font-semibold tracking-[0.08em] text-[#181917]">
                Calm Linen
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#575854]">
                Thời trang linen may đo số lượng nhỏ, chú trọng sự thoáng mát và vẻ đẹp bền vững. Càng mặc lâu, thớ vải càng mềm mại và dịu êm trên làn da.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-medium text-[#181917]">Điều hướng</p>
              <ul className="mt-3 space-y-2.5 text-sm text-[#575854]">
                <li>
                  <a href="#collection" className="hover:text-[#181917]">
                    Bộ sưu tập
                  </a>
                </li>
                <li>
                  <a href="#weave" className="hover:text-[#181917]">
                    Chất liệu & Dệt
                  </a>
                </li>
                <li>
                  <a href="#care" className="hover:text-[#181917]">
                    Hướng dẫn bảo quản
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setIsBagOpen(true)}
                    className="hover:text-[#181917]"
                  >
                    Túi đồ ({totalBagCount})
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-medium text-[#181917]">Cửa hàng & Liên hệ</p>
              <div className="mt-3 space-y-1.5 text-sm text-[#575854]">
                <p>Add: 04 Nguyễn Khuyến, P.Bình Thạnh, Tp. HCM</p>
                <p>
                  Tel:{' '}
                  <a
                    href="tel:867246772"
                    className="font-medium text-[#181917] underline underline-offset-4 hover:text-[#1D2B24] tabular-nums"
                  >
                    867246772
                  </a>{' '}
                  - Ms.Hường Hilary
                </p>
                <p>Hỗ trợ chỉnh sửa độ dài tay áo & lai quần miễn phí</p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-[#E3E2DD] pt-6 text-xs text-[#575854] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Calm Linen. Đã đăng ký bản quyền.</p>
            <p>04 Nguyễn Khuyến, P.Bình Thạnh, Tp. HCM · Tel: 867246772 - Ms.Hường Hilary</p>
          </div>
        </div>
      </footer>

      {/* Subtle Add-to-Bag Notification */}
      {bagNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-6 bottom-6 z-40 flex items-center gap-4 border border-[#1D2B24] bg-[#FAFAF8] px-4 py-3 text-xs text-[#181917] shadow-sm"
        >
          <span>{bagNotice}</span>
          <button
            type="button"
            onClick={() => {
              setBagNotice(null);
              setIsBagOpen(true);
            }}
            className="font-semibold text-[#1D2B24] underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Xem túi đồ
          </button>
        </div>
      )}

      {/* Product Detail Modal */}
      <ProductModal
        product={activeProduct?.product ?? null}
        initialShadeIndex={activeProduct?.shadeIndex ?? 0}
        onClose={() => setActiveProduct(null)}
        onAddToBag={handleAddToBag}
      />

      {/* Slide-over Shopping Bag & Express Checkout */}
      <BagDrawer
        isOpen={isBagOpen}
        items={bagItems}
        onClose={() => setIsBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBagItems([])}
      />
    </div>
  );
}
