import type { SVGProps } from 'react';

export function ArrowUpRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="17"
      height="21"
      viewBox="0 0 17.394 20.894"
      fill="none"
      {...props}
    >
      <path
        d="M0.530331 9.22733L8.69698 1.06066L16.8637 9.22733M8.69698 20.894L8.697 1.64399"
        stroke="url(#arrow-up-right-gradient)"
        strokeWidth="1.5"
      />
      <defs>
        <linearGradient
          id="arrow-up-right-gradient"
          x1="8.69721"
          y1="0.796544"
          x2="9.46956"
          y2="20.5141"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0256A4" />
          <stop offset="1" stopColor="#0097A2" />
        </linearGradient>
      </defs>
    </svg>
  );
}
