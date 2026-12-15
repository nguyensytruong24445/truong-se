import React from 'react';
import { DragonSpec } from '../types/dragon';

interface DragonAnatomySvgProps {
  dragon: DragonSpec;
  compact?: boolean;
}

export const DragonAnatomySvg: React.FC<DragonAnatomySvgProps> = ({
  dragon,
  compact = false,
}) => {
  const renderDragonSilhouette = () => {
    switch (dragon.bodyType) {
      case 'western-winged':
        // 4 legs + broad bat wings
        return (
          <g>
            {/* Wings */}
            <path
              d="M175,92 L120,38 C160,34 215,44 252,70 L215,102 Z"
              fill="#9A3412"
              fillOpacity="0.22"
              stroke="#1C1917"
              strokeWidth="1.5"
            />
            <path d="M120,38 L184,96 M160,40 L198,96 M206,52 L208,98" stroke="#1C1917" strokeWidth="1" />
            {/* Body & Tail */}
            <path
              d="M108,82 C122,74 136,80 144,96 C168,94 202,94 232,108 C264,122 296,136 336,120 L344,114 L334,128 C294,148 256,136 226,122 L152,120 C138,118 124,104 114,96 Z"
              fill="#D6CEBE"
              stroke="#1C1917"
              strokeWidth="1.6"
            />
            {/* Horned head */}
            <path d="M114,78 L92,82 L96,90 L118,90 Z" fill="#D6CEBE" stroke="#1C1917" strokeWidth="1.4" />
            <path d="M112,78 L124,62 M116,80 L130,68" stroke="#1C1917" strokeWidth="1.4" />
            {/* 4 muscular legs */}
            <path d="M156,118 L148,158 L162,158 L168,120" fill="#EBE6DF" stroke="#1C1917" strokeWidth="1.4" />
            <path d="M214,120 L210,158 L224,158 L226,122" fill="#EBE6DF" stroke="#1C1917" strokeWidth="1.4" />
          </g>
        );

      case 'nordic-lindworm':
        // Heavy armored serpentine body with 2 powerful front forelimbs, no wings
        return (
          <g>
            {/* Armored thick serpentine body */}
            <path
              d="M95,86 C115,70 145,84 166,114 C188,142 222,146 254,132 C286,118 320,132 346,144 L330,154 C298,146 274,134 246,148 C212,162 176,154 152,126 C132,100 112,96 95,98 Z"
              fill="#57534E"
              fillOpacity="0.3"
              stroke="#1C1917"
              strokeWidth="1.6"
            />
            {/* Dorsal iron plates */}
            <path
              d="M116,78 L124,69 L132,80 L142,74 L148,88 L158,86 L164,102"
              fill="none"
              stroke="#9A3412"
              strokeWidth="1.4"
            />
            {/* Two strong front limbs */}
            <path d="M134,108 L124,158 L140,158 L148,116" fill="#D6CEBE" stroke="#1C1917" strokeWidth="1.5" />
            <path d="M150,116 L144,158 L158,158 L160,124" fill="#D6CEBE" stroke="#1C1917" strokeWidth="1.5" />
          </g>
        );

      case 'multi-headed':
        // Zmey Gorynych: 3 distinct heads on long necks + wings + 2 hind legs
        return (
          <g>
            {/* Wings */}
            <path
              d="M215,96 L278,44 C252,42 214,56 188,82 Z"
              fill="#9A3412"
              fillOpacity="0.2"
              stroke="#1C1917"
              strokeWidth="1.5"
            />
            {/* Three necks & heads */}
            <path d="M178,104 C162,76 142,56 118,54" fill="none" stroke="#1C1917" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M182,102 C174,70 166,44 152,36" fill="none" stroke="#1C1917" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M188,104 C194,76 204,54 218,46" fill="none" stroke="#1C1917" strokeWidth="5.5" strokeLinecap="round" />
            <circle cx="114" cy="54" r="7" fill="#D6CEBE" stroke="#1C1917" strokeWidth="1.4" />
            <circle cx="150" cy="36" r="7" fill="#D6CEBE" stroke="#1C1917" strokeWidth="1.4" />
            <circle cx="220" cy="46" r="7" fill="#D6CEBE" stroke="#1C1917" strokeWidth="1.4" />
            {/* Torso + 2 hind legs + tail */}
            <ellipse cx="204" cy="116" rx="34" ry="20" fill="#D6CEBE" stroke="#1C1917" strokeWidth="1.6" />
            <path d="M236,122 C270,132 308,144 342,130" fill="none" stroke="#1C1917" strokeWidth="5" strokeLinecap="round" />
            <path d="M192,134 L184,158 L198,158 L204,136" fill="#EBE6DF" stroke="#1C1917" strokeWidth="1.4" />
            <path d="M216,134 L214,158 L228,158 L226,134" fill="#EBE6DF" stroke="#1C1917" strokeWidth="1.4" />
          </g>
        );

      case 'naga-hooded':
        // Vritra / Phaya Naga: towering cobra hood & long coiled body
        return (
          <g>
            {/* Coiled base */}
            <ellipse cx="215" cy="146" rx="76" ry="13" fill="#D6CEBE" stroke="#1C1917" strokeWidth="1.6" />
            <ellipse cx="210" cy="134" rx="58" ry="11" fill="#EBE6DF" stroke="#1C1917" strokeWidth="1.5" />
            {/* Towering neck & flared cobra hood / flame crest */}
            <path
              d="M174,134 C168,108 164,84 156,66 C144,68 134,58 138,44 C144,32 166,30 176,42 C188,56 182,78 190,134 Z"
              fill="#9A3412"
              fillOpacity="0.22"
              stroke="#1C1917"
              strokeWidth="1.6"
            />
            {/* Crown / flame crest */}
            <path d="M150,34 L156,18 L164,34" fill="#D97706" fillOpacity="0.45" stroke="#1C1917" strokeWidth="1.2" />
            {/* Tail sweep */}
            <path d="M290,146 C318,146 338,136 348,124" fill="none" stroke="#1C1917" strokeWidth="4" strokeLinecap="round" />
          </g>
        );

      case 'alpine-wyrm':
        // Tatzelwurm: compact cat-headed lizard-serpent with 2 front legs
        return (
          <g>
            {/* Short stout body */}
            <path
              d="M138,118 C164,106 208,108 242,126 C272,140 296,144 318,142 C296,154 258,154 224,144 C188,134 156,134 138,132 Z"
              fill="#D6CEBE"
              stroke="#1C1917"
              strokeWidth="1.6"
            />
            {/* Cat-like head with ear tufts */}
            <circle cx="132" cy="120" r="14" fill="#D6CEBE" stroke="#1C1917" strokeWidth="1.5" />
            <polygon points="122,108 118,96 128,105" fill="#9A3412" fillOpacity="0.4" stroke="#1C1917" strokeWidth="1.2" />
            <polygon points="136,107 142,96 144,109" fill="#9A3412" fillOpacity="0.4" stroke="#1C1917" strokeWidth="1.2" />
            {/* Front digging claws */}
            <path d="M156,132 L148,158 L162,158 L168,134" fill="#EBE6DF" stroke="#1C1917" strokeWidth="1.4" />
          </g>
        );

      case 'leviathan-sea':
        // Leviathan: colossal marine sea dragon with armored scales & wide fins
        return (
          <g>
            {/* Water surface */}
            <path
              d="M55,112 Q95,104 135,112 T215,112 T295,112 T365,112"
              fill="none"
              stroke="#1E3A8A"
              strokeOpacity="0.45"
              strokeWidth="1.3"
            />
            {/* Massive sea-dragon body */}
            <path
              d="M84,102 C110,82 154,84 192,102 C230,120 274,122 314,96 C332,86 348,88 358,98 C340,122 292,144 236,138 C184,132 132,126 84,114 Z"
              fill="#1E3A8A"
              fillOpacity="0.2"
              stroke="#1C1917"
              strokeWidth="1.6"
            />
            {/* Pectoral mega-fin */}
            <path
              d="M154,116 L176,154 L208,142 L182,118 Z"
              fill="#D6CEBE"
              stroke="#1C1917"
              strokeWidth="1.4"
            />
            {/* Serrated dorsal crest */}
            <path
              d="M126,87 L134,76 L142,86 L152,75 L160,88 L172,78 L180,94"
              fill="none"
              stroke="#9A3412"
              strokeWidth="1.4"
            />
          </g>
        );

      case 'feathered-serpent':
        // Quetzalcoatl: undulating feathered serpent without legs
        return (
          <g>
            <path
              d="M92,90 C118,58 156,64 176,104 C196,144 232,144 256,104 C278,66 312,68 338,94"
              fill="none"
              stroke="#14532D"
              strokeWidth="16"
              strokeLinecap="round"
              strokeOpacity="0.35"
            />
            <path
              d="M92,90 C118,58 156,64 176,104 C196,144 232,144 256,104 C278,66 312,68 338,94"
              fill="none"
              stroke="#1C1917"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Plume head crest */}
            <path d="M92,84 L68,72 M95,88 L68,86 M98,94 L72,100" stroke="#14532D" strokeWidth="1.8" />
          </g>
        );

      default:
        // eastern-serpentine (Vietnam, China, Japan, Korea): S-curve cloud dragon with 4 clawed limbs
        return (
          <g>
            <path
              d="M94,76 C126,56 154,76 174,104 C194,132 224,138 248,110 C272,82 302,84 334,108"
              fill="none"
              stroke="#9A3412"
              strokeOpacity="0.28"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M94,76 C126,56 154,76 174,104 C194,132 224,138 248,110 C272,82 302,84 334,108"
              fill="none"
              stroke="#1C1917"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* 4 limbs */}
            <path d="M148,86 L138,116 M138,116 L130,122 M138,116 L146,122" stroke="#1C1917" strokeWidth="1.4" />
            <path d="M254,104 L264,134 M264,134 L256,140 M264,134 L272,140" stroke="#1C1917" strokeWidth="1.4" />
            {/* Whiskers & crest */}
            <path d="M90,74 L74,64 M90,78 L72,82" stroke="#9A3412" strokeWidth="1.3" />
          </g>
        );
    }
  };

  return (
    <div className="archival-grid-bg relative w-full h-full flex flex-col justify-between p-4 select-none overflow-hidden">
      <div className="flex items-center justify-between text-[11px] font-mono text-[#57534E] tracking-wide">
        <span>GIẢI PHẪU HÌNH THÁI · {dragon.catalogCode}</span>
        <span className="tabular-nums">{dragon.sizeDisplay}</span>
      </div>

      <svg
        viewBox="0 0 420 185"
        className="w-full h-auto my-auto"
        role="img"
        aria-label={`Sơ đồ kiểu dáng và tỷ lệ kích thước của ${dragon.nameVi}`}
      >
        {/* Ground datum */}
        <line
          x1="40"
          y1="160"
          x2="380"
          y2="160"
          stroke="#1C1917"
          strokeOpacity="0.24"
          strokeWidth="1"
          strokeDasharray="4 3"
        />

        {renderDragonSilhouette()}

        {/* Human scale silhouette (1.75 m) on left for size perception */}
        {!compact && (
          <g>
            <circle cx="58" cy="138" r="3" fill="#57534E" />
            <line x1="58" y1="141" x2="58" y2="152" stroke="#57534E" strokeWidth="2" />
            <line x1="58" y1="152" x2="54" y2="160" stroke="#57534E" strokeWidth="1.5" />
            <line x1="58" y1="152" x2="62" y2="160" stroke="#57534E" strokeWidth="1.5" />
            <text x="44" y="174" className="font-mono text-[8px]" fill="#57534E">
              NGƯỜI 1.75M
            </text>

            {/* Total length measurement bar */}
            <line x1="94" y1="171" x2="344" y2="171" stroke="#9A3412" strokeWidth="1" />
            <line x1="94" y1="167" x2="94" y2="175" stroke="#9A3412" strokeWidth="1" />
            <line x1="344" y1="167" x2="344" y2="175" stroke="#9A3412" strokeWidth="1" />
            <text x="184" y="182" className="font-mono text-[9px]" fill="#9A3412" fontWeight="500">
              CHIỀU DÀI: {dragon.lengthM}
            </text>
          </g>
        )}
      </svg>

      <div className="flex items-center justify-between text-[11px] font-mono text-[#57534E] border-t border-[#1C1917]/10 pt-2">
        <span className="truncate max-w-[62%]">{dragon.styleLabel}</span>
        <span className="tabular-nums shrink-0">{dragon.weightDisplay}</span>
      </div>
    </div>
  );
};
