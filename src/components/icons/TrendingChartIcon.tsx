import type { SVGProps } from 'react';

export function TrendingChartIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      height="26"
      viewBox="0 0 32 25.3333"
      fill="none"
      {...props}
    >
      <path
        d="M1 1V24.3333H31M7.66667 17.6667L14.3333 11L17.6667 14.3333L26.8333 5.16667M21 4.33333H27.6667V11"
        stroke="url(#trending-chart-gradient)"
        strokeWidth="2"
        strokeLinecap="square"
      />
      <defs>
        <linearGradient
          id="trending-chart-gradient"
          x1="16.0004"
          y1="0.689276"
          x2="16.5829"
          y2="23.9074"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0256A4" />
          <stop offset="1" stopColor="#0097A2" />
        </linearGradient>
      </defs>
    </svg>
  );
}
