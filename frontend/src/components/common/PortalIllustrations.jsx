import React from 'react';

export const StudentPortalIllustration = ({ className = "w-48 h-48" }) => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <defs>
      <linearGradient id="student-bg" x1="20" y1="20" x2="180" y2="180" gradientUnits="userSpaceOnUse">
        <stop stopColor="#477BFF" stopOpacity="0.15" />
        <stop offset="1" stopColor="#39CBD4" stopOpacity="0.05" />
      </linearGradient>
      <linearGradient id="student-primary" x1="40" y1="60" x2="160" y2="140" gradientUnits="userSpaceOnUse">
        <stop stopColor="#477BFF" />
        <stop offset="1" stopColor="#39CBD4" />
      </linearGradient>
      <linearGradient id="student-accent" x1="100" y1="40" x2="100" y2="160" gradientUnits="userSpaceOnUse">
        <stop stopColor="#39CBD4" />
        <stop offset="1" stopColor="#477BFF" />
      </linearGradient>
    </defs>

    {/* Background Soft Glow Circle */}
    <circle cx="100" cy="100" r="85" fill="url(#student-bg)" />
    <circle cx="100" cy="100" r="85" stroke="url(#student-primary)" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.4" />

    {/* Pathway Ground Arc */}
    <path d="M40 145C65 125 135 125 160 145" stroke="url(#student-primary)" strokeWidth="2.5" strokeLinecap="round" />

    {/* Graduation Cap Geometric Symbol */}
    <path d="M100 55L145 75L100 95L55 75L100 55Z" fill="#10172A" stroke="url(#student-primary)" strokeWidth="3" strokeLinejoin="round" />
    <path d="M70 82V105C70 115 100 125 100 125C100 125 130 115 130 105V82" stroke="url(#student-primary)" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M145 75V110" stroke="#39CBD4" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="145" cy="112" r="3" fill="#39CBD4" />

    {/* Career Pathway Milestone Nodes */}
    <g>
      <circle cx="50" cy="120" r="10" fill="#10172A" stroke="#477BFF" strokeWidth="2" />
      <circle cx="50" cy="120" r="4" fill="#39CBD4" />
      
      <circle cx="100" cy="150" r="14" fill="#10172A" stroke="#39CBD4" strokeWidth="2.5" />
      <path d="M95 150L98 153L105 146" stroke="#477BFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      <circle cx="150" cy="120" r="10" fill="#10172A" stroke="#477BFF" strokeWidth="2" />
      <circle cx="150" cy="120" r="4" fill="#477BFF" />
    </g>

    {/* Floating Star / Milestone Sparks */}
    <path d="M45 50L47 55L52 57L47 59L45 64L43 59L38 57L43 55L45 50Z" fill="#39CBD4" />
    <path d="M155 45L157 50L162 52L157 54L155 59L153 54L148 52L153 50L155 45Z" fill="#477BFF" />
  </svg>
);

export const HiringTeamIllustration = ({ className = "w-48 h-48" }) => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <defs>
      <linearGradient id="recruiter-bg" x1="20" y1="20" x2="180" y2="180" gradientUnits="userSpaceOnUse">
        <stop stopColor="#9667F5" stopOpacity="0.15" />
        <stop offset="1" stopColor="#477BFF" stopOpacity="0.05" />
      </linearGradient>
      <linearGradient id="recruiter-primary" x1="40" y1="60" x2="160" y2="140" gradientUnits="userSpaceOnUse">
        <stop stopColor="#9667F5" />
        <stop offset="1" stopColor="#477BFF" />
      </linearGradient>
    </defs>

    {/* Background Glow Circle */}
    <circle cx="100" cy="100" r="85" fill="url(#recruiter-bg)" />
    <circle cx="100" cy="100" r="85" stroke="url(#recruiter-primary)" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.4" />

    {/* Modern Enterprise Building Architecture */}
    <rect x="70" y="65" width="60" height="90" rx="6" fill="#10172A" stroke="url(#recruiter-primary)" strokeWidth="2.5" />
    <rect x="80" y="78" width="10" height="12" rx="2" fill="#9667F5" fillOpacity="0.7" />
    <rect x="110" y="78" width="10" height="12" rx="2" fill="#477BFF" fillOpacity="0.7" />
    <rect x="80" y="100" width="10" height="12" rx="2" fill="#477BFF" fillOpacity="0.7" />
    <rect x="110" y="100" width="10" height="12" rx="2" fill="#9667F5" fillOpacity="0.7" />
    <rect x="80" y="122" width="10" height="12" rx="2" fill="#9667F5" fillOpacity="0.7" />
    <rect x="110" y="122" width="10" height="12" rx="2" fill="#477BFF" fillOpacity="0.7" />

    {/* Enterprise Main Door */}
    <path d="M94 155V142H106V155" stroke="#9667F5" strokeWidth="2.5" />

    {/* Talent Radar Network Rings */}
    <path d="M35 100C35 64.1015 64.1015 35 100 35C135.899 35 165 64.1015 165 100" stroke="#9667F5" strokeWidth="1.5" strokeOpacity="0.5" strokeDasharray="3 3" />
    
    {/* Candidate Match Nodes */}
    <g>
      <circle cx="45" cy="80" r="11" fill="#10172A" stroke="#9667F5" strokeWidth="2" />
      <circle cx="45" cy="77" r="3.5" fill="#9667F5" />
      <path d="M39 88C39 84.5 42 83 45 83C48 83 51 84.5 51 88" stroke="#9667F5" strokeWidth="1.5" />

      <circle cx="155" cy="80" r="11" fill="#10172A" stroke="#477BFF" strokeWidth="2" />
      <circle cx="155" cy="77" r="3.5" fill="#477BFF" />
      <path d="M149 88C149 84.5 152 83 155 83C158 83 161 84.5 161 88" stroke="#477BFF" strokeWidth="1.5" />

      {/* Target Crosshair */}
      <circle cx="100" cy="45" r="9" fill="#10172A" stroke="#9667F5" strokeWidth="2" />
      <circle cx="100" cy="45" r="3.5" fill="#9667F5" />
    </g>

    {/* Connection Vectors linking Candidates to Company */}
    <path d="M56 85L70 95" stroke="#9667F5" strokeWidth="2" strokeDasharray="2 2" />
    <path d="M144 85L130 95" stroke="#477BFF" strokeWidth="2" strokeDasharray="2 2" />
  </svg>
);
