import React from 'react';

const LogoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
        {/* Solid shield path, filled with the primary color via `currentColor` */}
        <path 
            fill="currentColor"
            d="M12 2L3 5v6c0 5.55 3.84 10.74 9 12c5.16-1.26 9-6.45 9-12V5L12 2z" 
        />
        {/* Tick mark path, drawn on top */}
        <path 
            d="M9.5 12l2.5 2.5 5-5"
            fill="none"
            stroke="#FFFFFF" 
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default LogoIcon;