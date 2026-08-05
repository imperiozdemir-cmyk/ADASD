import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, AlertCircle, Check } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { veralaqColors, colorDisclaimerText } from '../data/colors';
import { veralaqProducts } from '../data/products';
import { DoorRenderer } from '../components/DoorRenderer';

export const ColorCollectionPage: React.FC = () => {
  const [activeColor, setActiveColor] = useState(veralaqColors[0]);
  const [selectedSampleModel, setSelectedSampleModel] = useState(veralaqProducts[0]);
  return (
    <div className="page-shell">
      <PageHero eyebrow="20 Özel Renk" title="VERALAQ Premium Lake Renk Koleksiyonu" description="VERALAQ renklerini model üzerinde inceleyin ve seçtiğiniz tonu farklı kapak formlarıyla karşılaştırın." />

      <section className="section-block">
        <div className="page-wrap">
          <div className="mb-10 flex items-start gap-4 border-l-4 border-[#A9824B] bg-[#FFFDF9] p-6 shadow-[0_10px_30px_rgba(70,55,35,.04)]">
            <AlertCircle className="mt-0.5 h-6 w-6 shrink-0 text-[#8A6B40]" />
            <div><div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8A6B40]">Önemli Renk Uyarısı</div><p className="mt-2 text-[14px] font-medium leading-7 text-[#4E4740]">{colorDisclaimerText}</p></div>
          </div>

          <div className="grid overflow-hidden border border-[#D8D0C4] bg-white lg:grid-cols-[0.88fr_1.12fr]">
            <div className="bg-[#F2EDE5] p-7 sm:p-10">
              <div className="section-kicker">Seçilen Renk</div>
              <h2 className="mt-3 font-display text-5xl tracking-[-0.04em] text-[#29251F]">{activeColor.displayName}</h2>
              <div className="mt-8 text-[9px] font-bold uppercase tracking-[0.18em] text-[#6C645A]">Örnek Kapak Modeli Değiştir</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {veralaqProducts.slice(0, 6).map((model) => <button key={model.id} onClick={() => setSelectedSampleModel(model)} className={`border px-3 py-2 text-[9px] font-bold uppercase tracking-[0.13em] transition ${selectedSampleModel.id === model.id ? 'border-[#2B2722] bg-[#2B2722] text-white' : 'border-[#CFC5B8] bg-white/65 text-[#625A50] hover:bg-white'}`}>{model.modelName}</button>)}
              </div>
              <Link to={`/modeller/${selectedSampleModel.slug}`} className="premium-button-outline mt-8">{selectedSampleModel.modelName} Detayı <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="flex min-h-[560px] items-center justify-center bg-[#FBF9F5] p-5 sm:p-8"><div className="w-full max-w-md"><DoorRenderer modelSlug={selectedSampleModel.slug} colorHex={activeColor.colorHex} colorName={activeColor.displayName} aspectRatio="standard" /></div></div>
          </div>
        </div>
      </section>

      <section className="section-block bg-white">
        <div className="page-wrap">
          <div className="mb-9"><div className="section-kicker">Renk Tonları</div><h2 className="section-title">20 VERALAQ rengi.</h2></div>
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-4 lg:grid-cols-5">
            {veralaqColors.map((color) => (
              <button key={color.id} onClick={() => setActiveColor(color)} className={`group text-left border bg-[#FBF9F5] p-3 transition ${activeColor.id === color.id ? 'border-[#2B2722] shadow-[0_14px_30px_rgba(60,48,35,.08)]' : 'border-[#D8D0C4] hover:border-[#A99C8C]'}`}>
                <div className="relative aspect-[1.15/1] border border-black/10" style={{ backgroundColor: color.colorHex }}>{activeColor.id === color.id && <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center bg-white/85"><Check className="h-4 w-4" /></span>}</div>
                <h3 className="mt-4 text-[15px] font-bold uppercase tracking-[0.08em] text-[#2E2924] sm:text-base">{color.displayName}</h3>
                <div className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[#857B70]">VERALAQ Premium Lake</div>
                <div className="mt-4 border-t border-[#D8D0C4] pt-3 text-[9px] font-bold uppercase tracking-[0.17em] text-[#4D4640]">Seç</div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
