import { FEATURES_LIST } from '../data/stovesData';

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-white py-16 sm:py-20 border-b border-[#111111]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#111111]/60 mb-2">
              معايير التصنيع والجودة
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] leading-tight">
              هندسة حرارية مصممة لشتاء فلسطين
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#111111]/70 max-w-md leading-relaxed">
            كل صوبة تخرج من خطوط الإنتاج تخضع لفحص الإحكام، جودة الطلاء الحراري، وسلامة الزجاج قبل التسليم.
          </p>
        </div>

        {/* Asymmetric bento / editorial specification grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 sm:gap-6">
          {FEATURES_LIST.map((feature, index) => {
            const balancedSpan = index < 2 ? 'md:col-span-3' : 'md:col-span-2';
            const isDarkHighlight = index === 3; // صناعة محلية منذ 1980

            return (
              <article
                key={feature.number}
                className={`${balancedSpan} p-6 sm:p-8 rounded-xl border transition-colors duration-150 ${
                  isDarkHighlight
                    ? 'bg-[#111111] text-white border-[#111111]'
                    : 'bg-[#F8F8F8] text-[#111111] border-[#111111]/10 hover:border-[#111111]/25'
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span
                    className={`text-sm font-extrabold tabular-nums ${
                      isDarkHighlight ? 'text-[#8EC840]' : 'text-[#111111]/45'
                    }`}
                  >
                    {feature.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`w-6 h-0.5 ${
                      isDarkHighlight ? 'bg-[#8EC840]' : 'bg-[#111111]/20'
                    }`}
                  />
                </div>
                <h3
                  className={`text-lg sm:text-xl font-bold mb-2.5 ${
                    isDarkHighlight ? 'text-white' : 'text-[#111111]'
                  }`}
                >
                  {feature.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    isDarkHighlight ? 'text-white/75' : 'text-[#111111]/70'
                  }`}
                >
                  {feature.detail}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
