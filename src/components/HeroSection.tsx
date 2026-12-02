import { useState } from 'react';
import { ArrowLeft, Flame } from 'lucide-react';
import { HERO_IMAGE } from '../data/stovesData';

export default function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="bg-[#111111] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 lg:pt-16 lg:pb-14">
        {/* 2-column architectural split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-6">
            <p className="text-xs sm:text-sm font-semibold text-white/65 tracking-wide mb-4">
              الزرو الصناعية التجارية · صناعة فلسطينية منذ 1980
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.18] text-white mb-5">
              دفا من عمر الخبرة
            </h1>

            <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-xl mb-8">
              صوبات حطب معدنية مصنّعة محلياً من الصاج الفولاذي الثقيل، تجمع بين الكفاءة
              الحرارية العالية، المتانة الهندسية، والتشطيب المتقن الذي يرافق بيتك شتاءً بعد شتاء.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#customizer"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 text-sm sm:text-base font-bold text-[#111111] bg-[#8EC840] hover:bg-[#7fb834] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>صمّم صوبتك واحصل على عرض سعر</span>
                <ArrowLeft className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[440px] rounded-xl overflow-hidden border border-white/15 bg-[#1B1B1B]">
              {!imageError ? (
                <img
                  src={HERO_IMAGE}
                  alt="صوبة حطب معدنية من تصنيع شركة الزرو ZARO في غرفة معيشة عصرية"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full lg:h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full min-h-[320px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#1b1b1b] to-[#111111]">
                  <Flame className="w-10 h-10 text-[#8EC840] mb-3" />
                  <p className="text-lg font-bold text-white">صوبات ZARO المعدنية</p>
                  <p className="text-sm text-white/60 mt-1">تصنيع فلسطيني منذ 1980</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#111111]/60 to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column industrial proof strip */}
        <div className="mt-10 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">1980</p>
            <p className="text-xs sm:text-sm text-white/65 mt-1">سنة التأسيس والخبرة الصناعية</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">40 – 120 م²</p>
            <p className="text-xs sm:text-sm text-white/65 mt-1">قدرة تغطية تناسب كل مساحة</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">6 موديلات</p>
            <p className="text-xs sm:text-sm text-white/65 mt-1">خيارات بفرن طبخ أو زجاج عريض</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#8EC840] tabular-nums">100%</p>
            <p className="text-xs sm:text-sm text-white/65 mt-1">كفالة ضد الدخان والريحة</p>
          </div>
        </div>
      </div>
    </section>
  );
}
