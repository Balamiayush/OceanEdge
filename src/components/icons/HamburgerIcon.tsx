import type { SVGProps } from 'react';

export function HamburgerIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="14"
      viewBox="0 0 20 14"
      fill="none"
      {...props}
    >
      <path
        d="M0.75 7H19.25M0.75 0.75H19.25M0.75 13.25H19.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}
