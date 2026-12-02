import { WORKSHOP_IMAGE } from '../data/stovesData';

export default function VideoSection() {
  return (
    <section id="manufacturing" className="bg-[#111111] text-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#8EC840] mb-2">
              خطوط الإنتاج والتصنيع
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              من الصاج الخام إلى دفء بيتك
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/70 max-w-md leading-relaxed">
            شاهد مراحل قص وتشكيل الصاج الفولاذي، اللحام المحكم، والفحص الحراري داخل مصانع شركة الزرو الصناعية التجارية.
          </p>
        </div>

        <div className="rounded-xl overflow-hidden border border-white/15 bg-black">
          <video
            controls
            playsInline
            preload="metadata"
            poster={WORKSHOP_IMAGE}
            className="w-full aspect-video block bg-black object-cover"
          >
            <source src="/video.mp4" type="video/mp4" />
            متصفحك لا يدعم تشغيل الفيديو عبر HTML5.
          </video>
        </div>
      </div>
    </section>
  );
}
