import React from 'react';
import { CountryCode } from '../types/dragon';

interface CountryFlagProps {
  code: CountryCode;
  country: string;
  className?: string;
}

export const CountryFlag: React.FC<CountryFlagProps> = ({
  code,
  country,
  className = 'w-6 h-4',
}) => {
  const renderFlagContent = () => {
    switch (code) {
      case 'VN':
        return (
          <>
            <rect width="30" height="20" fill="#DA251D" />
            <polygon
              points="15,4.2 16.5,8.7 21.2,8.7 17.4,11.5 18.8,16 15,13.2 11.2,16 12.6,11.5 8.8,8.7 13.5,8.7"
              fill="#FFFF00"
            />
          </>
        );
      case 'CN':
        return (
          <>
            <rect width="30" height="20" fill="#DE2910" />
            <polygon points="5.5,3 6.3,5.4 8.8,5.4 6.8,6.8 7.5,9.2 5.5,7.8 3.5,9.2 4.2,6.8 2.2,5.4 4.7,5.4" fill="#FFDE00" />
            <circle cx="10.5" cy="3" r="0.65" fill="#FFDE00" />
            <circle cx="12" cy="5" r="0.65" fill="#FFDE00" />
            <circle cx="12" cy="7.5" r="0.65" fill="#FFDE00" />
            <circle cx="10.5" cy="9.5" r="0.65" fill="#FFDE00" />
          </>
        );
      case 'GB':
        return (
          <>
            <rect width="30" height="20" fill="#012169" />
            <path d="M0,0 L30,20 M30,0 L0,20" stroke="#FFFFFF" strokeWidth="3.5" />
            <path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" strokeWidth="1.6" />
            <path d="M15,0 V20 M0,10 H30" stroke="#FFFFFF" strokeWidth="5.5" />
            <path d="M15,0 V20 M0,10 H30" stroke="#C8102E" strokeWidth="3.2" />
          </>
        );
      case 'JP':
        return (
          <>
            <rect width="30" height="20" fill="#FFFFFF" />
            <circle cx="15" cy="10" r="5" fill="#BC002D" />
          </>
        );
      case 'MX':
        return (
          <>
            <rect width="10" height="20" fill="#006847" />
            <rect x="10" width="10" height="20" fill="#FFFFFF" />
            <rect x="20" width="10" height="20" fill="#CE1126" />
            <circle cx="15" cy="10" r="2.2" fill="#78350F" />
          </>
        );
      case 'NO':
        return (
          <>
            <rect width="30" height="20" fill="#BA0C2F" />
            <rect x="7" width="5" height="20" fill="#FFFFFF" />
            <rect y="7.5" width="30" height="5" fill="#FFFFFF" />
            <rect x="8.2" width="2.6" height="20" fill="#00205B" />
            <rect y="8.7" width="30" height="2.6" fill="#00205B" />
          </>
        );
      case 'RU':
        return (
          <>
            <rect width="30" height="6.67" fill="#FFFFFF" />
            <rect y="6.67" width="30" height="6.67" fill="#1D4ED8" />
            <rect y="13.34" width="30" height="6.66" fill="#B91C1C" />
          </>
        );
      case 'KR':
        return (
          <>
            <rect width="30" height="20" fill="#FFFFFF" />
            <path d="M15,5 A5,5 0 0,1 15,15 A2.5,2.5 0 0,1 15,10 A2.5,2.5 0 0,0 15,5 Z" fill="#C8102E" />
            <path d="M15,15 A5,5 0 0,1 15,5 A2.5,2.5 0 0,1 15,10 A2.5,2.5 0 0,0 15,15 Z" fill="#003478" />
            <line x1="6" y1="5" x2="9" y2="3" stroke="#1C1917" strokeWidth="1.1" />
            <line x1="21" y1="3" x2="24" y2="5" stroke="#1C1917" strokeWidth="1.1" />
            <line x1="6" y1="15" x2="9" y2="17" stroke="#1C1917" strokeWidth="1.1" />
            <line x1="21" y1="17" x2="24" y2="15" stroke="#1C1917" strokeWidth="1.1" />
          </>
        );
      case 'IN':
        return (
          <>
            <rect width="30" height="6.67" fill="#FF9933" />
            <rect y="6.67" width="30" height="6.67" fill="#FFFFFF" />
            <rect y="13.34" width="30" height="6.66" fill="#138808" />
            <circle cx="15" cy="10" r="2.2" fill="none" stroke="#000080" strokeWidth="0.9" />
          </>
        );
      case 'DE':
        return (
          <>
            <rect width="30" height="6.67" fill="#1C1917" />
            <rect y="6.67" width="30" height="6.67" fill="#B91C1C" />
            <rect y="13.34" width="30" height="6.66" fill="#D97706" />
          </>
        );
      case 'IL':
        return (
          <>
            <rect width="30" height="20" fill="#FFFFFF" />
            <rect y="2.5" width="30" height="2.6" fill="#0038B8" />
            <rect y="14.9" width="30" height="2.6" fill="#0038B8" />
            <polygon points="15,6.3 18.2,11.9 11.8,11.9" fill="none" stroke="#0038B8" strokeWidth="1" />
            <polygon points="15,13.7 18.2,8.1 11.8,8.1" fill="none" stroke="#0038B8" strokeWidth="1" />
          </>
        );
      case 'TH':
        return (
          <>
            <rect width="30" height="3.33" fill="#A51931" />
            <rect y="3.33" width="30" height="3.33" fill="#FFFFFF" />
            <rect y="6.66" width="30" height="6.68" fill="#2D2A4A" />
            <rect y="13.34" width="30" height="3.33" fill="#FFFFFF" />
            <rect y="16.67" width="30" height="3.33" fill="#A51931" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 30 20"
      aria-label={`Quốc kỳ ${country}`}
      role="img"
      className={`${className} shrink-0 border border-[#1C1917]/15 rounded-[2px]`}
    >
      {renderFlagContent()}
    </svg>
  );
};
