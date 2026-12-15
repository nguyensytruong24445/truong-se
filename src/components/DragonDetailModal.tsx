import React, { useEffect, useState } from 'react';
import { Check, Plus, X } from 'lucide-react';
import { DragonSpec } from '../types/dragon';
import { CountryFlag } from './CountryFlag';
import { DragonAnatomySvg } from './DragonAnatomySvg';

interface DragonDetailModalProps {
  dragon: DragonSpec | null;
  isCompared: boolean;
  canAddCompare: boolean;
  onToggleCompare: (id: string) => void;
  onClose: () => void;
}

export const DragonDetailModal: React.FC<DragonDetailModalProps> = ({
  dragon,
  isCompared,
  canAddCompare,
  onToggleCompare,
  onClose,
}) => {
  const [viewMode, setViewMode] = useState<'plate' | 'anatomy'>('plate');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (dragon) {
      setViewMode(dragon.imageUrl ? 'plate' : 'anatomy');
      setImgError(false);
    }
  }, [dragon]);

  useEffect(() => {
    if (!dragon) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dragon, onClose]);

  if (!dragon) return null;

  const showPlate = Boolean(dragon.imageUrl) && !imgError && viewMode === 'plate';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C1917]/65 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dragon-detail-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#D6CEBE]">
          <div className="flex items-center gap-3 min-w-0">
            <CountryFlag code={dragon.countryCode} country={dragon.country} className="w-6 h-4" />
            <span className="text-xs font-mono text-[#57534E] truncate">
              {dragon.catalogCode} · {dragon.country} · {dragon.eraOrTradition}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hồ sơ"
            className="p-2 text-[#57534E] hover:text-[#1C1917] rounded-md hover:bg-[#EBE6DF] transition-colors focus-visible:outline-2 focus-visible:outline-[#9A3412]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {/* Header Block */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E5DFD3]">
            <div>
              <h2
                id="dragon-detail-title"
                className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917]"
              >
                {dragon.nameVi}
              </h2>
              <p className="mt-1 text-sm text-[#57534E]">
                <span className="font-serif italic">{dragon.nativeName}</span> · {dragon.loreRank} · {dragon.regionLabel}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {dragon.imageUrl && !imgError && (
                <div className="inline-flex p-1 bg-[#EBE6DF] rounded-md">
                  <button
                    type="button"
                    onClick={() => setViewMode('plate')}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                      viewMode === 'plate'
                        ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    Tranh minh họa
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('anatomy')}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                      viewMode === 'anatomy'
                        ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    Tỷ lệ kích thước
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => onToggleCompare(dragon.id)}
                disabled={!isCompared && !canAddCompare}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                  isCompared
                    ? 'bg-[#9A3412] text-[#FBF9F5] border-[#9A3412]'
                    : canAddCompare
                      ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917] hover:bg-[#292524]'
                      : 'bg-transparent text-[#A8A29E] border-[#D6CEBE] cursor-not-allowed'
                }`}
              >
                {isCompared ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{isCompared ? 'Đang đối chiếu' : 'Thêm vào so sánh'}</span>
              </button>
            </div>
          </div>

          {/* Primary Visual Viewer */}
          <div className="mt-6 aspect-[16/9] w-full overflow-hidden rounded-md border border-[#D6CEBE] bg-[#EBE6DF]">
            {showPlate ? (
              <img
                src={dragon.imageUrl}
                alt={`Minh họa ${dragon.nameVi}`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <DragonAnatomySvg dragon={dragon} />
            )}
          </div>
          <p className="mt-2 text-xs font-serif italic text-[#57534E]">
            Hồ sơ {dragon.catalogCode} — {showPlate ? `Tranh tư liệu truyền thống của ${dragon.nameVi} (${dragon.country})` : `Sơ đồ đối chiếu kích thước và kiểu dáng ${dragon.nameVi} so với chiều cao người 1.75 m`}.
          </p>

          {/* Core Attributes Highlight Strip */}
          <dl className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-6 py-5 border-y border-[#D6CEBE]">
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-wider text-[#78716C]">
                Quốc gia sở hữu
              </dt>
              <dd className="mt-1.5 flex items-center gap-2 font-medium text-[#1C1917]">
                <CountryFlag code={dragon.countryCode} country={dragon.country} className="w-5 h-3.5" />
                <span>{dragon.country}</span>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-wider text-[#78716C]">
                Trọng lượng / Cân nặng
              </dt>
              <dd className="mt-1.5 font-mono text-base font-medium text-[#1C1917] tabular-nums">
                {dragon.weightDisplay}
                <span className="block text-xs text-[#57534E] font-normal">
                  {dragon.weightKgDisplay}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-wider text-[#78716C]">
                Kích cỡ (Dài · Cánh · Cao)
              </dt>
              <dd className="mt-1.5 font-mono text-base font-medium text-[#1C1917] tabular-nums">
                {dragon.lengthM}
                <span className="block font-sans text-xs text-[#57534E] font-normal">
                  Sải cánh: {dragon.wingspanM}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-wider text-[#78716C]">
                Hệ nguyên tố sức mạnh
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-[#9A3412]">
                {dragon.powerElementLabel}
                <span className="block text-xs text-[#57534E] font-normal">
                  {dragon.loreRank}
                </span>
              </dd>
            </div>
          </dl>

          {/* Style & Power Prose */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-6">
              <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                Kiểu dáng &amp; Cấu trúc giải phẫu
              </h3>
              <p className="mt-3 text-[15px] text-[#292524] leading-relaxed">
                {dragon.styleDetails}
              </p>
              <dl className="mt-5 pt-4 border-t border-[#E5DFD3] space-y-2.5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#78716C]">Phân loại kiểu dáng</dt>
                  <dd className="font-medium text-[#1C1917] text-right">{dragon.styleLabel}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#78716C]">Chi &amp; Cánh</dt>
                  <dd className="font-medium text-[#1C1917] text-right">{dragon.limbsAndWings}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#78716C]">Đầu &amp; Mào sừng</dt>
                  <dd className="font-medium text-[#1C1917] text-right">{dragon.headAndCrest}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#78716C]">Chiều cao trung bình</dt>
                  <dd className="font-mono text-[#1C1917] text-right tabular-nums">{dragon.heightM}</dd>
                </div>
              </dl>
            </div>

            <div className="md:col-span-6">
              <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                Sức mạnh &amp; Năng lực thần thoại
              </h3>
              <p className="mt-3 text-[15px] text-[#292524] leading-relaxed">
                {dragon.powerDetails}
              </p>
              <dl className="mt-5 pt-4 border-t border-[#E5DFD3] divide-y divide-[#E5DFD3] text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#78716C] shrink-0">Năng lực chủ đạo</dt>
                  <dd className="font-medium text-[#9A3412] text-right">{dragon.primaryAbility}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#78716C] shrink-0">Đặc tính phòng vệ</dt>
                  <dd className="text-[#1C1917] text-right">{dragon.defenseTrait}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#78716C] shrink-0">Nguồn gốc truyền thuyết</dt>
                  <dd className="text-[#1C1917] text-right">{dragon.eraOrTradition}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
