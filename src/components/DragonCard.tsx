import React, { useState } from 'react';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import { DragonSpec } from '../types/dragon';
import { CountryFlag } from './CountryFlag';
import { DragonAnatomySvg } from './DragonAnatomySvg';

interface DragonCardProps {
  dragon: DragonSpec;
  isCompared: boolean;
  canAddCompare: boolean;
  onToggleCompare: (id: string) => void;
  onSelectDetail: (dragon: DragonSpec) => void;
}

export const DragonCard: React.FC<DragonCardProps> = ({
  dragon,
  isCompared,
  canAddCompare,
  onToggleCompare,
  onSelectDetail,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group flex flex-col bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg overflow-hidden transition-colors duration-200 hover:border-[#9A3412]/50">
      {/* Visual Frame: Archival Lithograph Plate or Custom Anatomical SVG */}
      <button
        type="button"
        onClick={() => onSelectDetail(dragon)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#EBE6DF] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
        aria-label={`Xem hồ sơ chi tiết ${dragon.nameVi}`}
      >
        {dragon.imageUrl && !imgError ? (
          <>
            <img
              src={dragon.imageUrl}
              alt={`${dragon.nameVi} (${dragon.country})`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/55 via-transparent to-transparent pointer-events-none" />
            <span className="absolute bottom-3 left-4 text-[11px] font-mono tracking-wider text-[#FBF9F5]/95 uppercase">
              Minh họa · {dragon.catalogCode}
            </span>
          </>
        ) : (
          <DragonAnatomySvg dragon={dragon} compact />
        )}
      </button>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        {/* Quiet Unboxed Metadata Kicker (Zero-Pill Discipline) */}
        <div className="flex items-center justify-between gap-3 text-xs text-[#57534E]">
          <div className="flex items-center gap-2 min-w-0">
            <CountryFlag code={dragon.countryCode} country={dragon.country} className="w-5 h-3.5" />
            <span className="font-medium text-[#1C1917] truncate">{dragon.country}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{dragon.regionLabel}</span>
          </div>
          <span className="font-mono text-[11px] text-[#78716C] tabular-nums shrink-0">
            {dragon.catalogCode}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-2.5 font-serif text-2xl font-semibold tracking-tight text-[#1C1917] leading-snug">
          <button
            type="button"
            onClick={() => onSelectDetail(dragon)}
            className="text-left hover:text-[#9A3412] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
          >
            {dragon.nameVi}
          </button>
        </h3>
        <p className="text-xs font-serif italic text-[#78716C] mt-0.5">
          {dragon.nativeName} · {dragon.loreRank}
        </p>

        {/* 1. Kiểu dáng */}
        <div className="mt-4 pt-3.5 border-t border-[#E5DFD3]">
          <dt className="text-[11px] font-medium uppercase tracking-wider text-[#78716C]">
            Kiểu dáng · {dragon.styleLabel}
          </dt>
          <dd className="mt-1 text-sm text-[#292524] leading-relaxed line-clamp-2">
            {dragon.styleSummary}
          </dd>
        </div>

        {/* 2 & 3. Trọng lượng / Cân nặng & Kích cỡ */}
        <dl className="mt-4 pt-3.5 border-t border-[#E5DFD3] grid grid-cols-2 gap-4">
          <div>
            <dt className="text-[11px] font-medium uppercase tracking-wider text-[#78716C]">
              Trọng lượng / Cân nặng
            </dt>
            <dd className="mt-1 font-mono text-sm font-medium text-[#1C1917] tabular-nums">
              {dragon.weightDisplay}
              <span className="block text-[11px] text-[#57534E] font-normal">
                ({dragon.weightKgDisplay})
              </span>
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-medium uppercase tracking-wider text-[#78716C]">
              Kích cỡ tổng thể
            </dt>
            <dd className="mt-1 font-mono text-sm font-medium text-[#1C1917] tabular-nums">
              Dài {dragon.lengthM}
              <span className="block font-sans text-[11px] text-[#57534E] font-normal truncate">
                Cánh: {dragon.wingspanM}
              </span>
            </dd>
          </div>
        </dl>

        {/* 4. Sức mạnh */}
        <div className="mt-3.5 pt-3.5 border-t border-[#E5DFD3]">
          <div className="flex items-baseline justify-between gap-2">
            <dt className="text-[11px] font-medium uppercase tracking-wider text-[#78716C]">
              Sức mạnh
            </dt>
            <span className="text-xs font-medium text-[#9A3412]">
              {dragon.powerElementLabel}
            </span>
          </div>
          <dd className="mt-1 text-sm text-[#292524] leading-snug line-clamp-2">
            {dragon.powerHeadline}
          </dd>
        </div>

        {/* Actions */}
        <div className="mt-auto pt-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectDetail(dragon)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C1917] hover:text-[#9A3412] transition-colors whitespace-nowrap shrink-0 py-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
          >
            <span>Hồ sơ chi tiết</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onToggleCompare(dragon.id)}
            disabled={!isCompared && !canAddCompare}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412] ${
              isCompared
                ? 'bg-[#9A3412] text-[#FBF9F5] border-[#9A3412]'
                : canAddCompare
                  ? 'bg-transparent text-[#1C1917] border-[#D6CEBE] hover:border-[#1C1917]'
                  : 'bg-transparent text-[#A8A29E] border-[#E5DFD3] cursor-not-allowed'
            }`}
          >
            {isCompared ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Đang đối chiếu</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>Đối chiếu</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
