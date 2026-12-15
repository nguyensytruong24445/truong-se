import React from 'react';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import { DragonSpec } from '../types/dragon';
import { CountryFlag } from './CountryFlag';

interface DragonTableProps {
  dragons: DragonSpec[];
  compareIds: string[];
  onToggleCompare: (id: string) => void;
  onSelectDetail: (dragon: DragonSpec) => void;
}

export const DragonTable: React.FC<DragonTableProps> = ({
  dragons,
  compareIds,
  onToggleCompare,
  onSelectDetail,
}) => {
  return (
    <div className="bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[980px]">
          <thead>
            <tr className="border-b border-[#D6CEBE] bg-[#EBE6DF]/60 text-[11px] font-medium uppercase tracking-wider text-[#57534E]">
              <th className="py-3.5 px-4 whitespace-nowrap">Loài rồng</th>
              <th className="py-3.5 px-4 whitespace-nowrap">Quốc gia</th>
              <th className="py-3.5 px-4">Kiểu dáng</th>
              <th className="py-3.5 px-4 whitespace-nowrap text-right">Trọng lượng / Cân nặng</th>
              <th className="py-3.5 px-4 whitespace-nowrap">Kích cỡ</th>
              <th className="py-3.5 px-4">Sức mạnh đặc trưng</th>
              <th className="py-3.5 px-4 whitespace-nowrap text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5DFD3] text-sm">
            {dragons.map((d) => {
              const isCompared = compareIds.includes(d.id);
              const canAdd = compareIds.length < 3;

              return (
                <tr key={d.id} className="hover:bg-[#EBE6DF]/35 transition-colors duration-150">
                  <td className="py-4 px-4 align-top">
                    <button
                      type="button"
                      onClick={() => onSelectDetail(d)}
                      className="font-serif text-base font-semibold text-[#1C1917] hover:text-[#9A3412] transition-colors text-left"
                    >
                      {d.nameVi}
                    </button>
                    <div className="text-xs font-serif italic text-[#78716C] mt-0.5">
                      {d.nativeName}
                    </div>
                  </td>

                  <td className="py-4 px-4 align-top whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <CountryFlag code={d.countryCode} country={d.country} className="w-5 h-3.5" />
                      <span className="font-medium text-[#1C1917]">{d.country}</span>
                    </div>
                    <div className="text-xs text-[#78716C] mt-0.5">{d.regionLabel}</div>
                  </td>

                  <td className="py-4 px-4 align-top max-w-[240px]">
                    <div className="font-medium text-[#292524]">{d.styleLabel}</div>
                    <div className="text-xs text-[#57534E] mt-0.5">{d.limbsAndWings}</div>
                  </td>

                  <td className="py-4 px-4 align-top text-right whitespace-nowrap font-mono text-xs tabular-nums">
                    <div className="font-medium text-[#1C1917]">{d.weightDisplay}</div>
                    <div className="text-[#78716C] mt-0.5">{d.weightKgDisplay}</div>
                  </td>

                  <td className="py-4 px-4 align-top whitespace-nowrap font-mono text-xs text-[#292524] tabular-nums">
                    <div>Dài: {d.lengthM}</div>
                    <div className="text-[#78716C] mt-0.5">Cánh: {d.wingspanM}</div>
                  </td>

                  <td className="py-4 px-4 align-top max-w-[250px]">
                    <div className="text-xs font-medium text-[#9A3412]">{d.powerElementLabel}</div>
                    <div className="text-xs text-[#292524] mt-0.5 line-clamp-2">
                      {d.powerHeadline}
                    </div>
                  </td>

                  <td className="py-4 px-4 align-top text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onToggleCompare(d.id)}
                        disabled={!isCompared && !canAdd}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 ${
                          isCompared
                            ? 'bg-[#9A3412] text-[#FBF9F5] border-[#9A3412]'
                            : canAdd
                              ? 'text-[#1C1917] border-[#D6CEBE] hover:border-[#1C1917]'
                              : 'text-[#A8A29E] border-[#E5DFD3] cursor-not-allowed'
                        }`}
                      >
                        {isCompared ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                        <span>{isCompared ? 'Đã chọn' : 'Đối chiếu'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectDetail(d)}
                        aria-label={`Xem chi tiết ${d.nameVi}`}
                        className="p-1.5 text-[#57534E] hover:text-[#1C1917] border border-transparent hover:border-[#D6CEBE] rounded transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
