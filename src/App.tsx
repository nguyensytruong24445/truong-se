import { useMemo, useState } from 'react';
import { LayoutGrid, RotateCcw, Search, Table as TableIcon } from 'lucide-react';
import { DRAGONS_DATA, HERO_DRAGON_IMAGE } from './data/dragons';
import { DragonSpec, PowerElement, WeightCategory } from './types/dragon';
import { DragonCard } from './components/DragonCard';
import { DragonTable } from './components/DragonTable';
import { DragonDetailModal } from './components/DragonDetailModal';
import { ComparisonSection } from './components/ComparisonSection';
import { TaxonomySection } from './components/TaxonomySection';
import { DragonAnatomySvg } from './components/DragonAnatomySvg';

type ElementFilter = 'all' | PowerElement;
type WeightFilter = 'all' | WeightCategory;
type SortOption = 'default' | 'weight-desc' | 'weight-asc' | 'length-desc' | 'country-asc';
type ViewMode = 'grid' | 'table';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState<string>('all');
  const [elementFilter, setElementFilter] = useState<ElementFilter>('all');
  const [weightFilter, setWeightFilter] = useState<WeightFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedDragon, setSelectedDragon] = useState<DragonSpec | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>(['vietnam-ly-tran', 'uk-red-dragon']);
  const [heroImgError, setHeroImgError] = useState(false);

  const uniqueCountries = useMemo(() => {
    return Array.from(new Set(DRAGONS_DATA.map((d) => d.country))).sort((a, b) =>
      a.localeCompare(b, 'vi')
    );
  }, []);

  const filteredDragons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matched = DRAGONS_DATA.filter((d) => {
      if (countryFilter !== 'all' && d.country !== countryFilter) {
        return false;
      }
      if (elementFilter !== 'all' && d.powerElement !== elementFilter) {
        return false;
      }
      if (weightFilter !== 'all' && d.weightCategory !== weightFilter) {
        return false;
      }
      if (q) {
        const haystack = [
          d.nameVi,
          d.nativeName,
          d.country,
          d.styleLabel,
          d.styleSummary,
          d.powerElementLabel,
          d.powerHeadline,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...matched];
    switch (sortBy) {
      case 'weight-desc':
        sorted.sort((a, b) => b.weightAvgKg - a.weightAvgKg);
        break;
      case 'weight-asc':
        sorted.sort((a, b) => a.weightAvgKg - b.weightAvgKg);
        break;
      case 'length-desc':
        sorted.sort((a, b) => b.lengthNumericM - a.lengthNumericM);
        break;
      case 'country-asc':
        sorted.sort((a, b) => a.country.localeCompare(b.country, 'vi'));
        break;
      default:
        break;
    }
    return sorted;
  }, [searchQuery, countryFilter, elementFilter, weightFilter, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    countryFilter !== 'all' ||
    elementFilter !== 'all' ||
    weightFilter !== 'all' ||
    sortBy !== 'default';

  const resetFilters = () => {
    setSearchQuery('');
    setCountryFilter('all');
    setElementFilter('all');
    setWeightFilter('all');
    setSortBy('default');
  };

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleAddCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id) || prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EE] text-[#1C1917]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="border-b border-[#D6CEBE] bg-[#F7F4EE]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#tong-quan"
            className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A3412]"
          >
            Thư Viện Long Học Thế Giới
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
          >
            <a
              href="#tong-quan"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Tổng quan
            </a>
            <a
              href="#danh-muc"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Danh mục rồng
            </a>
            <a
              href="#so-sanh"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              So sánh thông số
            </a>
            <a
              href="#phan-loai"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Phân loại học
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <a
              href="#so-sanh"
              className="px-4 py-2 text-xs font-medium text-[#FBF9F5] bg-[#9A3412] rounded-md hover:bg-[#7C2D12] transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
            >
              Đối chiếu ({compareIds.length}/3)
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="tong-quan" className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-[#9A3412]">
                  Biên niên thần thoại &amp; Sinh thái học so sánh
                </p>
                <h1 className="mt-4 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-semibold tracking-tight leading-[1.12] text-[#1C1917] text-balance">
                  Danh mục các loài rồng tiêu biểu của các quốc gia
                </h1>
                <p className="mt-5 text-base text-[#44403C] leading-relaxed max-w-xl">
                  Tổng hợp 12 hình tượng rồng đặc trưng từ Việt Nam, Trung Quốc, Nhật Bản, Anh, Mexico, Na Uy đến Nga và Ấn Độ. Tra cứu chi tiết kiểu dáng giải phẫu, trọng lượng, cân nặng quy đổi, kích cỡ chiều dài – sải cánh và sức mạnh đặc trưng.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#danh-muc"
                  className="px-5 py-2.5 text-sm font-medium bg-[#1C1917] text-[#FBF9F5] rounded-md hover:bg-[#292524] transition-colors whitespace-nowrap shrink-0"
                >
                  Khám phá 12 loài rồng
                </a>
                <a
                  href="#so-sanh"
                  className="px-5 py-2.5 text-sm font-medium text-[#1C1917] border border-[#D6CEBE] rounded-md hover:border-[#1C1917] transition-colors whitespace-nowrap shrink-0"
                >
                  Mở bảng đối chiếu
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col">
              <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] rounded-lg overflow-hidden border border-[#D6CEBE] bg-[#EBE6DF]">
                {!heroImgError ? (
                  <img
                    src={HERO_DRAGON_IMAGE}
                    alt="Tranh minh họa Rồng phương Đông bay trên đỉnh núi sương mù lúc bình minh"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full lg:h-full object-cover scale-[1.09]"
                  />
                ) : (
                  <DragonAnatomySvg dragon={DRAGONS_DATA[0]} />
                )}
              </div>
              <p className="mt-2.5 text-xs font-serif italic text-[#57534E]">
                Tư liệu lưu trữ: Đối chiếu hình thái giữa Rồng thân rắn Á Đông và Rồng có cánh phương Tây.
              </p>
            </div>
          </div>

          {/* 4-Column Operational Summary Strip */}
          <dl className="mt-10 pt-8 border-t border-[#D6CEBE] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-[#78716C]">
                Số loài lưu trữ
              </dt>
              <dd className="mt-1.5 font-mono text-2xl font-medium text-[#1C1917] tabular-nums">
                {DRAGONS_DATA.length} loài rồng
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-[#78716C]">
                Quốc gia &amp; Văn hóa
              </dt>
              <dd className="mt-1.5 font-mono text-2xl font-medium text-[#1C1917] tabular-nums">
                {uniqueCountries.length} quốc gia
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-[#78716C]">
                Biên độ cân nặng
              </dt>
              <dd className="mt-1.5 font-mono text-2xl font-medium text-[#1C1917] tabular-nums">
                3.5 – 180 tấn
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-[#78716C]">
                Biên độ chiều dài
              </dt>
              <dd className="mt-1.5 font-mono text-2xl font-medium text-[#9A3412] tabular-nums">
                7 – 90 mét
              </dd>
            </div>
          </dl>
        </section>

        {/* Catalog & Filter Section */}
        <section id="danh-muc" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 border-t border-[#D6CEBE]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#9A3412]">
                Danh mục lưu trữ
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917] text-balance">
                Tra cứu theo quốc gia, kiểu dáng &amp; sức mạnh
              </h2>
            </div>

            {/* View Mode Switch */}
            <div className="inline-flex items-center p-1 bg-[#EBE6DF] rounded-md self-start md:self-auto shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'grid'
                    ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Thẻ lưu trữ</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'table'
                    ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                <TableIcon className="w-3.5 h-3.5" />
                <span>Bảng thông số</span>
              </button>
            </div>
          </div>

          {/* Filter Toolbar */}
          <div className="mt-8 p-5 bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Search */}
              <div className="md:col-span-5 relative">
                <label htmlFor="dragon-search" className="sr-only">
                  Tìm kiếm loài rồng
                </label>
                <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="dragon-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm tên rồng, quốc gia, kiểu dáng, sức mạnh..."
                  className="w-full pl-10 pr-4 py-2 text-sm bg-[#F7F4EE] text-[#1C1917] placeholder:text-[#78716C] border border-[#D6CEBE] rounded-md focus:outline-none focus:border-[#9A3412]"
                />
              </div>

              {/* Country Dropdown */}
              <div className="md:col-span-4">
                <label htmlFor="country-select" className="sr-only">
                  Lọc theo quốc gia
                </label>
                <select
                  id="country-select"
                  value={countryFilter}
                  onChange={(e) => setCountryFilter(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#F7F4EE] text-[#1C1917] border border-[#D6CEBE] rounded-md focus:outline-none focus:border-[#9A3412]"
                >
                  <option value="all">Tất cả quốc gia ({uniqueCountries.length})</option>
                  {uniqueCountries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort Dropdown */}
              <div className="md:col-span-3">
                <label htmlFor="sort-select" className="sr-only">
                  Sắp xếp danh sách
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full px-3.5 py-2 text-sm bg-[#F7F4EE] text-[#1C1917] border border-[#D6CEBE] rounded-md focus:outline-none focus:border-[#9A3412]"
                >
                  <option value="default">Sắp xếp: Mã lưu trữ</option>
                  <option value="weight-desc">Cân nặng: Nặng → Nhẹ</option>
                  <option value="weight-asc">Cân nặng: Nhẹ → Nặng</option>
                  <option value="length-desc">Kích cỡ: Dài → Ngắn</option>
                  <option value="country-asc">Quốc gia (A → Z)</option>
                </select>
              </div>
            </div>

            {/* Segmented Filters Row */}
            <div className="pt-3 border-t border-[#E5DFD3] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4">
                {/* Power Element Filter */}
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-[#57534E] whitespace-nowrap">
                    Sức mạnh:
                  </span>
                  <div className="inline-flex flex-wrap p-0.5 bg-[#EBE6DF] rounded-md">
                    {[
                      { id: 'all', label: 'Tất cả' },
                      { id: 'fire-heat', label: 'Lửa & Nhiệt' },
                      { id: 'water-storm', label: 'Nước & Biển' },
                      { id: 'wind-lightning', label: 'Gió & Sấm sét' },
                      { id: 'earth-venom', label: 'Độc & Lực đất' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setElementFilter(opt.id as ElementFilter)}
                        className={`px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                          elementFilter === opt.id
                            ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                            : 'text-[#57534E] hover:text-[#1C1917]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Weight Filter */}
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-[#57534E] whitespace-nowrap">
                    Cân nặng:
                  </span>
                  <div className="inline-flex flex-wrap p-0.5 bg-[#EBE6DF] rounded-md">
                    {[
                      { id: 'all', label: 'Mọi hạng' },
                      { id: 'light', label: '< 20 tấn' },
                      { id: 'medium', label: '20–35 tấn' },
                      { id: 'heavy', label: '35–70 tấn' },
                      { id: 'colossal', label: '> 100 tấn' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setWeightFilter(opt.id as WeightFilter)}
                        className={`px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                          weightFilter === opt.id
                            ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                            : 'text-[#57534E] hover:text-[#1C1917]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs text-[#57534E]">
                <span className="font-mono tabular-nums">
                  Hiển thị {filteredDragons.length}/{DRAGONS_DATA.length} loài
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 text-[#9A3412] font-medium hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Đặt lại</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Results View */}
          <div className="mt-8">
            {filteredDragons.length === 0 ? (
              <div className="p-12 bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg text-center">
                <p className="font-serif text-xl text-[#1C1917]">
                  Không tìm thấy loài rồng nào phù hợp với bộ lọc hiện tại
                </p>
                <p className="mt-1.5 text-sm text-[#57534E]">
                  Thử thay đổi quốc gia, hệ sức mạnh hoặc hạng cân nặng.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 px-4 py-2 text-xs font-medium bg-[#1C1917] text-[#FBF9F5] rounded-md hover:bg-[#292524] transition-colors whitespace-nowrap shrink-0"
                >
                  Hiển thị toàn bộ 12 loài rồng
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {filteredDragons.map((dragon) => (
                  <DragonCard
                    key={dragon.id}
                    dragon={dragon}
                    isCompared={compareIds.includes(dragon.id)}
                    canAddCompare={compareIds.length < 3}
                    onToggleCompare={handleToggleCompare}
                    onSelectDetail={setSelectedDragon}
                  />
                ))}
              </div>
            ) : (
              <DragonTable
                dragons={filteredDragons}
                compareIds={compareIds}
                onToggleCompare={handleToggleCompare}
                onSelectDetail={setSelectedDragon}
              />
            )}
          </div>
        </section>

        {/* Comparison & Taxonomy Sections */}
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <ComparisonSection
            allDragons={DRAGONS_DATA}
            compareIds={compareIds}
            onRemoveCompare={(id) => setCompareIds((prev) => prev.filter((item) => item !== id))}
            onAddCompare={handleAddCompare}
            onClearCompare={() => setCompareIds([])}
          />
          <TaxonomySection />
        </div>
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="border-t border-[#D6CEBE] bg-[#EBE6DF]/50">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534E]">
          <div>
            <span className="font-serif font-semibold text-sm text-[#1C1917]">
              Thư Viện Long Học Thế Giới
            </span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Hồ sơ hình thái, kích cỡ, cân nặng và sức mạnh các loài rồng</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#tong-quan" className="hover:text-[#1C1917] transition-colors whitespace-nowrap">
              Đầu trang
            </a>
            <a href="#danh-muc" className="hover:text-[#1C1917] transition-colors whitespace-nowrap">
              Danh mục
            </a>
            <a href="#so-sanh" className="hover:text-[#1C1917] transition-colors whitespace-nowrap">
              So sánh
            </a>
          </div>
        </div>
      </footer>

      {/* Detail Modal */}
      <DragonDetailModal
        dragon={selectedDragon}
        isCompared={selectedDragon ? compareIds.includes(selectedDragon.id) : false}
        canAddCompare={compareIds.length < 3}
        onToggleCompare={handleToggleCompare}
        onClose={() => setSelectedDragon(null)}
      />
    </div>
  );
}
