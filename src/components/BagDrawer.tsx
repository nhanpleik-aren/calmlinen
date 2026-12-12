import { useEffect, useState } from 'react';
import { Minus, Plus, Trash2, X, Check } from 'lucide-react';
import { formatVnd, type LinenProduct } from '../data/collection';
import { SwatchFolioVisual } from './SwatchFolioVisual';

export interface BagItem {
  key: string;
  product: LinenProduct;
  shadeName: string;
  size: string;
  quantity: number;
}

interface BagDrawerProps {
  isOpen: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

const FREE_SHIPPING_THRESHOLD = 2500000;
const SHIPPING_FEE = 45000;

export function BagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: BagDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [orderNumber, setOrderNumber] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [customerNote, setCustomerNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('cod');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && items.length > 0 && step === 'confirmed') {
      setStep('bag');
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingCost = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shippingCost;
  const amountRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !shippingAddress.trim()) {
      setFormError('Vui lòng điền đầy đủ họ tên, số điện thoại và địa chỉ giao hàng.');
      return;
    }
    setFormError('');
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setOrderNumber(`CL-${randomCode}`);
    onClearBag();
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#181917]/40 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Túi mua sắm"
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-[#FAFAF8] border-l border-[#E3E2DD]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E3E2DD] px-6 py-4">
          <h2 className="font-serif text-2xl font-medium text-[#181917]">
            {step === 'bag' && 'Túi mua sắm'}
            {step === 'checkout' && 'Thông tin giao hàng'}
            {step === 'confirmed' && 'Đặt hàng thành công'}
          </h2>
          <button
            type="button"
            onClick={() => {
              if (step === 'confirmed') setStep('bag');
              onClose();
            }}
            aria-label="Đóng túi mua sắm"
            className="flex h-10 w-10 items-center justify-center text-[#181917] transition-colors hover:bg-[#F2F1EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2B24]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        {step === 'confirmed' ? (
          <div className="flex flex-1 flex-col justify-between p-6">
            <div className="border border-[#E3E2DD] bg-[#F2F1EE] p-6">
              <div className="flex h-10 w-10 items-center justify-center bg-[#1D2B24] text-[#FAFAF8]">
                <Check className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs text-[#575854] tabular-nums">
                Đơn hàng #{orderNumber} đã xác nhận — Calm Linen đang chuẩn bị
              </p>
              <h3 className="mt-1 font-serif text-2xl font-medium text-[#181917]">
                Cảm ơn {customerName}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#575854]">
                Các thiết kế linen đang được ủi hơi và đóng gói trong túi vải mộc tại Calm Linen (04 Nguyễn Khuyến, P.Bình Thạnh, Tp. HCM). Ms.Hường Hilary (Tel: 867246772) sẽ liên hệ xác nhận qua số {customerPhone}.
              </p>
              <div className="mt-5 border-t border-[#E3E2DD] pt-4 text-xs text-[#575854] space-y-1">
                <p>
                  <span className="font-medium text-[#181917]">Địa chỉ giao hàng:</span> {shippingAddress}
                </p>
                <p>
                  <span className="font-medium text-[#181917]">Hình thức thanh toán:</span>{' '}
                  {paymentMethod === 'cod' ? 'Thanh toán khi nhận hàng (COD)' : 'Chuyển khoản / Thẻ'}
                </p>
                {customerNote && (
                  <p>
                    <span className="font-medium text-[#181917]">Ghi chú:</span> {customerNote}
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setStep('bag');
                onClose();
              }}
              className="min-h-[44px] w-full bg-[#1D2B24] px-6 py-3 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#141F19]"
            >
              Tiếp tục xem bộ sưu tập
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <p className="font-serif text-2xl text-[#181917]">Túi đồ đang trống</p>
            <p className="mt-2 max-w-xs text-sm text-[#575854]">
              Khám phá các thiết kế linen may đo, sơ mi thoáng nhẹ và bộ mẫu vải của Calm Linen.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 min-h-[44px] bg-[#1D2B24] px-6 py-2.5 text-xs font-medium text-[#FAFAF8] transition-colors hover:bg-[#141F19]"
            >
              Xem bộ sưu tập
            </button>
          </div>
        ) : step === 'bag' ? (
          <>
            {/* Free Shipping Progress */}
            <div className="border-b border-[#E3E2DD] bg-[#F2F1EE] px-6 py-3.5">
              <p className="text-xs text-[#575854] tabular-nums">
                {amountRemaining === 0
                  ? 'Đơn hàng đã đủ điều kiện miễn phí giao hàng nhanh.'
                  : `Mua thêm ${formatVnd(amountRemaining)} để được miễn phí giao hàng nhanh.`}
              </p>
              <div className="mt-2 h-1 w-full bg-[#E3E2DD]">
                <div
                  className="h-full bg-[#1D2B24] transition-all duration-300"
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>

            {/* Item List */}
            <div className="flex-1 divide-y divide-[#E3E2DD] overflow-y-auto px-6">
              {items.map((item) => (
                <div key={item.key} className="flex gap-4 py-5">
                  <div className="h-24 w-18 shrink-0 overflow-hidden border border-[#E3E2DD] bg-[#F2F1EE]">
                    {item.product.isSwatchFolio ? (
                      <div className="h-full w-full scale-[0.45] origin-top-left">
                        <div className="h-[222%] w-[222%]">
                          <SwatchFolioVisual />
                        </div>
                      </div>
                    ) : item.product.image ? (
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-medium text-[#181917]">
                          {item.product.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#575854]">
                          {item.shadeName}
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          Size {item.size}
                        </p>
                      </div>
                      <span className="text-sm font-medium text-[#181917] tabular-nums shrink-0">
                        {formatVnd(item.product.price * item.quantity)}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#E3E2DD]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          aria-label={`Giảm số lượng ${item.product.name}`}
                          className="flex h-8 w-8 items-center justify-center text-[#575854] hover:bg-[#F2F1EE] hover:text-[#181917]"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="px-2.5 text-xs font-medium text-[#181917] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          aria-label={`Tăng số lượng ${item.product.name}`}
                          className="flex h-8 w-8 items-center justify-center text-[#575854] hover:bg-[#F2F1EE] hover:text-[#181917]"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Xóa ${item.product.name}`}
                        className="inline-flex items-center gap-1 text-xs text-[#575854] hover:text-[#181917]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Xóa</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="border-t border-[#E3E2DD] bg-[#FAFAF8] p-6">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-[#575854]">
                  <span>Tạm tính</span>
                  <span className="tabular-nums">{formatVnd(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#575854]">
                  <span>Phí giao hàng</span>
                  <span className="tabular-nums">
                    {shippingCost === 0 ? 'Miễn phí' : formatVnd(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#E3E2DD] pt-2.5 text-base font-medium text-[#181917]">
                  <span>Tổng cộng</span>
                  <span className="tabular-nums">{formatVnd(total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-5 min-h-[44px] w-full bg-[#1D2B24] px-6 py-3 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#141F19]"
              >
                Tiến hành đặt hàng
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={handleCheckoutSubmit} className="flex flex-1 flex-col justify-between overflow-y-auto p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#E3E2DD] pb-3 text-xs text-[#575854]">
                <span>{items.reduce((acc, i) => acc + i.quantity, 0)} sản phẩm</span>
                <span className="font-medium text-[#181917] tabular-nums">
                  Tổng: {formatVnd(total)}
                </span>
              </div>

              <div>
                <label htmlFor="checkout-name" className="block text-xs font-medium text-[#181917]">
                  Họ và tên người nhận
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Nguyễn Minh Thư"
                  className="mt-1.5 min-h-[42px] w-full border border-[#E3E2DD] bg-[#FAFAF8] px-3 py-2 text-sm text-[#181917] placeholder:text-[#575854]/60 focus:border-[#1D2B24] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block text-xs font-medium text-[#181917]">
                  Số điện thoại liên hệ
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="090xxxxxxx"
                  className="mt-1.5 min-h-[42px] w-full border border-[#E3E2DD] bg-[#FAFAF8] px-3 py-2 text-sm text-[#181917] placeholder:text-[#575854]/60 focus:border-[#1D2B24] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-address" className="block text-xs font-medium text-[#181917]">
                  Địa chỉ nhận hàng
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="04 Nguyễn Khuyến, P.Bình Thạnh, Tp. HCM"
                  className="mt-1.5 min-h-[42px] w-full border border-[#E3E2DD] bg-[#FAFAF8] px-3 py-2 text-sm text-[#181917] placeholder:text-[#575854]/60 focus:border-[#1D2B24] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-note" className="block text-xs font-medium text-[#181917]">
                  Ghi chú số đo / lên lai (không bắt buộc)
                </label>
                <input
                  id="checkout-note"
                  type="text"
                  value={customerNote}
                  onChange={(e) => setCustomerNote(e.target.value)}
                  placeholder="Ví dụ: Giao giờ hành chính hoặc chỉnh dài quần"
                  className="mt-1.5 min-h-[42px] w-full border border-[#E3E2DD] bg-[#FAFAF8] px-3 py-2 text-sm text-[#181917] placeholder:text-[#575854]/60 focus:border-[#1D2B24] focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <span className="block text-xs font-medium text-[#181917]">Hình thức thanh toán</span>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`min-h-[40px] border px-3 py-2 text-xs font-medium transition-colors ${
                      paymentMethod === 'cod'
                        ? 'border-[#1D2B24] bg-[#1D2B24] text-[#FAFAF8]'
                        : 'border-[#E3E2DD] bg-[#FAFAF8] text-[#181917]'
                    }`}
                  >
                    Thanh toán COD
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`min-h-[40px] border px-3 py-2 text-xs font-medium transition-colors ${
                      paymentMethod === 'card'
                        ? 'border-[#1D2B24] bg-[#1D2B24] text-[#FAFAF8]'
                        : 'border-[#E3E2DD] bg-[#FAFAF8] text-[#181917]'
                    }`}
                  >
                    Chuyển khoản / Thẻ
                  </button>
                </div>
              </div>

              {formError && (
                <p className="text-xs text-red-700" role="alert">
                  {formError}
                </p>
              )}
            </div>

            <div className="mt-6 space-y-2.5 border-t border-[#E3E2DD] pt-4">
              <button
                type="submit"
                className="min-h-[44px] w-full bg-[#1D2B24] px-6 py-3 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#141F19]"
              >
                Xác nhận đặt hàng — {formatVnd(total)}
              </button>
              <button
                type="button"
                onClick={() => setStep('bag')}
                className="min-h-[40px] w-full border border-[#E3E2DD] px-6 py-2 text-xs font-medium text-[#575854] hover:text-[#181917]"
              >
                Quay lại túi đồ
              </button>
            </div>
          </form>
        )}
      </aside>
    </div>
  );
}
