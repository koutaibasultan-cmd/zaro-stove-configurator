export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/15">
          <div>
            <span className="text-2xl font-extrabold tracking-tight text-white block">
              ZARO
            </span>
            <p className="text-sm text-white/65 mt-2">
              شركة الزرو الصناعية التجارية · صناعة فلسطينية منذ عام 1980
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-semibold">
            <a
              href="https://zaro.ps"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 hover:text-[#8EC840] transition-colors"
              dir="ltr"
            >
              zaro.ps
            </a>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <a
              href="mailto:info@zaro.ps"
              className="text-white/80 hover:text-[#8EC840] transition-colors"
              dir="ltr"
            >
              info@zaro.ps
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
          <p>
            جميع الحقوق محفوظة © {new Date().getFullYear()} شركة الزرو الصناعية التجارية (ZARO).
          </p>
          <p>
            الأسعار المعروضة افتراضية لأغراض التقدير المبدئي والتدريب.
          </p>
        </div>
      </div>
    </footer>
  );
}
