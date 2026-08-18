import type { SVGProps } from 'react';

export function CloudIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="36"
      height="26"
      viewBox="0 0 35.3333 25.3333"
      fill="none"
      {...props}
    >
      <path
        d="M26 24.3333H12.6667C6.22334 24.3333 1 19.11 1 12.6667C1 6.22334 6.22334 1 12.6667 1C17.4821 1 21.6161 3.91737 23.3976 8.08106C24.2164 7.81214 25.0912 7.66667 26 7.66667C30.6024 7.66667 34.3333 11.3976 34.3333 16C34.3333 20.6024 30.6024 24.3333 26 24.3333Z"
        stroke="url(#cloud-gradient)"
        strokeWidth="2"
      />
      <defs>
        <linearGradient
          id="cloud-gradient"
          x1="17.6671"
          y1="0.689276"
          x2="18.1914"
          y2="23.9101"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0256A4" />
          <stop offset="1" stopColor="#0097A2" />
        </linearGradient>
      </defs>
    </svg>
  );
}
