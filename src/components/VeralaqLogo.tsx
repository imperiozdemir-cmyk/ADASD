import React from 'react';

interface VeralaqLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtext?: boolean;
}

export const VeralaqLogo: React.FC<VeralaqLogoProps> = ({
  className = '',
}) => {
  return (
    <div
      className={`inline-flex items-center justify-center bg-[#000000] ${className}`}
      style={{ backgroundColor: '#000000' }}
    >
      <img
        src="/assets/brand/veralaq-logo-navbar.png"
        alt="VERALAQ Premium Lake"
        className="veralaq-logo w-[175px] sm:w-[235px] max-w-full h-auto block"
        style={{
          objectFit: 'contain',
        }}
      />
    </div>
  );
};





