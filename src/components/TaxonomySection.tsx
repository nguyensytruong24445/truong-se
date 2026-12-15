import React from 'react';

export const TaxonomySection: React.FC = () => {
  return (
    <section id="phan-loai" className="py-16 border-t border-[#D6CEBE]">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-widest text-[#9A3412]">
          Phân loại học đối chiếu
        </p>
        <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917] text-balance">
          Ba nhánh hình thái &amp; sức mạnh rồng trên thế giới
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-6 bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg">
          <p className="font-mono text-xs text-[#9A3412]">01. RỒNG PHƯƠNG ĐÔNG</p>
          <h3 className="mt-2 font-serif text-xl font-semibold text-[#1C1917]">
            Thân rắn uốn lượn · Không cánh
          </h3>
          <p className="mt-2.5 text-sm text-[#57534E] leading-relaxed">
            Phổ biến tại Việt Nam, Trung Quốc, Nhật Bản và Hàn Quốc. Thân thon dài 26–48 m, bay bằng mây gió thay vì cánh, sức mạnh gắn với mưa thuận gió hòa, thủy triều và sấm sét bảo hộ vương triều.
          </p>
        </div>

        <div className="p-6 bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg">
          <p className="font-mono text-xs text-[#9A3412]">02. RỒNG PHƯƠNG TÂY &amp; SLAV</p>
          <h3 className="mt-2 font-serif text-xl font-semibold text-[#1C1917]">
            Cánh màng rộng · Thở lửa &amp; Giáp vảy
          </h3>
          <p className="mt-2.5 text-sm text-[#57534E] leading-relaxed">
            Tiêu biểu là Rồng Đỏ xứ Wales và Zmey Gorynych. Trọng lượng tập trung ở phần ngực và 4 chi khỏe cùng sải cánh 30–38 m, nổi bật bởi khả năng phun lửa nhiệt độ cao và giao chiến trên không.
          </p>
        </div>

        <div className="p-6 bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg">
          <p className="font-mono text-xs text-[#9A3412]">03. XÀ LONG &amp; THỦY QUÁI CỔ ĐẠI</p>
          <h3 className="mt-2 font-serif text-xl font-semibold text-[#1C1917]">
            Lông vũ, Hang đá &amp; Đại dương
          </h3>
          <p className="mt-2.5 text-sm text-[#57534E] leading-relaxed">
            Bao gồm Quetzalcoatl (Mexico), Naga/Vritra (Ấn Độ – Thái Lan), Tatzelwurm (Đức) và Leviathan (Cận Đông). Kích thước biến thiên cực rộng từ 7 m ở hang núi Alps tới 90 m dưới đáy biển sâu.
          </p>
        </div>
      </div>
    </section>
  );
};
