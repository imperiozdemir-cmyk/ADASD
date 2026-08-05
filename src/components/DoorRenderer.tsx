import React, { useEffect, useState } from 'react';

import damlatasImage from '../assets/models/damlatas.png';
import kemerImage from '../assets/models/kemer.png';
import phaselisImage from '../assets/models/phaselis.png';
import yesemekImage from '../assets/models/yesemek.png';
import agoraImage from '../assets/models/agora.png';
import duzImage from '../assets/models/duz.png';
import taramaImage from '../assets/models/tarama.png';
import adrasanImage from '../assets/models/adrasan.png';
import demreImage from '../assets/models/demre.png';
import termessosImage from '../assets/models/termessos.png';
import uKulpImage from '../assets/models/u-kulp.png';

const SILYON_IMAGE = 'data:image/webp;base64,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';

interface DoorRendererProps {
  modelSlug: string;
  colorHex: string;
  colorName: string;
  className?: string;
  aspectRatio?: 'standard' | 'tall' | 'drawer';
}

const PHOTO_MODELS: Record<string, { src: string; alt: string }> = {
  damlatas: {
    src: damlatasImage,
    alt: 'VERALAQ DAMLATAŞ Kapak Modeli',
  },
  silyon: {
    src: SILYON_IMAGE,
    alt: 'VERALAQ SİLYON Kapak Modeli',
  },
  kemer: {
    src: kemerImage,
    alt: 'VERALAQ KEMER Kapak Modeli',
  },
  phaselis: {
    src: phaselisImage,
    alt: 'VERALAQ PHASELİS Kapak Modeli',
  },
  yesemek: {
    src: yesemekImage,
    alt: 'VERALAQ YESEMEK Kapak Modeli',
  },
  agora: {
    src: agoraImage,
    alt: 'VERALAQ AGORA Kapak Modeli',
  },
  duz: {
    src: duzImage,
    alt: 'VERALAQ DÜZ Kapak Modeli',
  },
  tarama: {
    src: taramaImage,
    alt: 'VERALAQ TARAMA Kapak Modeli',
  },
  adrasan: {
    src: adrasanImage,
    alt: 'VERALAQ ADRASAN Kapak Modeli',
  },
  demre: {
    src: demreImage,
    alt: 'VERALAQ DEMRE Kapak Modeli',
  },
  termessos: {
    src: termessosImage,
    alt: 'VERALAQ TERMESSOS Kapak Modeli',
  },
  'u-kulp': {
    src: uKulpImage,
    alt: 'VERALAQ U KULP Kapak Modeli',
  },
};

export const DoorRenderer: React.FC<DoorRendererProps> = ({
  modelSlug,
  colorHex,
  colorName,
  className = '',
  aspectRatio = 'standard',
}) => {
  const [hasImgError, setHasImgError] = useState(false);

  const normalizedModelSlug = modelSlug
    .trim()
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i');

  const photoConfig = PHOTO_MODELS[normalizedModelSlug];

  useEffect(() => {
    setHasImgError(false);
  }, [modelSlug, photoConfig?.src]);

  const frameHeight =
    aspectRatio === 'tall' ? 560 : aspectRatio === 'drawer' ? 260 : 500;

  return (
    <div
      className={`relative flex flex-col items-center justify-center p-2 bg-[#F5F5F0] border border-[#D1D1CB] ${className}`}
    >
      <div
        className="relative flex items-center justify-center overflow-hidden bg-white p-0 w-full"
        style={{ width: '100%', maxWidth: '480px', height: `${frameHeight}px` }}
      >
        {photoConfig && !hasImgError ? (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* ANA RENK:
                Kaynak model fotoğrafının eski rengi burada kullanılmaz.
                Seçilen HEX doğrudan kapağın alfa maskesine uygulanır. */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundColor: colorHex,
                WebkitMaskImage: `url("${photoConfig.src}")`,
                maskImage: `url("${photoConfig.src}")`,
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center',
                maskPosition: 'center',
                WebkitMaskSize: 'contain',
                maskSize: 'contain',
              }}
            />

            {/* NÖTR IŞIK / GÖLGE:
                Tüm masterlar önceden gri gölge haritasına normalize edildi.
                Bu katman sadece CNC derinliğini koyulaştırır; renk tonunu değiştirmez. */}
            <img
              key={`${normalizedModelSlug}-${photoConfig.src}`}
              src={photoConfig.src}
              alt={photoConfig.alt}
              className="absolute inset-0 w-full h-full object-contain block pointer-events-none"
              style={{
                mixBlendMode: 'multiply',
              }}
              onError={() => setHasImgError(true)}
            />
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center p-6 text-center bg-[#FAFAFA] border border-dashed border-[#D1D1CB]">
            <span className="text-xs font-medium tracking-wide text-[#666666]">
              Gerçek ürün görseli hazırlanıyor
            </span>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center gap-2 w-full max-w-[480px] px-1">
        <span
          className="w-4 h-4 rounded-full border border-black/20 shrink-0"
          style={{ backgroundColor: colorHex }}
        />
        <span className="font-semibold uppercase tracking-wider text-[11px] text-[#1A1A1A]">
          {colorName}
        </span>
      </div>
    </div>
  );
};
