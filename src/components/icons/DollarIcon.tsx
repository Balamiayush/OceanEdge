import type { SVGProps } from 'react';

export function DollarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      {...props}
    >
      <path
        d="M16 8.5V6.83333M16 23.5V25.1667M19.6092 11C18.8888 10.0037 17.5423 9.33333 16 9.33333H15.537C13.4915 9.33333 11.8333 10.6599 11.8333 12.2963V12.4235C11.8333 13.594 12.66 14.664 13.9686 15.1874L18.0314 16.8126C19.34 17.336 20.1667 18.406 20.1667 19.5765C20.1667 21.2832 18.4373 22.6667 16.304 22.6667H16C14.4577 22.6667 13.1112 21.9963 12.3908 21M31 16C31 24.2843 24.2843 31 16 31C7.71573 31 1 24.2843 1 16C1 7.71573 7.71573 1 16 1C24.2843 1 31 7.71573 31 16Z"
        stroke="url(#dollar-gradient)"
        strokeWidth="2"
        strokeLinecap="square"
      />
      <defs>
        <linearGradient
          id="dollar-gradient"
          x1="16.0004"
          y1="0.600497"
          x2="16.963"
          y2="30.4401"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0256A4" />
          <stop offset="1" stopColor="#0097A2" />
        </linearGradient>
      </defs>
    </svg>
  );
}
