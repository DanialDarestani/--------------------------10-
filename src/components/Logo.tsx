import React, { useState } from 'react';

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "w-14 h-12" }: LogoProps) {
  const [useFallback, setUseFallback] = useState(false);

  if (!useFallback) {
    return (
      <img 
        src="/logo.png" 
        alt="آکادمی عرفان دهقان" 
        className={`${className} object-contain`} 
        onError={() => setUseFallback(true)}
        referrerPolicy="no-referrer"
      />
    );
  }

  return (
    <svg 
      viewBox="0 0 380 280" 
      className={className} 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Luxury multi-stop reflective gold gradient matching the uploaded photo */}
        <linearGradient id="luxury-ed-gold" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#DFC36B" />
          <stop offset="20%" stopColor="#F6E7A9" />
          <stop offset="40%" stopColor="#C99E49" />
          <stop offset="60%" stopColor="#FDF1BF" />
          <stop offset="80%" stopColor="#B38A33" />
          <stop offset="100%" stopColor="#ECDB95" />
        </linearGradient>
        
        {/* Drop shadow to give the monogram a gorgeous 3D lift */}
        <filter id="royal-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="1" dy="3" stdDeviation="4" floodColor="#000000" floodOpacity="0.4" />
        </filter>
      </defs>

      <g filter="url(#royal-shadow)">
        {/* Letter E with sweeping calligraphic flourish at the bottom */}
        <path 
          d="
            M 15.5 240.2 
            C 25.4 231.2, 45.3 221.3, 73.0 216.0
            C 100.7 210.7, 130.0 215.1, 158.0 226.5
            C 186.0 237.9, 215.0 255.0, 248.0 263.2
            C 275.0 270.0, 305.0 271.5, 332.0 258.5
            C 345.0 252.2, 354.0 242.0, 351.5 228.0
            C 349.5 217.0, 338.0 210.0, 318.0 219.0
            C 292.0 230.5, 260.0 220.0, 230.0 205.5
            C 192.0 187.0, 155.0 169.0, 153.0 162.0
            L 153.0 115.0
            L 130.0 115.0
            C 118.0 115.0, 108.0 112.5, 96.0 106.0
            C 106.0 101.5, 122.0 99.5, 134.0 99.5
            L 153.0 99.5
            L 153.0 42.0
            C 153.0 25.0, 157.0 23.5, 172.0 23.5
            L 172.0 10.0
            L 52.0 10.0
            L 52.0 23.5
            C 67.0 23.5, 71.0 25.0, 71.0 42.0
            L 71.0 198.0
            C 71.0 211.0, 68.0 214.0, 52.0 214.0
            L 52.0 223.5
            C 41.5 223.5, 27.5 228.0, 15.5 240.2
            Z
            
            M 71.0 42.0
            C 71.0 32.0, 85.0 23.5, 114.5 23.5
            L 133.5 23.5
            C 137.0 35.0, 140.5 53.0, 142.5 68.5
            L 151.0 68.5
            L 151.0 23.5
            L 115.0 23.5
            L 71.0 42.0
            Z
            
            M 142.5 99.5
            C 134.5 99.5, 123.5 102.5, 110.0 105.0
            L 80.0 111.0
            L 80.5 119.5
            L 95.0 119.5
            C 109.0 119.5, 122.0 117.5, 135.0 114.5
            C 138.5 113.7, 142.5 106.5, 142.5 99.5
            Z
          "
          fill="url(#luxury-ed-gold)"
        />

        {/* Letter D on the Right, overlapping beautifully exactly like the original photo */}
        <path 
          d="
            M 205.0 23.5
            C 219.0 23.5, 222.0 25.0, 222.0 42.0
            L 222.0 198.0
            C 222.0 211.0, 219.0 214.0, 205.0 214.0
            L 205.0 223.5
            L 255.0 223.5
            C 285.0 223.5, 325.0 205.0, 345.5 178.0
            C 368.0 148.2, 378.0 105.2, 378.0 76.5
            C 378.0 42.0, 362.0 10.0, 298.0 10.0
            L 205.0 10.0
            L 205.0 23.5
            Z
            
            M 222.0 42.0
            L 222.0 198.0
            C 248.0 198.0, 264.0 193.0, 278.0 178.5
            C 305.0 150.0, 325.0 105.5, 325.0 76.5
            C 325.0 43.0, 305.0 23.5, 268.0 23.5
            L 222.0 23.5
            L 222.0 42.0
            Z
          "
          fill="url(#luxury-ed-gold)"
        />
      </g>
    </svg>
  );
}
