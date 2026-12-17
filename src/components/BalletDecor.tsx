import React from 'react';
import { PracticeVideo } from '../types';

export const PointeShoesIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 20,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M11.2 11.5C10.2 14.2 9.4 18.8 10 23.4C10.3 25.4 11.6 26.5 13 26.5C14.3 26.5 14.9 25.1 14.7 23C14.4 19.6 13.7 14.4 12.9 11.5H11.2Z"
      stroke="#B887A5"
      strokeWidth="1.6"
      fill="#F6E6E9"
    />
    <path
      d="M18.9 11.5C18.1 14.4 17.4 19.6 17.1 23C16.9 25.1 17.5 26.5 18.8 26.5C20.2 26.5 21.5 25.4 21.8 23.4C22.4 18.8 21.6 14.2 20.6 11.5H18.9Z"
      stroke="#B887A5"
      strokeWidth="1.6"
      fill="#F6E6E9"
    />
    <path
      d="M10.8 11.5C11.4 8.5 14.2 6.5 16 5.2M20.8 11.5C20.2 8.5 17.6 6.5 15.8 5.2"
      stroke="#D8BC8A"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M10.4 14.8L13.8 17.2M13.3 14.6L10.3 17.2M18 14.8L21.4 17.2M21 14.6L18 17.2"
      stroke="#D8BC8A"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

export const SatinRibbonAccent: React.FC<{
  className?: string;
  style?: React.CSSProperties;
}> = ({ className = '', style }) => (
  <svg
    viewBox="0 0 320 64"
    preserveAspectRatio="none"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ribbonGrad" x1="0" y1="0" x2="320" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#C99AA9" stopOpacity="0.28" />
        <stop offset="50%" stopColor="#D8BC8A" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#B887A5" stopOpacity="0.22" />
      </linearGradient>
    </defs>
    <path
      d="M-10 42C45 14 96 62 158 30C214 2 268 48 330 22"
      stroke="url(#ribbonGrad)"
      strokeWidth="9"
      strokeLinecap="round"
    />
    <path
      d="M-10 46C45 18 96 66 158 34C214 6 268 52 330 26"
      stroke="#D8BC8A"
      strokeOpacity="0.35"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export const VideoArtwork: React.FC<{
  variant: PracticeVideo['thumbnailVariant'];
  compact?: boolean;
  dataSaver?: boolean;
}> = ({ variant, compact = false, dataSaver = false }) => {
  const palettes: Record<
    PracticeVideo['thumbnailVariant'],
    { bg: string; glow: string; accent: string; label: string }
  > = {
    giselle: {
      bg: 'linear-gradient(135deg, #4B3040 0%, #7B5568 52%, #C99AA9 100%)',
      glow: 'rgba(216, 188, 138, 0.35)',
      accent: '#F6E8DE',
      label: 'Acto I · Puntas',
    },
    copelia: {
      bg: 'linear-gradient(135deg, #6E4F5E 0%, #B887A5 55%, #E7D2C3 100%)',
      glow: 'rgba(255, 244, 232, 0.4)',
      accent: '#FFF8F2',
      label: 'Vals Clásico',
    },
    gala: {
      bg: 'linear-gradient(135deg, #2B1F27 0%, #5A3D4D 55%, #D8BC8A 100%)',
      glow: 'rgba(216, 188, 138, 0.45)',
      accent: '#F6ECD8',
      label: 'Escenario Gala',
    },
    esmeralda: {
      bg: 'linear-gradient(135deg, #5A3D4D 0%, #9E7089 55%, #D8BC8A 100%)',
      glow: 'rgba(238, 226, 212, 0.35)',
      accent: '#FDF6EF',
      label: 'Repertorio',
    },
  };

  const p = palettes[variant];

  if (dataSaver) {
    return (
      <div
        style={{
          background: 'linear-gradient(135deg, #EEE2D4 0%, #E7D6C8 100%)',
          borderRadius: compact ? 14 : 16,
          height: compact ? 86 : 116,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 10,
          border: '1px dashed rgba(90, 61, 77, 0.25)',
          color: '#5A3D4D',
          textAlign: 'center',
        }}
      >
        <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.04em' }}>
          MODO LIGERO
        </span>
        <span style={{ fontSize: '0.74rem', color: '#8A7380', marginTop: 2 }}>
          Sin pre-carga visual
        </span>
      </div>
    );
  }

  return (
    <div
      style={{
        position: 'relative',
        background: p.bg,
        borderRadius: compact ? 14 : 16,
        height: compact ? 86 : 116,
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 75% 25%, ${p.glow}, transparent 60%)`,
        }}
      />
      <svg
        viewBox="0 0 120 80"
        style={{
          position: 'absolute',
          right: 6,
          bottom: 2,
          height: '88%',
          opacity: 0.26,
        }}
        aria-hidden="true"
      >
        <path
          d="M10 66C36 42 64 70 110 24"
          stroke={p.accent}
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="64" cy="24" r="5" fill={p.accent} />
        <path
          d="M64 30C61 38 56 45 48 52C57 50 67 51 75 56C72 46 69 38 64 30Z"
          fill={p.accent}
        />
      </svg>
      <span
        style={{
          position: 'absolute',
          left: 10,
          bottom: 8,
          fontSize: '0.68rem',
          fontWeight: 600,
          color: p.accent,
          background: 'rgba(15, 15, 16, 0.34)',
          padding: '2px 8px',
          borderRadius: 999,
          backdropFilter: 'blur(4px)',
        }}
      >
        {p.label}
      </span>
    </div>
  );
};

export const BallerinaSLogo: React.FC<{
  variant?: 'dark-stage' | 'light';
  height?: number;
}> = ({ variant = 'light', height = 44 }) => {
  if (variant === 'dark-stage') {
    return (
      <div
        style={{
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 4,
        }}
      >
        <img
          src="/assets/images/logo-ballerinas-transparent.png"
          onError={(e) => {
            e.currentTarget.src = '/assets/images/logo-ballerinas.jpg';
          }}
          alt="BallerinaS · Academia de Danza Glisangeli"
          style={{
            height,
            width: 'auto',
            objectFit: 'contain',
            filter: 'drop-shadow(0 6px 18px rgba(216, 188, 138, 0.22))',
          }}
        />
      </div>
    );
  }

  return (
    <img
      src="/assets/images/logo-ballerinas-transparent.png"
      onError={(e) => {
        e.currentTarget.src = '/assets/images/logo-ballerinas.jpg';
      }}
      alt="BallerinaS"
      style={{
        height,
        width: 'auto',
        objectFit: 'contain',
        mixBlendMode: 'multiply',
      }}
    />
  );
};
