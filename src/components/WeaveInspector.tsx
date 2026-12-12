import { useState } from 'react';
import { WEAVE_SPECS, type WeaveSpec } from '../data/collection';

interface WeaveInspectorProps {
  onFilterByGsm: (gsm: number) => void;
}

function WeaveGeometrySvg({ structure }: { structure: WeaveSpec['structure'] }) {
  const threads = [0, 1, 2, 3, 4, 5];

  return (
    <svg
      viewBox="0 0 240 240"
      className="h-full w-full max-w-[260px]"
      role="img"
      aria-label={`Sơ đồ cấu trúc sợi dệt linen ${structure}`}
    >
      <rect x="0" y="0" width="240" height="240" fill="#ECEAE4" />
      {threads.map((row) =>
        threads.map((col) => {
          const x = 24 + col * 32;
          const y = 24 + row * 32;
          const isOver =
            structure === 'twill'
              ? (row + col) % 4 < 2
              : (row + col) % 2 === 0;
          const strokeWidth = structure === 'voile' ? 10 : structure === 'plain' ? 14 : 17;
          const warpColor = isOver ? '#CFC5B4' : '#B7AD9B';
          const weftColor = isOver ? '#DCD5C7' : '#EFECE6';

          return (
            <g key={`${row}-${col}`}>
              <rect
                x={x}
                y={y + (28 - strokeWidth) / 2}
                width="28"
                height={strokeWidth}
                fill={weftColor}
                stroke="#181917"
                strokeOpacity="0.14"
                strokeWidth="0.75"
              />
              {isOver && (
                <rect
                  x={x + (28 - strokeWidth) / 2}
                  y={y}
                  width={strokeWidth}
                  height="28"
                  fill={warpColor}
                  stroke="#181917"
                  strokeOpacity="0.18"
                  strokeWidth="0.75"
                />
              )}
            </g>
          );
        })
      )}
    </svg>
  );
}

export function WeaveInspector({ onFilterByGsm }: WeaveInspectorProps) {
  const [selectedGsm, setSelectedGsm] = useState<number>(195);
  const activeSpec = WEAVE_SPECS.find((w) => w.gsm === selectedGsm) ?? WEAVE_SPECS[1];

  return (
    <section id="weave" className="border-t border-[#E3E2DD] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs text-[#575854]">
              Tiêu chuẩn dệt Calm Linen · 100% Sợi Lanh Tự Nhiên
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#181917] sm:text-4xl [text-wrap:balance]">
              Ba định lượng dệt tối ưu cho độ thoáng khí và phom dáng
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap gap-1 bg-[#F2F1EE] p-1 border border-[#E3E2DD]"
            role="tablist"
            aria-label="Chọn định lượng vải linen"
          >
            {WEAVE_SPECS.map((spec) => {
              const active = spec.gsm === selectedGsm;
              return (
                <button
                  key={spec.gsm}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGsm(spec.gsm)}
                  className={`min-h-[40px] px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2B24] ${
                    active
                      ? 'bg-[#1D2B24] text-[#FAFAF8]'
                      : 'text-[#575854] hover:text-[#181917]'
                  }`}
                >
                  {spec.gsm} GSM
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch border border-[#E3E2DD] bg-[#F2F1EE] lg:grid-cols-12">
          <div className="flex flex-col items-center justify-center border-b border-[#E3E2DD] p-8 sm:p-12 lg:col-span-5 lg:border-r lg:border-b-0">
            <WeaveGeometrySvg structure={activeSpec.structure} />
            <p className="mt-5 text-xs text-[#575854] tabular-nums">
              Cấu trúc dệt ·{' '}
              {activeSpec.structure === 'twill'
                ? 'Dệt chéo 2/2'
                : activeSpec.structure === 'plain'
                ? 'Dệt trơn 1/1 cân bằng'
                : 'Dệt thưa 1/1 thoáng khí'}
            </p>
          </div>

          <div className="flex flex-col justify-between bg-[#FAFAF8] p-6 sm:p-10 lg:col-span-7">
            <div>
              <p className="text-xs text-[#575854]">{activeSpec.subtitle}</p>
              <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#181917] sm:text-3xl">
                {activeSpec.label}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#575854]">
                {activeSpec.description}
              </p>

              <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-[#E3E2DD] pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-[#575854]">Chiều dài sợi</dt>
                  <dd className="mt-1 text-sm font-medium text-[#181917] tabular-nums">
                    {activeSpec.fiberLength}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#575854]">Độ thoáng khí</dt>
                  <dd className="mt-1 text-sm font-medium text-[#181917] tabular-nums">
                    {activeSpec.breathability}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#575854]">Độ rủ bề mặt</dt>
                  <dd className="mt-1 text-sm font-medium text-[#181917]">
                    {activeSpec.drapeProfile}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#575854]">Thời tiết phù hợp</dt>
                  <dd className="mt-1 text-sm font-medium text-[#181917]">
                    {activeSpec.seasonality}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E3E2DD] pt-6">
              <p className="text-xs text-[#575854]">{activeSpec.washingNote}</p>
              <button
                type="button"
                onClick={() => onFilterByGsm(activeSpec.gsm)}
                className="min-h-[40px] border border-[#181917] px-4 py-2 text-xs font-medium text-[#181917] transition-colors hover:bg-[#1D2B24] hover:border-[#1D2B24] hover:text-[#FAFAF8] whitespace-nowrap shrink-0"
              >
                Xem thiết kế {activeSpec.gsm} GSM
              </button>
            </div>
          </div>
        </div>

        {/* Care & Longevity Strip */}
        <div id="care" className="mt-16 grid grid-cols-1 gap-8 border-t border-[#E3E2DD] pt-12 md:grid-cols-3">
          <div>
            <p className="text-xs text-[#575854] tabular-nums">01. Giặt nhẹ</p>
            <h3 className="mt-2 font-serif text-xl font-medium text-[#181917]">
              Giặt nước lạnh ở 30°C
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#575854]">
              Sợi lanh tự nhiên trở nên mềm mại hơn trong nước mát. Tránh chất tẩy mạnh làm phai sắc độ nhuộm khoáng tự nhiên.
            </p>
          </div>
          <div>
            <p className="text-xs text-[#575854] tabular-nums">02. Phơi mát</p>
            <h3 className="mt-2 font-serif text-xl font-medium text-[#181917]">
              Phơi tự nhiên trong bóng râm
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#575854]">
              Giũ nhẹ trang phục khi còn ẩm và treo trên móc gỗ bản rộng để nếp vải tự phẳng mà không cần sấy nhiệt cao.
            </p>
          </div>
          <div>
            <p className="text-xs text-[#575854] tabular-nums">03. Ủi hơi nước</p>
            <h3 className="mt-2 font-serif text-xl font-medium text-[#181917]">
              Ủi khi vải còn hơi ẩm
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#575854]">
              Giữ nét nhăn tự nhiên cho trang phục thường ngày, hoặc dùng bàn ủi hơi nước để tạo đường ly sắc nét cho blazer và quần tây.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
