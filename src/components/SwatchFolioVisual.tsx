const SWATCHES = [
  { name: 'Trắng Muối Biển', gsm: '195 GSM', hex: '#F2F0EB', border: '#DDDAD2', textDark: true },
  { name: 'Be Cát', gsm: '195 GSM', hex: '#E4DEC9', border: '#CEC6AE', textDark: true },
  { name: 'Lanh Mộc', gsm: '245 GSM', hex: '#CFC5B4', border: '#B7AC99', textDark: true },
  { name: 'Rêu Than', gsm: '155 GSM', hex: '#4E5246', border: '#3E4238', textDark: false },
  { name: 'Nâu Đá Slate', gsm: '245 GSM', hex: '#433E3B', border: '#332F2D', textDark: false },
];

export function SwatchFolioVisual() {
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between bg-[#ECEAE4] p-6 sm:p-8 select-none"
      aria-label="Năm mảnh mẫu vải linen Calm Linen gồm Trắng Muối Biển, Be Cát, Lanh Mộc, Rêu Than và Nâu Đá Slate"
    >
      <div className="flex items-baseline justify-between border-b border-[#D9D6CE] pb-3">
        <span className="font-serif text-lg tracking-wide text-[#181917]">
          Lưu Trữ Vải Calm Linen
        </span>
        <span className="text-xs text-[#575854] tabular-nums">5 Mẫu Vải</span>
      </div>

      <div className="my-auto grid grid-cols-1 gap-2.5 py-4">
        {SWATCHES.map((swatch, idx) => (
          <div
            key={swatch.name}
            className="flex items-center justify-between px-3.5 py-2.5 transition-transform duration-200 group-hover:translate-x-0.5"
            style={{
              backgroundColor: swatch.hex,
              border: `1px solid ${swatch.border}`,
              backgroundImage:
                'repeating-linear-gradient(0deg, rgba(24,25,23,0.03) 0px, rgba(24,25,23,0.03) 1px, transparent 1px, transparent 3px), repeating-linear-gradient(90deg, rgba(24,25,23,0.03) 0px, rgba(24,25,23,0.03) 1px, transparent 1px, transparent 3px)',
            }}
          >
            <div className="flex items-center gap-3">
              <span
                className={`text-xs tabular-nums ${
                  swatch.textDark ? 'text-[#575854]' : 'text-[#D8D6CF]'
                }`}
              >
                0{idx + 1}
              </span>
              <span
                className={`text-xs font-medium ${
                  swatch.textDark ? 'text-[#181917]' : 'text-[#FAFAF8]'
                }`}
              >
                {swatch.name}
              </span>
            </div>
            <span
              className={`text-xs tabular-nums ${
                swatch.textDark ? 'text-[#575854]' : 'text-[#D8D6CF]'
              }`}
            >
              {swatch.gsm}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-[#D9D6CE] pt-3 text-xs text-[#575854]">
        <span>100% Sợi Lanh Tự Nhiên</span>
        <span className="tabular-nums">10 × 10 cm</span>
      </div>
    </div>
  );
}
