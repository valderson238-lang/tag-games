import React from 'react';

interface LowPolyBackgroundProps {
  className?: string;
  intensity?: 'vivid' | 'subtle';
}

/**
 * High-definition faceted low-poly mesh reproducing the exact cobalt-blue (#2B61AD / #3B77C5)
 * to deep plum-violet (#3F234B / #572E62) polygonal texture of the TAG Games visual identity,
 * enhanced with subtle specular facet edges for full-bleed viewport scale.
 */
export const LowPolyBackground: React.FC<LowPolyBackgroundProps> = ({
  className = '',
  intensity = 'vivid',
}) => {
  const opacityClass = intensity === 'vivid' ? 'opacity-100' : 'opacity-45';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${opacityClass} ${className}`}
    >
      <svg
        viewBox="0 0 1440 860"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="tagPolyBase" x1="0%" y1="0%" x2="100%" y2="25%">
            <stop offset="0%" stopColor="#265CA8" />
            <stop offset="45%" stopColor="#274686" />
            <stop offset="72%" stopColor="#3C224E" />
            <stop offset="100%" stopColor="#482152" />
          </linearGradient>
          <radialGradient id="tagBlueGlow" cx="22%" cy="32%" r="55%">
            <stop offset="0%" stopColor="#4C8FE3" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#265CA8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="tagVioletGlow" cx="84%" cy="28%" r="50%">
            <stop offset="0%" stopColor="#71337C" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#3F234B" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1440" height="860" fill="url(#tagPolyBase)" />

        {/* Facet grid with subtle hairline facet strokes for authentic 3D crystalline depth */}
        <g stroke="#ffffff" strokeOpacity="0.045" strokeWidth="0.75" strokeLinejoin="round">
          {/* Left Cobalt Blue Zone */}
          <polygon points="0,0 280,0 155,210" fill="#3D7DCD" />
          <polygon points="0,0 155,210 0,390" fill="#2E68B8" />
          <polygon points="280,0 540,0 375,185" fill="#4687D6" />
          <polygon points="280,0 375,185 155,210" fill="#2B61AD" />
          <polygon points="540,0 780,0 670,170" fill="#3470BF" />
          <polygon points="540,0 670,170 375,185" fill="#26569E" />

          <polygon points="0,390 155,210 290,440" fill="#24539A" />
          <polygon points="155,210 375,185 290,440" fill="#3775C4" />
          <polygon points="375,185 670,170 520,415" fill="#2B5EA9" />
          <polygon points="375,185 520,415 290,440" fill="#214C90" />

          {/* Center-Transition Royal Blue -> Indigo -> Plum */}
          <polygon points="780,0 1050,0 910,205" fill="#3A285B" />
          <polygon points="780,0 910,205 670,170" fill="#2D3976" />
          <polygon points="670,170 910,205 745,445" fill="#2B3067" />
          <polygon points="670,170 745,445 520,415" fill="#244A8D" />

          {/* Right Plum / Violet Zone */}
          <polygon points="1050,0 1440,0 1235,215" fill="#4F295B" />
          <polygon points="1050,0 1235,215 910,205" fill="#3F214C" />
          <polygon points="1440,0 1440,335 1235,215" fill="#5D3068" />

          <polygon points="910,205 1235,215 1075,470" fill="#482555" />
          <polygon points="910,205 1075,470 745,445" fill="#381F48" />
          <polygon points="1235,215 1440,335 1335,545" fill="#522B5F" />
          <polygon points="1235,215 1335,545 1075,470" fill="#3F214E" />

          {/* Mid-Lower Facets */}
          <polygon points="0,390 290,440 135,675" fill="#1D4584" />
          <polygon points="0,390 135,675 0,860" fill="#16366B" />
          <polygon points="290,440 520,415 415,660" fill="#2758A2" />
          <polygon points="290,440 415,660 135,675" fill="#1C407D" />

          <polygon points="520,415 745,445 655,695" fill="#253E7C" />
          <polygon points="520,415 655,695 415,660" fill="#204688" />

          <polygon points="745,445 1075,470 905,705" fill="#3A214B" />
          <polygon points="745,445 905,705 655,695" fill="#2A2656" />

          <polygon points="1075,470 1335,545 1170,760" fill="#482554" />
          <polygon points="1075,470 1170,760 905,705" fill="#361D43" />
          <polygon points="1335,545 1440,335 1440,860" fill="#3F1E4B" />
          <polygon points="1335,545 1440,860 1170,760" fill="#31193D" />

          {/* Bottom Anchor Facets */}
          <polygon points="0,860 135,675 330,860" fill="#142E5C" />
          <polygon points="135,675 415,660 330,860" fill="#1A3B73" />
          <polygon points="415,660 655,695 550,860" fill="#1F3E7A" />
          <polygon points="415,660 550,860 330,860" fill="#183367" />
          <polygon points="655,695 905,705 810,860" fill="#26224E" />
          <polygon points="655,695 810,860 550,860" fill="#1E2D5E" />
          <polygon points="905,705 1170,760 1070,860" fill="#30183C" />
          <polygon points="905,705 1070,860 810,860" fill="#28193B" />
          <polygon points="1170,760 1440,860 1070,860" fill="#281334" />
        </g>

        <rect width="1440" height="860" fill="url(#tagBlueGlow)" />
        <rect width="1440" height="860" fill="url(#tagVioletGlow)" />
      </svg>
    </div>
  );
};
