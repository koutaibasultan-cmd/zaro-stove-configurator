import { MapPin } from 'lucide-react';
import { BRANCHES_LIST } from '../data/stovesData';

export default function BranchesSection() {
  return (
    <section id="branches" className="bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-bold text-[#111111]/60 mb-2">
              نقاط البيع والمعارض
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] leading-tight">
              فروعنا في فلسطين
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#111111]/70 max-w-md leading-relaxed">
            يمكنكم معاينة موديلات ZARO عن قرب واستشارة فريقنا الفني في أقرب فرع إليكم.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BRANCHES_LIST.map((branch, idx) => (
            <div
              key={branch.id}
              className="p-6 rounded-xl border border-[#111111]/12 bg-[#F8F8F8] hover:border-[#111111]/35 transition-colors"
            >
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="text-xs font-extrabold text-[#111111]/45 tabular-nums">
                  0{idx + 1}
                </span>
                <MapPin className="w-5 h-5 text-[#8EC840]" />
              </div>
              <h3 className="text-xl font-extrabold text-[#111111] mb-1">
                {branch.city}
              </h3>
              <p className="text-sm font-semibold text-[#111111]/70">
                {branch.area}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
