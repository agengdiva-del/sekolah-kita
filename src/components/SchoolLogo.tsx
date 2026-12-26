import React from 'react';

interface SchoolLogoProps {
  size?: number;
  className?: string;
}

export const SchoolLogo: React.FC<SchoolLogoProps> = ({ size = 40, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Shield base */}
      <path
        d="M12 14C12 10.6863 14.6863 8 18 8H46C49.3137 8 52 10.6863 52 14V30C52 44.5 39.5 53.5 32 57C24.5 53.5 12 44.5 12 30V14Z"
        fill="#16467A"
      />
      {/* Inner lighter shield highlight */}
      <path
        d="M16 15C16 12.7909 17.7909 11 20 11H44C46.2091 11 48 12.7909 48 15V29.5C48 41.2 37.8 48.8 32 51.8C26.2 48.8 16 41.2 16 29.5V15Z"
        fill="#1E5CA0"
      />
      {/* Graduation cap top */}
      <path d="M32 16L46 22.5L32 29L18 22.5L32 16Z" fill="#FFFFFF" />
      <path d="M24 26.2V32.5C24 34.4 27.6 36 32 36C36.4 36 40 34.4 40 32.5V26.2L32 30L24 26.2Z" fill="#DCEBFF" />
      {/* Tassel */}
      <path d="M44 23.5V31.5" stroke="#FBBF24" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="44" cy="32.5" r="2" fill="#FBBF24" />
      {/* Open book / green leaves at base */}
      <path
        d="M17 38.5C22.5 38.5 27.8 41 32 45C36.2 41 41.5 38.5 47 38.5V43C41.5 43.4 36.2 46 32 50C27.8 46 22.5 43.4 17 43V38.5Z"
        fill="#22A06B"
      />
      <path
        d="M19 44.5C23.6 45 28.2 47.2 32 51C35.8 47.2 40.4 45 45 44.5V47.5C40.4 48.2 35.8 50.6 32 54.2C28.2 50.6 23.6 48.2 19 47.5V44.5Z"
        fill="#34D399"
      />
    </svg>
  );
};
