import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowRight, Download, ShieldCheck } from 'lucide-react';
import { VeralaqLogo } from './VeralaqLogo';
import { siteSettings } from '../data/siteSettings';
import { colorDisclaimerText } from '../data/colors';
import { veralaqFeatures } from '../data/features';
import { FeatureIcon } from './FeatureIcon';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#D8D0C4] bg-[#F2EDE5] text-[#29251F]">
      <div className="border-b border-[#D8D0C4] bg-[#FBF9F5] py-6">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-5 md:grid-cols-3 lg:grid-cols-6">
          {veralaqFeatures.map((feature) => (
            <div key={feature.id} className="flex items-center gap-3">
              <FeatureIcon featureId={feature.id} className="h-9 w-9 shrink-0" />
              <span className="text-[9px] font-bold uppercase leading-snug tracking-[0.06em] text-[#3C3630]">{feature.shortDesc}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-14">
        <div className="grid gap-10 border-b border-[#D8D0C4] pb-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="inline-block bg-black px-2 py-1.5"><VeralaqLogo size="lg" showSubtext={true} /></div>
            <p className="mt-5 max-w-xs text-xs leading-6 text-[#70685E]">VERALAQ Premium Lake; yüzey dayanımı, renk koleksiyonu ve kontrollü üretim yaklaşımıyla mutfak ve mobilya kapaklarında premium bir çözüm sunar.</p>
            <div className="mt-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.1em] text-[#3D3731]"><ShieldCheck className="h-4 w-4 text-[#8A6B40]" /> Türkiye’de İlk: Lakenin Ötesi Yüzey Teknolojisi</div>
          </div>

          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.19em] text-[#8A6B40]">Hızlı Erişim</div>
            <ul className="mt-5 space-y-3 text-xs text-[#5F574E]">
              {[
                ['/modeller','Kapak Modelleri'], ['/renkler','Premium Lake Renk Koleksiyonu'], ['/ozellikler','VERALAQ Özellikleri'], ['/hakkimizda','Hakkımızda'], ['/uretim-teknolojisi','Üretim Gücü'], ['/vizyon','VERALAQ Vizyon']
              ].map(([to,label]) => <li key={to}><Link to={to} className="flex items-center gap-2 transition hover:text-[#8A6B40]"><ArrowRight className="h-3 w-3" />{label}</Link></li>)}
              <li><Link to="/katalog-indir" className="flex items-center gap-2 font-bold transition hover:text-[#8A6B40]"><Download className="h-3 w-3" />Katalog İndir</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.19em] text-[#8A6B40]">Fabrika & Showroom</div>
            <div className="mt-5 space-y-5 text-xs leading-6 text-[#665E55]">
              <div><div className="font-bold uppercase tracking-[0.08em] text-[#302B26]">Fabrika Adresi</div><p className="mt-1">{siteSettings.addressSummary}</p></div>
              <div className="border-t border-[#D8D0C4] pt-4"><div className="font-bold uppercase tracking-[0.08em] text-[#302B26]">Antalya Showroom</div><p className="mt-1">Akdeniz Sanayi Sitesi 5024. Sokak No: 56<br/>Kepez / ANTALYA</p></div>
              <div className="border-t border-[#D8D0C4] pt-4"><div className="font-bold uppercase tracking-[0.08em] text-[#302B26]">Isparta Showroom</div><p className="mt-1">Sanayi Mah. 153. Cadde 3229. Sokak No: 54/3<br/>Merkez / ISPARTA</p></div>
            </div>
          </div>

          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.19em] text-[#8A6B40]">İletişim & Danışma</div>
            <div className="mt-5 space-y-4 text-xs">
              <a href={`tel:${siteSettings.phone}`} className="flex items-center gap-3 font-bold text-[#302B26]"><Phone className="h-4 w-4 text-[#8A6B40]" />{siteSettings.formattedPhone}</a>
              <a href={`mailto:${siteSettings.email}`} className="flex items-center gap-3 text-[#665E55]"><Mail className="h-4 w-4 text-[#8A6B40]" />{siteSettings.email}</a>
              <div className="flex items-start gap-3 text-[#665E55]"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6B40]" />Antalya merkezli üretim ve showroom iletişimi.</div>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-4xl border-l-2 border-[#A9824B] bg-[#FBF9F5] px-5 py-4 text-center text-[11px] font-medium leading-6 text-[#5E564D]">{colorDisclaimerText}</div>
        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-[9px] font-bold uppercase tracking-[0.15em] text-[#857B70] md:flex-row"><div>© {new Date().getFullYear()} VERALAQ Premium Lake. Tüm Hakları Saklıdır.</div><div className="text-[#3A342E]">VERALAQ, LAKENİN ÖTESİ.</div></div>
      </div>
    </footer>
  );
};
