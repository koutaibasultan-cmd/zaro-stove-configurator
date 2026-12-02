import { useMemo, useState, type KeyboardEvent } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Flame,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
} from 'lucide-react';
import {
  ADDON_OPTIONS,
  DELIVERY_REGIONS,
  INSTALLATION_OPTIONS,
  PARTS_PRICING,
  STOVE_MODELS,
  formatShekel,
  getRecommendedModelId,
  type InstallationType,
  type StoveModel,
} from '../data/stovesData';

const QUICK_AREAS = [35, 50, 75, 90, 115];

function blockInvalidNumericKeys(e: KeyboardEvent<HTMLInputElement>) {
  if (['-', '+', 'e', 'E', '.'].includes(e.key)) {
    e.preventDefault();
  }
}

function ModelImage({ model }: { model: StoveModel }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div className="w-full aspect-[4/3] bg-[#F3F4F3] flex flex-col items-center justify-center p-4 text-center">
        <Flame className="w-8 h-8 text-[#111111]/40 mb-2" />
        <span className="text-sm font-bold text-[#111111]">{model.name}</span>
      </div>
    );
  }

  return (
    <div className="w-full aspect-[4/3] bg-[#F3F4F3] overflow-hidden">
      <img
        src={model.image}
        alt={`صوبة حطب زارو موديل ${model.name}`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover object-center"
      />
    </div>
  );
}

export default function StoveCustomizer() {
  // Step 1: Room Area
  const [roomArea, setRoomArea] = useState<number>(45);
  const [areaInput, setAreaInput] = useState<string>('45');
  const [areaError, setAreaError] = useState<string>('');

  // Step 2: Model
  const recommendedModelId = useMemo(() => getRecommendedModelId(roomArea), [roomArea]);
  const [selectedModelId, setSelectedModelId] = useState<string>(() => getRecommendedModelId(45));

  // Step 3: Installation Method
  const [installationId, setInstallationId] = useState<InstallationType>('vertical');

  // Step 4: Chimney Parts
  const [pipeMeters, setPipeMeters] = useState<number>(3);
  const [pipeInput, setPipeInput] = useState<string>('3');
  const [pipeError, setPipeError] = useState<string>('');

  const [elbowCount, setElbowCount] = useState<number>(2);
  const [elbowInput, setElbowInput] = useState<string>('2');
  const [elbowError, setElbowError] = useState<string>('');

  const [includeCap, setIncludeCap] = useState<boolean>(true);

  // Step 5: Optional Addons
  const [selectedAddons, setSelectedAddons] = useState<Record<'floorTile' | 'cleaningTool', boolean>>({
    floorTile: false,
    cleaningTool: false,
  });

  // Step 6: Delivery Region
  const [regionId, setRegionId] = useState<string>(DELIVERY_REGIONS[0].id);

  // Copy feedback
  const [copied, setCopied] = useState<boolean>(false);

  const selectedModel = useMemo(
    () => STOVE_MODELS.find((m) => m.id === selectedModelId) ?? STOVE_MODELS[0],
    [selectedModelId]
  );

  const selectedInstallation = useMemo(
    () => INSTALLATION_OPTIONS.find((opt) => opt.id === installationId) ?? INSTALLATION_OPTIONS[0],
    [installationId]
  );

  const selectedRegion = useMemo(
    () => DELIVERY_REGIONS.find((reg) => reg.id === regionId) ?? DELIVERY_REGIONS[0],
    [regionId]
  );

  // Handlers for Step 1 (Room area)
  const applyRoomArea = (nextArea: number) => {
    const clamped = Math.min(300, Math.max(1, Math.round(nextArea)));
    setRoomArea(clamped);
    setAreaInput(String(clamped));
    setAreaError('');
    setSelectedModelId(getRecommendedModelId(clamped));
  };

  const handleAreaChange = (raw: string) => {
    const cleaned = raw.replace(/[^\d]/g, '');
    setAreaInput(cleaned);

    if (cleaned === '') {
      setAreaError('يرجى إدخال مساحة الغرفة (أكبر من 0 م²).');
      return;
    }

    const parsed = Number.parseInt(cleaned, 10);
    if (Number.isNaN(parsed) || parsed <= 0) {
      setAreaError('المساحة يجب أن تكون رقماً موجباً أكبر من 0.');
      return;
    }

    const clamped = Math.min(300, parsed);
    setAreaError('');
    setRoomArea(clamped);
    setSelectedModelId(getRecommendedModelId(clamped));
  };

  const handleAreaBlur = () => {
    if (areaInput === '' || Number.parseInt(areaInput, 10) <= 0 || Number.isNaN(Number(areaInput))) {
      setAreaInput(String(roomArea));
      setAreaError('');
    } else if (Number.parseInt(areaInput, 10) > 300) {
      setAreaInput('300');
      setRoomArea(300);
      setAreaError('');
    }
  };

  // Handlers for Step 4 (Pipes & Elbows)
  const updatePipes = (next: number) => {
    const clamped = Math.min(30, Math.max(0, Math.round(next)));
    setPipeMeters(clamped);
    setPipeInput(String(clamped));
    setPipeError('');
  };

  const handlePipeInputChange = (raw: string) => {
    const cleaned = raw.replace(/[^\d]/g, '');
    setPipeInput(cleaned);
    if (cleaned === '') {
      setPipeError('أدخل عدداً صحيحاً (0 أو أكثر).');
      return;
    }
    const parsed = Math.min(30, Math.max(0, Number.parseInt(cleaned, 10)));
    setPipeError('');
    setPipeMeters(parsed);
  };

  const handlePipeBlur = () => {
    if (pipeInput === '' || Number.isNaN(Number(pipeInput))) {
      setPipeInput(String(pipeMeters));
      setPipeError('');
    } else if (Number.parseInt(pipeInput, 10) > 30) {
      setPipeInput('30');
      setPipeMeters(30);
    }
  };

  const updateElbows = (next: number) => {
    const clamped = Math.min(20, Math.max(0, Math.round(next)));
    setElbowCount(clamped);
    setElbowInput(String(clamped));
    setElbowError('');
  };

  const handleElbowInputChange = (raw: string) => {
    const cleaned = raw.replace(/[^\d]/g, '');
    setElbowInput(cleaned);
    if (cleaned === '') {
      setElbowError('أدخل عدداً صحيحاً (0 أو أكثر).');
      return;
    }
    const parsed = Math.min(20, Math.max(0, Number.parseInt(cleaned, 10)));
    setElbowError('');
    setElbowCount(parsed);
  };

  const handleElbowBlur = () => {
    if (elbowInput === '' || Number.isNaN(Number(elbowInput))) {
      setElbowInput(String(elbowCount));
      setElbowError('');
    } else if (Number.parseInt(elbowInput, 10) > 20) {
      setElbowInput('20');
      setElbowCount(20);
    }
  };

  const toggleAddon = (id: 'floorTile' | 'cleaningTool') => {
    setSelectedAddons((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleReset = () => {
    setRoomArea(45);
    setAreaInput('45');
    setAreaError('');
    setSelectedModelId(getRecommendedModelId(45));
    setInstallationId('vertical');
    setPipeMeters(3);
    setPipeInput('3');
    setPipeError('');
    setElbowCount(2);
    setElbowInput('2');
    setElbowError('');
    setIncludeCap(true);
    setSelectedAddons({ floorTile: false, cleaningTool: false });
    setRegionId(DELIVERY_REGIONS[0].id);
  };

  // Price Calculations
  const pipesTotal = pipeMeters * PARTS_PRICING.pipePerMeter;
  const elbowsTotal = elbowCount * PARTS_PRICING.elbowUnit;
  const capTotal = includeCap ? PARTS_PRICING.chimneyCap : 0;

  const activeAddons = ADDON_OPTIONS.filter((addon) => selectedAddons[addon.id]);
  const addonsTotal = activeAddons.reduce((sum, item) => sum + item.price, 0);

  const grandTotal =
    selectedModel.price +
    selectedInstallation.price +
    pipesTotal +
    elbowsTotal +
    capTotal +
    addonsTotal +
    selectedRegion.price;

  // WhatsApp formatted quote text
  const whatsappMessage = useMemo(() => {
    const lines: string[] = [
      'مرحباً شركة الزرو (ZARO)، أرغب بالحصول على عرض سعر للصوبة بالمواصفات التالية:',
      '',
      `• مساحة الغرفة: ${roomArea} م²`,
      `• الموديل المختار: ${selectedModel.name} (حتى ${selectedModel.maxArea} م² · ${selectedModel.weightKg} كغ · ${selectedModel.specLabel}) — ${formatShekel(selectedModel.price)}`,
      `• طريقة التركيب: ${selectedInstallation.label} — ${formatShekel(selectedInstallation.price)}`,
      '',
      'تفاصيل القطع والمدخنة:',
      `- مواسير: ${pipeMeters} متر × ${PARTS_PRICING.pipePerMeter} ₪ = ${formatShekel(pipesTotal)}`,
      `- أكواع: ${elbowCount} كوع × ${PARTS_PRICING.elbowUnit} ₪ = ${formatShekel(elbowsTotal)}`,
      `- طاقية المدخنة: ${includeCap ? formatShekel(capTotal) : 'غير مشمولة (0 ₪)'}`,
      '',
      activeAddons.length > 0
        ? `الإضافات الاختيارية:\n${activeAddons.map((a) => `- ${a.label}: ${formatShekel(a.price)}`).join('\n')}`
        : 'الإضافات الاختيارية: لا يوجد',
      '',
      `• التوصيل (${selectedRegion.label}): ${formatShekel(selectedRegion.price)}`,
      `• المجموع التقديري الكلي: ${formatShekel(grandTotal)}`,
      '',
      'ملاحظة: الأسعار تقديرية، والسعر النهائي يُحدد بعد معاينة حالة التركيب.',
    ];

    return lines.join('\n');
  }, [
    roomArea,
    selectedModel,
    selectedInstallation,
    pipeMeters,
    pipesTotal,
    elbowCount,
    elbowsTotal,
    includeCap,
    capTotal,
    activeAddons,
    selectedRegion,
    grandTotal,
  ]);

  const whatsappUrl = `https://wa.me/970599222178?text=${encodeURIComponent(whatsappMessage)}`;

  const handleCopyQuote = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const isUnderSized = roomArea > selectedModel.maxArea;

  return (
    <section id="customizer" className="bg-[#F6F6F6] py-16 sm:py-20 border-b border-[#111111]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#111111]/60 mb-2">
              أداة التخصيص والتسعير الفوري
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] leading-tight">
              صمّم صوبتك خطوة بخطوة
            </h2>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#111111] bg-white border border-[#111111]/15 hover:border-[#111111]/40 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>إعادة ضبط الاختيارات</span>
          </button>
        </div>

        {/* Main 2-column layout: Steps (left/start in RTL = right) + Summary (sticky left in RTL) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Configurator Steps Column */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-6">
            {/* Step 1: Room Area */}
            <div className="bg-white rounded-xl border border-[#111111]/10 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 mb-5">
                <div>
                  <span className="text-xs font-bold text-[#111111]/55">الخطوة 1</span>
                  <h3 className="text-xl font-bold text-[#111111] mt-0.5">
                    أدخل مساحة الغرفة بالمتر المربع
                  </h3>
                </div>
                <span className="text-sm font-bold text-[#111111] tabular-nums">
                  {roomArea} م²
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <div className="relative flex-1 max-w-xs">
                  <label htmlFor="room-area-input" className="sr-only">
                    مساحة الغرفة بالمتر المربع
                  </label>
                  <input
                    id="room-area-input"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={300}
                    value={areaInput}
                    onKeyDown={blockInvalidNumericKeys}
                    onChange={(e) => handleAreaChange(e.target.value)}
                    onBlur={handleAreaBlur}
                    className={`w-full h-12 px-4 pl-12 text-lg font-bold text-[#111111] bg-[#F8F8F8] rounded-lg border transition-colors tabular-nums focus:outline-none focus:bg-white ${
                      areaError
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[#111111]/15 focus:border-[#111111]'
                    }`}
                    placeholder="مثال: 45"
                  />
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-[#111111]/50">
                    م²
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {QUICK_AREAS.map((preset) => {
                    const active = roomArea === preset && !areaError;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => applyRoomArea(preset)}
                        className={`px-3.5 py-2 text-xs font-bold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                          active
                            ? 'bg-[#111111] text-white border-[#111111]'
                            : 'bg-white text-[#111111]/75 border-[#111111]/15 hover:border-[#111111]/40'
                        }`}
                      >
                        {preset} م²
                      </button>
                    );
                  })}
                </div>
              </div>

              {areaError ? (
                <p role="alert" className="mt-3 text-xs font-semibold text-red-700 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{areaError}</span>
                </p>
              ) : (
                <p className="mt-3 text-sm text-[#111111]/70">
                  الترشيح التلقائي لمساحة <span className="font-bold text-[#111111] tabular-nums">{roomArea} م²</span>:
                  موديل <span className="font-bold text-[#111111]">{STOVE_MODELS.find((m) => m.id === recommendedModelId)?.name}</span>
                  {roomArea > 40 && roomArea <= 50 && (
                    <span> (أو Z14 Mini إذا رغبت بفرن طبخ)</span>
                  )}
                </p>
              )}
            </div>

            {/* Step 2: Select Stove Model */}
            <div className="bg-white rounded-xl border border-[#111111]/10 p-6 sm:p-8">
              <div className="mb-6">
                <span className="text-xs font-bold text-[#111111]/55">الخطوة 2</span>
                <h3 className="text-xl font-bold text-[#111111] mt-0.5">
                  اختر موديل الصوبة
                </h3>
                <p className="text-sm text-[#111111]/65 mt-1">
                  يقترح النظام الموديل الأنسب لمساحتك تلقائياً، ويمكنك التبديل بين أي موديل بحرية.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {STOVE_MODELS.map((model) => {
                  const isSelected = model.id === selectedModelId;
                  const isRecommended = model.id === recommendedModelId;

                  return (
                    <button
                      key={model.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedModelId(model.id)}
                      className={`group text-right rounded-xl overflow-hidden border transition-all duration-150 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8EC840] ${
                        isSelected
                          ? 'border-[#111111] ring-2 ring-[#8EC840] bg-white'
                          : 'border-[#111111]/12 bg-white hover:border-[#111111]/35'
                      }`}
                    >
                      <ModelImage model={model} />

                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="text-lg font-extrabold text-[#111111]">
                              {model.name}
                            </span>
                            {isSelected && (
                              <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#8EC840] text-[#111111] shrink-0">
                                <Check className="w-4 h-4 stroke-[2.5]" />
                              </span>
                            )}
                          </div>

                          {/* Clean unboxed metadata per zero-pill discipline */}
                          <p className="text-xs font-semibold text-[#111111]/65 tabular-nums">
                            حتى {model.maxArea} م² · {model.weightKg} كغ · {model.specLabel}
                          </p>

                          {isRecommended && (
                            <p className="text-xs font-bold text-[#4e7a16] mt-1.5">
                              مقترح تلقائياً لمساحتك
                            </p>
                          )}
                        </div>

                        <div className="pt-3 border-t border-[#111111]/10 flex items-center justify-between gap-2">
                          <span className="text-base font-extrabold text-[#111111] tabular-nums">
                            {formatShekel(model.price)}
                          </span>
                          <span className="text-xs font-semibold text-[#111111]/60">
                            {isSelected ? 'مختار' : 'اختيار'}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {isUnderSized && (
                <div className="mt-5 p-4 rounded-lg bg-[#F8F8F8] border border-[#111111]/20 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-[#111111] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-[#111111]/85 leading-relaxed">
                    ملاحظة فنية: مساحة الغرفة الحالية ({roomArea} م²) أكبر من الحد الموصى به لموديل{' '}
                    <span className="font-bold">{selectedModel.name}</span> (حتى {selectedModel.maxArea} م²). يمكنك الإبقاء عليه أو اختيار موديل بقدرة أعلى.
                  </p>
                </div>
              )}
            </div>

            {/* Step 3: Installation Method */}
            <div className="bg-white rounded-xl border border-[#111111]/10 p-6 sm:p-8">
              <div className="mb-5">
                <span className="text-xs font-bold text-[#111111]/55">الخطوة 3</span>
                <h3 className="text-xl font-bold text-[#111111] mt-0.5">
                  طريقة التركيب
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {INSTALLATION_OPTIONS.map((option) => {
                  const isSelected = option.id === installationId;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setInstallationId(option.id)}
                      className={`text-right p-5 rounded-xl border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8EC840] ${
                        isSelected
                          ? 'border-[#111111] ring-2 ring-[#8EC840] bg-[#111111] text-white'
                          : 'border-[#111111]/15 bg-[#F8F8F8] text-[#111111] hover:border-[#111111]/35'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <span className="text-base font-bold">{option.label}</span>
                        <span
                          className={`text-base font-extrabold tabular-nums ${
                            isSelected ? 'text-[#8EC840]' : 'text-[#111111]'
                          }`}
                        >
                          {formatShekel(option.price)}
                        </span>
                      </div>
                      <p
                        className={`text-xs leading-relaxed ${
                          isSelected ? 'text-white/75' : 'text-[#111111]/65'
                        }`}
                      >
                        {option.note}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Chimney Pipes, Elbows & Cap */}
            <div className="bg-white rounded-xl border border-[#111111]/10 p-6 sm:p-8">
              <div className="mb-6">
                <span className="text-xs font-bold text-[#111111]/55">الخطوة 4</span>
                <h3 className="text-xl font-bold text-[#111111] mt-0.5">
                  قطع المدخنة والتمديدات
                </h3>
              </div>

              <div className="space-y-5">
                {/* Pipe meters */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#111111]/10">
                  <div>
                    <label htmlFor="pipes-input" className="text-base font-bold text-[#111111] block">
                      عدد أمتار الماسورة
                    </label>
                    <p className="text-xs text-[#111111]/65 mt-0.5 tabular-nums">
                      سعر المتر الواحد: {formatShekel(PARTS_PRICING.pipePerMeter)}
                    </p>
                    {pipeError && (
                      <p role="alert" className="text-xs font-semibold text-red-700 mt-1">
                        {pipeError}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-3 justify-between sm:justify-end">
                    <div className="flex items-center border border-[#111111]/20 rounded-lg bg-[#F8F8F8] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => updatePipes(pipeMeters - 1)}
                        disabled={pipeMeters <= 0}
                        aria-label="إنقاص أمتار الماسورة"
                        className="w-11 h-11 flex items-center justify-center text-[#111111] hover:bg-[#111111]/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <input
                        id="pipes-input"
                        type="number"
                        inputMode="numeric"
                        min={0}
                        max={30}
                        value={pipeInput}
                        onKeyDown={blockInvalidNumericKeys}
                        onChange={(e) => handlePipeInputChange(e.target.value)}
                        onBlur={handlePipeBlur}
                        className="w-14 h-11 text-center font-extrabold text-[#111111] bg-transparent tabular-nums focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => updatePipes(pipeMeters + 1)}
                        disabled={pipeMeters >= 30}
                        aria-label="زيادة أمتار الماسورة"
                        className="w-11 h-11 flex items-center justify-center text-[#111111] hover:bg-[#111111]/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <span className="min-w-[84px] text-left text-sm font-extrabold text-[#111111] tabular-nums">
                      {formatShekel(pipesTotal)}
                    </span>
                  </div>
                </div>

                {/* Elbows */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#111111]/10">
                  <div>
                    <label htmlFor="elbows-input" className="text-base font-bold text-[#111111] block">
                      عدد الأكواع
                    </label>
                    <p className="text-xs text-[#111111]/65 mt-0.5 tabular-nums">
                      سعر الكوع الواحد: {formatShekel(PARTS_PRICING.elbowUnit)}
                    </p>
                    {elbowError && (
                      <p role="alert" className="text-xs font-semibold text-red-700 mt-1">
                        {elbowError}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-3 justify-between sm:justify-end">
                    <div className="flex items-center border border-[#111111]/20 rounded-lg bg-[#F8F8F8] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => updateElbows(elbowCount - 1)}
                        disabled={elbowCount <= 0}
                        aria-label="إنقاص عدد الأكواع"
                        className="w-11 h-11 flex items-center justify-center text-[#111111] hover:bg-[#111111]/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <input
                        id="elbows-input"
                        type="number"
                        inputMode="numeric"
                        min={0}
                        max={20}
                        value={elbowInput}
                        onKeyDown={blockInvalidNumericKeys}
                        onChange={(e) => handleElbowInputChange(e.target.value)}
                        onBlur={handleElbowBlur}
                        className="w-14 h-11 text-center font-extrabold text-[#111111] bg-transparent tabular-nums focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => updateElbows(elbowCount + 1)}
                        disabled={elbowCount >= 20}
                        aria-label="زيادة عدد الأكواع"
                        className="w-11 h-11 flex items-center justify-center text-[#111111] hover:bg-[#111111]/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <span className="min-w-[84px] text-left text-sm font-extrabold text-[#111111] tabular-nums">
                      {formatShekel(elbowsTotal)}
                    </span>
                  </div>
                </div>

                {/* Chimney Cap */}
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={includeCap}
                  onClick={() => setIncludeCap((prev) => !prev)}
                  className={`w-full text-right p-4 rounded-xl border transition-colors flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8EC840] ${
                    includeCap
                      ? 'border-[#111111] bg-[#F8F8F8]'
                      : 'border-[#111111]/15 bg-white hover:border-[#111111]/35'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        includeCap
                          ? 'bg-[#8EC840] border-[#8EC840] text-[#111111]'
                          : 'bg-white border-[#111111]/30 text-transparent'
                      }`}
                    >
                      <Check className="w-4 h-4 stroke-[2.5]" />
                    </span>
                    <div>
                      <span className="text-base font-bold text-[#111111] block">
                        طاقية المدخنة
                      </span>
                      <span className="text-xs text-[#111111]/65">
                        غطاء حماية علوي لمنع دخول مياه الأمطار والرياح العكسية
                      </span>
                    </div>
                  </div>
                  <span className="text-sm font-extrabold text-[#111111] tabular-nums shrink-0">
                    {formatShekel(PARTS_PRICING.chimneyCap)}
                  </span>
                </button>
              </div>
            </div>

            {/* Step 5: Optional Addons */}
            <div className="bg-white rounded-xl border border-[#111111]/10 p-6 sm:p-8">
              <div className="mb-5">
                <span className="text-xs font-bold text-[#111111]/55">الخطوة 5</span>
                <h3 className="text-xl font-bold text-[#111111] mt-0.5">
                  إضافات اختيارية
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ADDON_OPTIONS.map((addon) => {
                  const checked = selectedAddons[addon.id];
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => toggleAddon(addon.id)}
                      className={`text-right p-4 rounded-xl border transition-colors flex items-start justify-between gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8EC840] ${
                        checked
                          ? 'border-[#111111] ring-1 ring-[#8EC840] bg-[#F8F8F8]'
                          : 'border-[#111111]/15 bg-white hover:border-[#111111]/35'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                            checked
                              ? 'bg-[#8EC840] border-[#8EC840] text-[#111111]'
                              : 'bg-white border-[#111111]/30 text-transparent'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        </span>
                        <div>
                          <span className="text-sm font-bold text-[#111111] block">
                            {addon.label}
                          </span>
                          <span className="text-xs text-[#111111]/65 mt-1 block leading-relaxed">
                            {addon.description}
                          </span>
                        </div>
                      </div>

                      <span className="text-sm font-extrabold text-[#111111] tabular-nums shrink-0">
                        {formatShekel(addon.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 6: Delivery Region */}
            <div className="bg-white rounded-xl border border-[#111111]/10 p-6 sm:p-8">
              <div className="mb-5">
                <span className="text-xs font-bold text-[#111111]/55">الخطوة 6</span>
                <h3 className="text-xl font-bold text-[#111111] mt-0.5">
                  المنطقة للتوصيل
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {DELIVERY_REGIONS.map((region) => {
                  const isSelected = region.id === regionId;
                  return (
                    <button
                      key={region.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setRegionId(region.id)}
                      className={`px-4 py-3.5 rounded-xl border text-right flex items-center justify-between gap-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8EC840] ${
                        isSelected
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'bg-[#F8F8F8] text-[#111111] border-[#111111]/15 hover:border-[#111111]/35'
                      }`}
                    >
                      <span className="text-sm font-bold">{region.label}</span>
                      <span
                        className={`text-sm font-extrabold tabular-nums ${
                          isSelected ? 'text-[#8EC840]' : 'text-[#111111]'
                        }`}
                      >
                        {formatShekel(region.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sticky Quote Result Card */}
          <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
            <div className="bg-[#111111] text-white rounded-xl border border-[#111111] p-6 sm:p-7">
              <div className="pb-5 border-b border-white/15">
                <p className="text-xs font-bold text-[#8EC840] mb-1">ZARO</p>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                  الملخص الفني وعرض السعر المبدئي
                </h3>
              </div>

              {/* Model & Specs */}
              <div className="py-5 border-b border-white/15">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-white/60 mb-1">الموديل المختار</p>
                    <p className="text-lg font-extrabold text-white">{selectedModel.name}</p>
                    <p className="text-xs text-white/75 mt-1 tabular-nums">
                      حتى {selectedModel.maxArea} م² · {selectedModel.weightKg} كغ · {selectedModel.specLabel}
                    </p>
                  </div>
                  <span className="text-base font-extrabold text-white tabular-nums shrink-0">
                    {formatShekel(selectedModel.price)}
                  </span>
                </div>
              </div>

              {/* Line-by-line parts & installation */}
              <div className="py-5 border-b border-white/15 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/80">
                    التركيب ({selectedInstallation.label})
                  </span>
                  <span className="font-bold text-white tabular-nums shrink-0">
                    {formatShekel(selectedInstallation.price)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/80">
                    أمتار الماسورة ({pipeMeters} × {PARTS_PRICING.pipePerMeter} ₪)
                  </span>
                  <span className="font-bold text-white tabular-nums shrink-0">
                    {formatShekel(pipesTotal)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/80">
                    الأكواع ({elbowCount} × {PARTS_PRICING.elbowUnit} ₪)
                  </span>
                  <span className="font-bold text-white tabular-nums shrink-0">
                    {formatShekel(elbowsTotal)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/80">
                    طاقية المدخنة {!includeCap && '(غير مشمولة)'}
                  </span>
                  <span className="font-bold text-white tabular-nums shrink-0">
                    {formatShekel(capTotal)}
                  </span>
                </div>

                {/* Optional Addons */}
                {activeAddons.length > 0 ? (
                  activeAddons.map((addon) => (
                    <div key={addon.id} className="flex items-center justify-between gap-4">
                      <span className="text-white/80">{addon.label}</span>
                      <span className="font-bold text-white tabular-nums shrink-0">
                        {formatShekel(addon.price)}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="flex items-center justify-between gap-4 text-white/50">
                    <span>الإضافات الاختيارية</span>
                    <span className="tabular-nums">0 ₪</span>
                  </div>
                )}

                {/* Delivery */}
                <div className="flex items-center justify-between gap-4 pt-2 border-t border-white/10">
                  <span className="text-white/80">
                    التوصيل ({selectedRegion.label})
                  </span>
                  <span className="font-bold text-white tabular-nums shrink-0">
                    {formatShekel(selectedRegion.price)}
                  </span>
                </div>
              </div>

              {/* Total */}
              <div className="py-5 border-b border-white/15 flex items-baseline justify-between gap-4">
                <div>
                  <span className="text-sm font-bold text-white/75 block">المجموع الكلي</span>
                  <span className="text-xs text-white/55">لمساحة غرفة {roomArea} م²</span>
                </div>
                <span className="text-3xl sm:text-4xl font-extrabold text-[#8EC840] tabular-nums">
                  {formatShekel(grandTotal)}
                </span>
              </div>

              {/* Mandatory disclaimer */}
              <p className="mt-4 text-xs text-white/70 leading-relaxed">
                الأسعار تقديرية، والسعر النهائي يُحدد بعد معاينة حالة التركيب.
              </p>

              {/* Actions */}
              <div className="mt-6 space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm sm:text-base font-extrabold text-[#111111] bg-[#8EC840] hover:bg-[#7fb834] rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" />
                  <span>أرسل العرض على واتساب</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyQuote}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white/85 hover:text-white bg-white/10 hover:bg-white/15 rounded-lg transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#8EC840]" />
                      <span>تم نسخ تفاصيل العرض</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>نسخ تفاصيل العرض</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
