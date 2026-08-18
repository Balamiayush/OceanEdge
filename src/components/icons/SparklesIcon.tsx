import type { SVGProps } from 'react';

export function SparklesIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="37"
      height="37"
      viewBox="0 0 36.6667 36.6667"
      fill="none"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M36.6667 23.3333C27.4074 23.3333 23.3333 27.4074 23.3333 36.6667C23.3333 27.4074 19.2593 23.3333 10 23.3333C19.2593 23.3333 23.3333 19.2593 23.3333 10C23.3333 19.2593 27.4074 23.3333 36.6667 23.3333Z"
        stroke="url(#sparkles-gradient-a)"
        strokeWidth="2"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M18.3333 9.16667C11.9676 9.16667 9.16667 11.9676 9.16667 18.3333C9.16667 11.9676 6.36574 9.16667 0 9.16667C6.36574 9.16667 9.16667 6.36574 9.16667 0C9.16667 6.36574 11.9676 9.16667 18.3333 9.16667Z"
        stroke="url(#sparkles-gradient-b)"
        strokeWidth="2"
      />
      <defs>
        <linearGradient
          id="sparkles-gradient-a"
          x1="18.3338"
          y1="-0.488281"
          x2="19.5103"
          y2="35.9823"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0256A4" />
          <stop offset="1" stopColor="#0097A2" />
        </linearGradient>
        <linearGradient
          id="sparkles-gradient-b"
          x1="18.3338"
          y1="-0.488281"
          x2="19.5103"
          y2="35.9823"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0256A4" />
          <stop offset="1" stopColor="#0097A2" />
        </linearGradient>
      </defs>
    </svg>
  );
}
