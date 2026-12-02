interface BrandLogoMarkProps {
  brandId: string;
  isActive?: boolean;
}

export function BrandLogoMark({ brandId, isActive = false }: BrandLogoMarkProps) {
  const primary = isActive ? '#ffc11e' : '#00193d';
  const accent = isActive ? '#ffffff' : '#ffc11e';
  const textFill = isActive ? '#ffffff' : '#00193d';
  const subTextFill = isActive ? '#cbd5e1' : '#64748b';

  switch (brandId) {
    case 'asics':
      return (
        <svg
          viewBox="0 0 180 48"
          className="h-10 w-auto max-w-full"
          role="img"
          aria-label="Logo ASICS"
        >
          {/* Stylized spiral-A athletics mark */}
          <path
            d="M26 10c-8.5 0-15 6.2-15 14.2 0 7.2 5.4 12.8 12.6 12.8 5.2 0 9.4-2.8 11.4-7.2h-5.6c-1.3 1.9-3.2 2.9-5.6 2.9-4.1 0-7.2-3.2-7.2-7.8 0-5.1 3.9-9.7 9.4-9.7 3.8 0 6.5 2 7.5 5.2h5.3C37.6 14 32.7 10 26 10z"
            fill={primary}
          />
          <circle cx="24" cy="24" r="3.4" fill={accent} />
          <text
            x="48"
            y="31"
            fill={textFill}
            fontFamily="Barlow Condensed, sans-serif"
            fontSize="26"
            fontWeight="800"
            fontStyle="italic"
            letterSpacing="1.5"
          >
            asics
          </text>
        </svg>
      );

    case 'fixch':
      return (
        <svg
          viewBox="0 0 180 48"
          className="h-10 w-auto max-w-full"
          role="img"
          aria-label="Logo FIXCH"
        >
          {/* Dynamic court wing mark */}
          <polygon points="10,34 22,12 31,12 19,34" fill={primary} />
          <polygon points="23,34 31,19 38,19 30,34" fill={accent} />
          <text
            x="46"
            y="32"
            fill={textFill}
            fontFamily="Barlow Condensed, sans-serif"
            fontSize="27"
            fontWeight="800"
            letterSpacing="2"
          >
            FIXCH
          </text>
        </svg>
      );

    case 'susu-mbok-darmi':
      return (
        <svg
          viewBox="0 0 210 48"
          className="h-10 w-auto max-w-full"
          role="img"
          aria-label="Logo Susu Mbok Darmi"
        >
          {/* Fresh milk bottle badge */}
          <rect
            x="10"
            y="10"
            width="24"
            height="28"
            rx="6"
            fill="none"
            stroke={primary}
            strokeWidth="2.4"
          />
          <path
            d="M17 10V7h10v3M14 23c3-2.5 5 2.5 8 0s5 2.5 8 0"
            fill="none"
            stroke={accent}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <text
            x="44"
            y="22"
            fill={textFill}
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontSize="12"
            fontWeight="800"
            letterSpacing="0.4"
          >
            SUSU MBOK
          </text>
          <text
            x="44"
            y="37"
            fill={isActive ? '#ffc11e' : '#00193d'}
            fontFamily="Barlow Condensed, sans-serif"
            fontSize="18"
            fontWeight="800"
            letterSpacing="1.2"
          >
            DARMI
          </text>
        </svg>
      );

    case 'bebek-hj-slamet':
      return (
        <svg
          viewBox="0 0 220 48"
          className="h-10 w-auto max-w-full"
          role="img"
          aria-label="Logo Bebek Hj. Slamet"
        >
          {/* Heritage culinary emblem */}
          <circle
            cx="23"
            cy="24"
            r="14"
            fill="none"
            stroke={primary}
            strokeWidth="2.4"
          />
          <circle cx="23" cy="24" r="9.5" fill={accent} opacity="0.22" />
          <text
            x="23"
            y="28"
            textAnchor="middle"
            fill={textFill}
            fontFamily="Barlow Condensed, sans-serif"
            fontSize="13"
            fontWeight="800"
          >
            HS
          </text>
          <text
            x="45"
            y="22"
            fill={subTextFill}
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontSize="10.5"
            fontWeight="700"
            letterSpacing="1.1"
          >
            BEBEK GORENG
          </text>
          <text
            x="45"
            y="37"
            fill={textFill}
            fontFamily="Barlow Condensed, sans-serif"
            fontSize="17"
            fontWeight="800"
            letterSpacing="0.8"
          >
            HJ. SLAMET
          </text>
        </svg>
      );

    case 'trans7':
      return (
        <svg
          viewBox="0 0 185 48"
          className="h-10 w-auto max-w-full"
          role="img"
          aria-label="Logo TRANS7"
        >
          <rect x="8" y="10" width="32" height="28" rx="5" fill={primary} />
          <text
            x="24"
            y="31"
            textAnchor="middle"
            fill={accent}
            fontFamily="Barlow Condensed, sans-serif"
            fontSize="22"
            fontWeight="800"
          >
            7
          </text>
          <text
            x="48"
            y="32"
            fill={textFill}
            fontFamily="Barlow Condensed, sans-serif"
            fontSize="26"
            fontWeight="800"
            letterSpacing="1.4"
          >
            TRANS<tspan fill={isActive ? '#ffc11e' : '#00193d'}>7</tspan>
          </text>
        </svg>
      );

    case 'sctv':
      return (
        <svg
          viewBox="0 0 185 48"
          className="h-10 w-auto max-w-full"
          role="img"
          aria-label="Logo SCTV"
        >
          {/* Radiant broadcast arc emblem */}
          <circle cx="24" cy="24" r="13" fill="none" stroke={primary} strokeWidth="2.4" />
          <path
            d="M15 24a9 9 0 0 1 18 0"
            fill="none"
            stroke={accent}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="24" cy="25" r="3.5" fill={primary} />
          <text
            x="46"
            y="32"
            fill={textFill}
            fontFamily="Barlow Condensed, sans-serif"
            fontSize="27"
            fontWeight="800"
            letterSpacing="1.8"
          >
            SCTV
          </text>
        </svg>
      );

    case 'cleo':
    default:
      return (
        <svg
          viewBox="0 0 170 48"
          className="h-10 w-auto max-w-full"
          role="img"
          aria-label="Logo Cleo Pure Water"
        >
          {/* Pure water droplet & oxygen ring */}
          <path
            d="M22 9c0 0-10 11.2-10 18.2A10 10 0 0 0 32 27.2C32 20.2 22 9 22 9z"
            fill="none"
            stroke={primary}
            strokeWidth="2.5"
          />
          <circle cx="22" cy="27" r="3.6" fill={accent} />
          <text
            x="42"
            y="30"
            fill={textFill}
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontSize="22"
            fontWeight="800"
            letterSpacing="-0.5"
          >
            cleo
          </text>
          <text
            x="92"
            y="29"
            fill={subTextFill}
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontSize="9.5"
            fontWeight="600"
            letterSpacing="0.8"
          >
            PURE
          </text>
        </svg>
      );
  }
}
