import React from "react";

interface GoMathLogoProps {
  className?: string;
  size?: number;
}

export default function GoMathLogo({ className = "", size = 40 }: GoMathLogoProps) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={`${className}`}
      style={{ width: size, height: size }}
    >
      <defs>
        {/* Gradients derived from the uploaded GoMath branding logo */}
        <linearGradient id="gomathGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="50%" stopColor="#15803D" />
          <stop offset="100%" stopColor="#166534" />
        </linearGradient>
        <linearGradient id="gomathGrad2" x1="100%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#4ADE80" />
          <stop offset="100%" stopColor="#22C55E" />
        </linearGradient>
      </defs>
      
      {/* Outer shape base to form the gorgeous vortex swirl */}
      <circle cx="50" cy="50" r="46" fill="url(#gomathGrad1)" />
      
      {/* Elegant white negative space spiral sweeping around */}
      <path 
        d="M 50,12 
           A 38,38 0 1,1 12,50 
           C 12,28 28,12 50,12 
           Z" 
        fill="white" 
        opacity="0.15" 
      />
      
      {/* Main inner swirl channel (sculpted to match the stylized G/swirl in user image) */}
      <path 
        d="M 50,16 
           A 34,34 0 1,0 84,50 
           C 84,31 69,16 50,16 
           Z 
           M 50,26
           C 63.25,26 74,36.75 74,50
           C 74,63.25 63.25,74 50,74
           C 36.75,74 26,63.25 26,50
           C 26,41.5 31,33.5 38.5,30
           C 42,28.5 46.5,30 48.5,33.5
           C 50.5,37 49,41.5 45.5,43.5
           C 41.5,45.5 39,50 39,55
           C 39,61 44,66 50,66
           C 56,66 61,61 61,55
           C 61,49 56,44 50,44
           " 
        fill="white" 
        fillRule="evenodd"
        clipRule="evenodd"
      />
      
      {/* Central solid vertex island core with light gradient */}
      <circle cx="50" cy="50" r="13" fill="url(#gomathGrad2)" />
    </svg>
  );
}
