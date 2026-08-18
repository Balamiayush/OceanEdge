import type { SVGProps } from 'react';

export function PageCheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      {...props}
    >
      <path
        d="M8 5V37H32.3333V17.6667"
        stroke="url(#page-check-gradient-a)"
        strokeWidth="2"
        strokeLinecap="square"
      />
      <path
        d="M23.5 26.6L26.83 29.93L35.16 21.6"
        stroke="url(#page-check-gradient-b)"
        strokeWidth="2"
        strokeLinecap="square"
      />
      <defs>
        <linearGradient
          id="page-check-gradient-a"
          x1="20"
          y1="4.6"
          x2="21.24"
          y2="34.42"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0256A4" />
          <stop offset="1" stopColor="#0097A2" />
        </linearGradient>
        <linearGradient
          id="page-check-gradient-b"
          x1="29.25"
          y1="22.47"
          x2="29.52"
          y2="32.42"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0256A4" />
          <stop offset="1" stopColor="#0097A2" />
        </linearGradient>
      </defs>
    </svg>
  );
}
