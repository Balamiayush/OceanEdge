import type { SVGProps } from 'react';

export function LoopIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="39"
      height="17"
      viewBox="0 0 38.6667 17"
      fill="none"
      {...props}
    >
      <path
        d="M19.3333 8.5L24.703 13.8033C27.6687 16.7322 32.4769 16.7322 35.4425 13.8033C38.4081 10.8744 38.4081 6.12563 35.4425 3.1967C32.4769 0.267767 27.6687 0.267767 24.703 3.1967L19.3333 8.5ZM19.3333 8.5L13.9636 3.1967C10.998 0.267767 6.18982 0.267767 3.22421 3.1967C0.258598 6.12563 0.258598 10.8744 3.22421 13.8033C6.18982 16.7322 10.998 16.7322 13.9636 13.8033L19.3333 8.5Z"
        stroke="url(#loop-gradient)"
        strokeWidth="2"
        strokeLinecap="square"
      />
      <defs>
        <linearGradient
          id="loop-gradient"
          x1="19.3338"
          y1="0.800249"
          x2="19.5309"
          y2="15.733"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0256A4" />
          <stop offset="1" stopColor="#0097A2" />
        </linearGradient>
      </defs>
    </svg>
  );
}
