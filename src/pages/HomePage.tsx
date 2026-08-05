import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  PhoneCall,
  CheckCircle2,
  ShieldAlert,
  FlaskConical,
  Factory,
  Bot,
  Gauge,
  Clock3,
  Palette,
} from 'lucide-react';
import { veralaqProducts } from '../data/products';
import { veralaqColors, colorDisclaimerText } from '../data/colors';
import { veralaqFeatures } from '../data/features';
import { FeatureIcon } from '../components/FeatureIcon';

const modelOrder = ['damlatas', 'silyon', 'kemer', 'phaselis', 'yesemek', 'agora', 'duz', 'tarama', 'adrasan', 'demre', 'termessos', 'u-kulp'];

const modelImageMap: Record<string, string> = {
  damlatas: '/assets/models/damlatas/DAMLATAS.png',
  silyon: '/assets/models/silyon/SILYON.png',
  kemer: '/assets/models/kemer/KEMER-IBIZA.png',
  phaselis: '/assets/models/phaselis/PHASELIS.png',
  yesemek: '/assets/models/yesemek/YESEMEK.png',
  agora: '/assets/models/agora/AGORA.png',
  duz: '/assets/models/duz/DUZ.png',
  tarama: '/assets/models/tarama/TARAMA.png',
  adrasan: '/assets/models/adrasan/ADRASAN.png',
  demre: '/assets/models/demre/DEMRE.png',
  termessos: '/assets/models/termessos/TERMESSOS.png',
  'u-kulp': '/assets/models/u-kulp/U-KULP.png',
};

const modelCopy: Record<string, string> = {
  damlatas: 'Katmanlı çerçeve detaylarıyla klasik çizgiyi güçlü ve dengeli bir yüzeyle buluşturur.',
  silyon: 'Geniş yüzey oranı ve güçlü merkez paneliyle zamansız, dengeli bir kapak karakteri sunar.',
  kemer: 'Kemer formunun zarif geçişlerini modern lake yüzey algısıyla bir araya getirir.',
  agora: 'Dikey ritmi ve çizgisel yapısıyla mekâna güçlü bir mimari karakter kazandırır.',
  termessos: 'Kademeli çerçeve yapısıyla klasik detayları daha hacimli bir ifadeye taşır.',
  yesemek: 'Sade geometrisi ve temiz hatlarıyla modern mutfak ve mobilya tasarımlarına uyum sağlar.',
};

export const HomePage: React.FC = () => {
  const showcaseModels = useMemo(
    () => modelOrder.map((slug) => veralaqProducts.find((product) => product.slug === slug)).filter(Boolean),
    [],
  );
  const [selectedModelIndex, setSelectedModelIndex] = useState(0);
  const selectedModel = showcaseModels[selectedModelIndex] ?? veralaqProducts[0];
  const previewColors = veralaqColors.slice(0, 8);

  const goPrevious = () => {
    setSelectedModelIndex((current) => (current - 1 + showcaseModels.length) % showcaseModels.length);
  };

  const goNext = () => {
    setSelectedModelIndex((current) => (current + 1) % showcaseModels.length);
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#24211D]">
      {/* HERO — açık, kurumsal ve görsel odaklı */}
      <section className="relative overflow-hidden border-b border-[#D8D0C4] bg-[#F8F5EF]">
        <div className="mx-auto grid min-h-[680px] max-w-[1480px] grid-cols-1 lg:grid-cols-[0.86fr_1.14fr]">
          <div className="relative z-10 flex items-center px-6 py-16 sm:px-10 lg:px-16 xl:px-20">
            <div className="max-w-xl">
              <div className="mb-8 flex items-center gap-4">
                <span className="h-px w-14 bg-[#A9824B]" />
                <span className="font-display text-[clamp(1.45rem,2.4vw,2.35rem)] font-semibold tracking-[0.08em] text-[#8A6B40]">
                  VERALAQ PREMIUM LAKE
                </span>
              </div>

              <div className="mb-5 font-display text-[clamp(3.2rem,7vw,6.5rem)] leading-[0.88] tracking-[-0.055em] text-[#201D19]">
                TÜRKİYE’DE<br />İLK
              </div>

              <h1 className="font-display text-[clamp(2.15rem,4.2vw,4.4rem)] leading-[1.02] tracking-[-0.035em] text-[#342F29]">
                Lakenin ötesinde<br />bir yüzey deneyimi.
              </h1>

              <p className="mt-7 max-w-lg text-sm leading-7 text-[#665F56] sm:text-[15px]">
                VERALAQ Premium Lake; yüzey dayanımı, mat dokusu ve kontrollü üretim yaklaşımıyla
                mutfak ve mobilya kapaklarında premium bir deneyim sunar.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  to="/modeller"
                  className="group inline-flex items-center gap-3 bg-[#24211D] px-6 py-4 text-[11px] font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#3A342E]"
                >
                  Kapak Modellerini İncele
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/hakkimizda"
                  className="inline-flex items-center gap-3 border border-[#BFB4A5] bg-white/60 px-6 py-4 text-[11px] font-bold uppercase tracking-[0.16em] text-[#24211D] transition hover:bg-white"
                >
                  Hakkımızda
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-11 grid grid-cols-3 gap-5 border-t border-[#D8D0C4] pt-7">
                <div>
                  <div className="font-display text-2xl text-[#2C2823]">4.000 m²</div>
                  <div className="mt-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#82786C]">Kapalı Alan</div>
                </div>
                <div>
                  <div className="font-display text-2xl text-[#2C2823]">5 Eksenli</div>
                  <div className="mt-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#82786C]">Boya Robotu</div>
                </div>
                <div>
                  <div className="font-display text-2xl text-[#2C2823]">20 İş Günü</div>
                  <div className="mt-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#82786C]">Teslim Süresi</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative min-h-[560px] overflow-hidden lg:min-h-[680px]">
            <img
              src="/assets/hero/agora-lifestyle.jpeg"
              alt="VERALAQ Premium Lake kapak yüzey detayı"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#F8F5EF] via-[#F8F5EF]/15 to-transparent lg:from-[#F8F5EF]/55 lg:via-transparent" />
          </div>
        </div>
      </section>

      {/* MODEL VİTRİNİ — kullanıcı modeli aynı ekranda değiştirebilir */}
      <section className="border-b border-[#D8D0C4] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#9A794C]">Premium Lake Koleksiyonu</span>
              <h2 className="mt-3 font-display text-4xl tracking-[-0.035em] text-[#28241F] sm:text-5xl">Kapak Modelleri</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#71695F]">
              Modeli seçin; formu aynı sahnede inceleyin. Detay sayfasında renk seçenekleri ve teknik bilgileri görüntüleyebilirsiniz.
            </p>
          </div>

          <div className="grid overflow-hidden border border-[#D8D0C4] bg-[#F4F0E9] lg:grid-cols-[1.12fr_0.88fr]">
            <div className="relative flex min-h-[540px] items-center justify-center bg-[#F8F6F1] p-8 sm:p-12 lg:min-h-[620px]">
              <div className="absolute left-7 top-7 text-[9px] font-bold uppercase tracking-[0.22em] text-[#9A9186]">Model</div>
              <img
                key={selectedModel.slug}
                src={modelImageMap[selectedModel.slug]}
                alt={`VERALAQ ${selectedModel.modelName} kapak modeli`}
                className="max-h-[490px] w-full max-w-[430px] object-contain transition-all duration-500 sm:max-h-[540px]"
              />
              <button
                type="button"
                onClick={goPrevious}
                aria-label="Önceki model"
                className="absolute bottom-7 left-7 flex h-11 w-11 items-center justify-center border border-[#BDB3A5] bg-white text-[#2B2722] transition hover:bg-[#2B2722] hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Sonraki model"
                className="absolute bottom-7 left-20 flex h-11 w-11 items-center justify-center border border-[#BDB3A5] bg-white text-[#2B2722] transition hover:bg-[#2B2722] hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col justify-between bg-[#F0EBE3] p-8 sm:p-12 lg:p-14">
              <div>
                <div className="mb-4 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#9A794C]">
                  <span className="h-px w-9 bg-[#B49363]" />
                  Model
                </div>
                <h3 className="font-display text-5xl tracking-[-0.04em] text-[#26221E] sm:text-6xl">{selectedModel.modelName}</h3>
                <p className="mt-6 max-w-md text-sm leading-7 text-[#6E665C]">
                  {modelCopy[selectedModel.slug] ?? selectedModel.shortDescription}
                </p>

                <div className="mt-9 flex flex-wrap gap-3">
                  <Link
                    to={`/modeller/${selectedModel.slug}`}
                    className="inline-flex items-center gap-2 bg-[#25211D] px-5 py-3.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#3A342E]"
                  >
                    Model Detayı <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/renkler"
                    className="inline-flex items-center gap-2 border border-[#BFB4A5] bg-transparent px-5 py-3.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#2B2722] transition hover:bg-white"
                  >
                    Renk Koleksiyonu <Palette className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="mt-12 border-t border-[#CFC5B8] pt-6">
                <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 lg:grid-cols-3 xl:grid-cols-6">
                  {showcaseModels.map((model, index) => (
                    <button
                      key={model.slug}
                      type="button"
                      onClick={() => setSelectedModelIndex(index)}
                      className={`group border p-2 transition ${
                        index === selectedModelIndex
                          ? 'border-[#8A6B40] bg-white shadow-sm'
                          : 'border-[#D7CFC4] bg-[#F8F5EF] hover:border-[#B8AA99] hover:bg-white'
                      }`}
                      aria-label={`${model.modelName} modelini göster`}
                    >
                      <div className="h-20 bg-white p-1">
                        <img src={modelImageMap[model.slug]} alt="" className="h-full w-full object-contain" />
                      </div>
                      <div className="mt-2 truncate text-[8px] font-bold uppercase tracking-[0.1em] text-[#4B453E]">{model.modelName}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* HAKKIMIZDA */}
      <section className="border-b border-[#D8D0C4] bg-[#F8F5EF] py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-7 lg:px-8">
          <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#9A794C]">Hakkımızda</span>
          <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-[-0.035em] text-[#29251F] sm:text-5xl">
            Yüzey performansını tasarımla buluşturuyoruz.
          </h2>
          <p className="mx-auto mt-7 max-w-3xl text-sm leading-7 text-[#6D665D]">
            VERALAQ Premium Lake; kontrollü üretim altyapısı, güçlü yüzey performansı ve 20 renk koleksiyonuyla
            mutfak ve mobilya kapaklarında uzun ömürlü, rafine bir yüzey deneyimi sunar.
          </p>
          <Link
            to="/hakkimizda"
            className="mt-8 inline-flex items-center gap-3 border-b border-[#4A443D] pb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#342F2A]"
          >
            Markayı Keşfedin <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>



      {/* YÜZEY GÜCÜ + DARBE / KİMYASAL */}
      <section className="border-b border-[#D8D0C4] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#9A794C]">Yüzey Performansı</span>
              <h2 className="mt-4 font-display text-4xl leading-[1.04] tracking-[-0.035em] text-[#2A2621] sm:text-5xl">
                Standart lake kapakların çok ötesinde bir yüzey gücü.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[#70685E] lg:justify-self-end">
              VERALAQ Premium Lake kapaklar; mat yüzey dokusu, güçlü boya tutunması ve yüksek yüzey dayanımıyla
              günlük kullanımın oluşturduğu mekanik ve kimyasal etkilere karşı güçlü bir yüzey karakteri sunar.
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <article className="border border-[#D8D0C4] bg-[#F7F3EC] p-7 sm:p-9">
              <div className="flex h-12 w-12 items-center justify-center border border-[#BBA982] bg-white text-[#6D5431]">
                <ShieldAlert className="h-6 w-6" />
              </div>
              <h3 className="mt-6 font-display text-3xl tracking-[-0.025em] text-[#29251F]">Darbeye Karşı Yüzey Dayanımı Yüksek</h3>
              <ul className="mt-6 space-y-3 text-sm leading-6 text-[#6E665C]">
                <li className="flex gap-3"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#9A794C]" /><span>Günlük çarpma ve temaslara karşı yüksek yüzey direnci.</span></li>
                <li className="flex gap-3"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#9A794C]" /><span>Kenar ve köşe bölgelerinde boya bütünlüğünü korumaya odaklı yapı.</span></li>
                <li className="flex gap-3"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#9A794C]" /><span>Yoğun kullanımda yüzey görünümünü uzun süre korumaya yardımcı performans.</span></li>
              </ul>
            </article>

            <article className="border border-[#D8D0C4] bg-[#F1EDE5] p-7 sm:p-9">
              <div className="flex h-12 w-12 items-center justify-center border border-[#BBA982] bg-white text-[#6D5431]">
                <FlaskConical className="h-6 w-6" />
              </div>
              <h3 className="mt-6 font-display text-3xl tracking-[-0.025em] text-[#29251F]">Kimyasallara Karşı Dayanımlı</h3>
              <ul className="mt-6 space-y-3 text-sm leading-6 text-[#6E665C]">
                <li className="flex gap-3"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#9A794C]" /><span>Günlük temizlik ürünlerine karşı güçlü yüzey direnci.</span></li>
                <li className="flex gap-3"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#9A794C]" /><span>Yüzey görünümünde matlık kaybı ve lekelenme riskini azaltmaya yardımcı yapı.</span></li>
                <li className="flex gap-3"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#9A794C]" /><span>Kolay temizlenebilir yüzeyiyle günlük kullanıma uyum sağlar.</span></li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* 6 ÖZELLİK */}
      <section className="border-b border-[#D8D0C4] bg-[#F6F1E9] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#9A794C]">VERALAQ Premium Lake</span>
            <h2 className="mt-4 font-display text-4xl tracking-[-0.035em] text-[#2A2621] sm:text-5xl">6 Temel VERALAQ Özelliği</h2>
          </div>

          <div className="grid gap-px overflow-hidden border border-[#D8D0C4] bg-[#D8D0C4] sm:grid-cols-2 lg:grid-cols-3">
            {veralaqFeatures.map((feature) => (
              <article key={feature.id} className="bg-white p-7 sm:p-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C9B58C] bg-[#FAF7F1]">
                  <FeatureIcon featureId={feature.id} className="h-9 w-9 object-contain" />
                </div>
                <h3 className="mt-6 text-[15px] font-bold uppercase leading-6 tracking-[0.04em] text-[#2B2722]">{feature.shortDesc}</h3>
                <p className="mt-3 text-sm leading-6 text-[#756D63]">{feature.fullDesc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RENK KOLEKSİYONU */}
      <section className="border-b border-[#D8D0C4] bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-7 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-5">
            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#9A794C]">Renk Koleksiyonu</span>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-[-0.035em] text-[#29251F] sm:text-5xl">
              VERALAQ Premium Lake<br />Renk Koleksiyonu
            </h2>
            <p className="mt-6 text-sm leading-7 text-[#71695F]">
              Yüzey karakterini tamamlayan 20 renk seçeneğini inceleyin ve model detaylarında renk alternatiflerini karşılaştırın.
            </p>

            <div className="mt-8 grid grid-cols-4 gap-3 sm:grid-cols-8 lg:grid-cols-4">
              {previewColors.map((color) => (
                <Link
                  key={color.id}
                  to="/renkler"
                  className="group"
                  aria-label={`${color.displayName} rengini incele`}
                >
                  <span
                    className="block aspect-square border border-[#CFC6BA] transition-transform group-hover:-translate-y-1"
                    style={{ backgroundColor: color.colorHex }}
                  />
                  <span className="mt-2 block text-[8px] font-bold uppercase tracking-[0.1em] text-[#60584F]">{color.displayName}</span>
                </Link>
              ))}
            </div>

            <Link
              to="/renkler"
              className="mt-8 inline-flex items-center gap-3 border-b border-[#4A443D] pb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#342F2A]"
            >
              Tüm Renkleri Gör <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <div className="relative overflow-hidden border border-[#D8D0C4] bg-[#F1ECE4] p-7 sm:p-10">
              <div className="absolute -right-24 -top-24 h-56 w-56 rounded-full bg-[#E7DBCA] blur-3xl" />
              <div className="relative grid grid-cols-3 gap-4 sm:gap-6">
                <div className="translate-y-12 border border-[#D6CDC0] bg-white p-3 shadow-sm"><img src="/assets/models/damlatas/DAMLATAS.png" alt="Damlataş" className="w-full object-contain" /></div>
                <div className="border border-[#D6CDC0] bg-white p-3 shadow-sm"><img src="/assets/models/agora/AGORA.png" alt="Agora" className="w-full object-contain" /></div>
                <div className="translate-y-20 border border-[#D6CDC0] bg-white p-3 shadow-sm"><img src="/assets/models/kemer/KEMER-IBIZA.png" alt="Kemer" className="w-full object-contain" /></div>
              </div>
              <div className="relative mt-28 border-l-2 border-[#A9824B] bg-white/75 p-5 text-sm leading-6 text-[#625A50] backdrop-blur-sm">
                {colorDisclaimerText}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ÜRETİM GÜCÜ */}
      <section className="border-b border-[#D8D0C4] bg-[#F8F5EF] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#9A794C]">Üretim Gücü</span>
              <h2 className="mt-4 font-display text-4xl tracking-[-0.035em] text-[#29251F] sm:text-5xl">Teknolojiyle desteklenen üretim.</h2>
            </div>
            <Link to="/uretim-teknolojisi" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#4B453D]">
              Üretim Teknolojisini İncele <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Factory, value: '4.000 m²', title: 'Kapalı Üretim Alanı' },
              { icon: Bot, value: '5 Eksenli', title: 'Otomatik Boya Robotu' },
              { icon: Gauge, value: '12.000 m²/ay', title: 'Lake Üretim Kapasitesi' },
              { icon: Clock3, value: '20 İş Günü', title: 'Teslim Süresi' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="border border-[#D8D0C4] bg-white p-7">
                  <Icon className="h-6 w-6 text-[#8A6B40]" />
                  <div className="mt-8 font-display text-3xl tracking-[-0.03em] text-[#2A2621]">{item.value}</div>
                  <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#756D62]">{item.title}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* KATALOG CTA */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
          <div className="grid items-center gap-8 border border-[#D8D0C4] bg-[#EFE9DF] p-8 sm:p-10 md:grid-cols-[1fr_auto]">
            <div>
              <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#9A794C]">Dijital Katalog</span>
              <h3 className="mt-3 font-display text-3xl tracking-[-0.03em] text-[#29251F] sm:text-4xl">Tüm modelleri ve teknik detayları tek yerde inceleyin.</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/katalog-indir" className="inline-flex items-center gap-2 bg-[#25211D] px-5 py-3.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#3A342E]">
                <Download className="h-4 w-4" /> Katalog İndir
              </Link>
              <Link to="/iletisim" className="inline-flex items-center gap-2 border border-[#B9AD9E] bg-white px-5 py-3.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#2D2823] transition hover:bg-[#F8F5EF]">
                <PhoneCall className="h-4 w-4" /> İletişime Geçin
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
