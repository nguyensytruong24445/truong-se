import React from 'react';
import { Trash2 } from 'lucide-react';
import { DragonSpec } from '../types/dragon';
import { CountryFlag } from './CountryFlag';
import { DragonAnatomySvg } from './DragonAnatomySvg';

interface ComparisonSectionProps {
  allDragons: DragonSpec[];
  compareIds: string[];
  onRemoveCompare: (id: string) => void;
  onAddCompare: (id: string) => void;
  onClearCompare: () => void;
}

export const ComparisonSection: React.FC<ComparisonSectionProps> = ({
  allDragons,
  compareIds,
  onRemoveCompare,
  onAddCompare,
  onClearCompare,
}) => {
  const selected = compareIds
    .map((id) => allDragons.find((d) => d.id === id))
    .filter((d): d is DragonSpec => Boolean(d));

  const availableToAdd = allDragons.filter((d) => !compareIds.includes(d.id));
  const maxLengthRef = 90;
  const maxWeightRef = 180;

  return (
    <section id="so-sanh" className="py-16 border-t border-[#D6CEBE]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-widest text-[#9A3412]">
            Đối chiếu trực tiếp
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917] text-balance">
            So sánh kiểu dáng, cân nặng, kích cỡ &amp; sức mạnh
          </h2>
          <p className="mt-2.5 text-[15px] text-[#57534E] leading-relaxed">
            Chọn tối đa 3 loài rồng để đặt cạnh nhau và quan sát sự khác biệt giữa các nền văn hóa Đông – Tây.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {selected.length < 3 && (
            <select
              aria-label="Thêm loài rồng vào bảng so sánh"
              value=""
              onChange={(e) => {
                if (e.target.value) onAddCompare(e.target.value);
              }}
              className="px-3 py-2 text-xs font-medium bg-[#FBF9F5] text-[#1C1917] border border-[#D6CEBE] rounded-md focus-visible:outline-2 focus-visible:outline-[#9A3412]"
            >
              <option value="">+ Thêm loài rồng để so sánh...</option>
              {availableToAdd.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.nameVi} ({d.country})
                </option>
              ))}
            </select>
          )}
          {selected.length > 0 && (
            <button
              type="button"
              onClick={onClearCompare}
              className="px-3.5 py-2 text-xs font-medium text-[#57534E] hover:text-[#1C1917] border border-[#D6CEBE] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              Xóa danh sách
            </button>
          )}
        </div>
      </div>

      {selected.length === 0 ? (
        <div className="mt-8 p-10 bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg text-center">
          <p className="font-serif text-xl text-[#1C1917]">
            Chưa có loài rồng nào được chọn để đối chiếu
          </p>
          <p className="mt-1.5 text-sm text-[#57534E]">
            Nhấn “Đối chiếu” trên bất kỳ hồ sơ nào phía trên hoặc chọn nhanh hai đại diện Đông – Tây bên dưới.
          </p>
          <button
            type="button"
            onClick={() => {
              onAddCompare('vietnam-ly-tran');
              onAddCompare('uk-red-dragon');
            }}
            className="mt-5 px-4 py-2 text-xs font-medium bg-[#1C1917] text-[#FBF9F5] rounded-md hover:bg-[#292524] transition-colors whitespace-nowrap shrink-0"
          >
            Đối chiếu mẫu: Rồng Việt Nam vs Rồng Đỏ Xứ Wales
          </button>
        </div>
      ) : (
        <div className="mt-8 bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse min-w-[720px] table-fixed">
              <thead>
                <tr className="border-b border-[#D6CEBE]">
                  <th className="w-48 py-4 px-5 text-left text-xs font-medium uppercase tracking-wider text-[#78716C] align-bottom">
                    Tiêu chí đối chiếu
                  </th>
                  {selected.map((d) => (
                    <th key={d.id} className="py-4 px-5 text-left align-top">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2 text-xs font-normal text-[#57534E]">
                            <CountryFlag code={d.countryCode} country={d.country} className="w-5 h-3.5" />
                            <span>{d.country}</span>
                          </div>
                          <div className="mt-1.5 font-serif text-xl font-semibold text-[#1C1917]">
                            {d.nameVi}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveCompare(d.id)}
                          aria-label={`Bỏ ${d.nameVi} khỏi so sánh`}
                          className="p-1.5 text-[#78716C] hover:text-[#9A3412] rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DFD3] text-sm">
                {/* Silhouette row */}
                <tr>
                  <td className="py-4 px-5 text-xs font-medium uppercase tracking-wider text-[#78716C] align-middle">
                    Sơ đồ kiểu dáng
                  </td>
                  {selected.map((d) => (
                    <td key={d.id} className="py-4 px-5 align-top">
                      <div className="h-44 border border-[#D6CEBE] rounded overflow-hidden">
                        <DragonAnatomySvg dragon={d} compact />
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Style */}
                <tr>
                  <td className="py-4 px-5 text-xs font-medium uppercase tracking-wider text-[#78716C] align-top">
                    Kiểu dáng &amp; Chi
                  </td>
                  {selected.map((d) => (
                    <td key={d.id} className="py-4 px-5 align-top text-[#292524]">
                      <div className="font-medium text-[#1C1917]">{d.styleLabel}</div>
                      <div className="mt-1 text-xs text-[#57534E]">{d.limbsAndWings}</div>
                    </td>
                  ))}
                </tr>

                {/* Weight */}
                <tr>
                  <td className="py-4 px-5 text-xs font-medium uppercase tracking-wider text-[#78716C] align-top">
                    Trọng lượng / Cân nặng
                  </td>
                  {selected.map((d) => {
                    const pct = Math.min(100, Math.max(6, Math.round((d.weightMaxTons / maxWeightRef) * 100)));
                    return (
                      <td key={d.id} className="py-4 px-5 align-top">
                        <div className="font-mono font-medium text-[#1C1917] tabular-nums">
                          {d.weightDisplay}
                        </div>
                        <div className="text-xs font-mono text-[#78716C] tabular-nums mt-0.5">
                          ({d.weightKgDisplay})
                        </div>
                        <div className="mt-2 h-1.5 w-full bg-[#EBE6DF] rounded-full overflow-hidden">
                          <div className="h-full bg-[#9A3412]" style={{ width: `${pct}%` }} />
                        </div>
                      </td>
                    );
                  })}
                </tr>

                {/* Size */}
                <tr>
                  <td className="py-4 px-5 text-xs font-medium uppercase tracking-wider text-[#78716C] align-top">
                    Kích cỡ
                  </td>
                  {selected.map((d) => {
                    const pct = Math.min(100, Math.max(8, Math.round((d.lengthNumericM / maxLengthRef) * 100)));
                    return (
                      <td key={d.id} className="py-4 px-5 align-top font-mono text-xs text-[#292524] tabular-nums">
                        <div className="text-sm font-medium text-[#1C1917]">Dài {d.lengthM}</div>
                        <div className="mt-0.5 text-[#57534E]">Sải cánh: {d.wingspanM}</div>
                        <div className="mt-0.5 text-[#57534E]">Cao: {d.heightM}</div>
                        <div className="mt-2 h-1.5 w-full bg-[#EBE6DF] rounded-full overflow-hidden">
                          <div className="h-full bg-[#1C1917]" style={{ width: `${pct}%` }} />
                        </div>
                      </td>
                    );
                  })}
                </tr>

                {/* Power */}
                <tr>
                  <td className="py-4 px-5 text-xs font-medium uppercase tracking-wider text-[#78716C] align-top">
                    Sức mạnh
                  </td>
                  {selected.map((d) => (
                    <td key={d.id} className="py-4 px-5 align-top">
                      <div className="font-medium text-[#9A3412]">{d.powerElementLabel}</div>
                      <div className="mt-1 text-xs text-[#292524] leading-relaxed">
                        {d.primaryAbility}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Defense */}
                <tr>
                  <td className="py-4 px-5 text-xs font-medium uppercase tracking-wider text-[#78716C] align-top">
                    Phòng vệ &amp; Giáp vảy
                  </td>
                  {selected.map((d) => (
                    <td key={d.id} className="py-4 px-5 align-top text-xs text-[#292524] leading-relaxed">
                      {d.defenseTrait}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};
