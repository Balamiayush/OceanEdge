import type { SVGProps } from 'react';

import { cn } from '@/utils/cn';

type PlusMinusIconProps = SVGProps<SVGSVGElement> & {
  isOpen?: boolean;
};

export function PlusMinusIcon({ isOpen, ...props }: PlusMinusIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      {...props}
    >
      <path d="M1 9H17" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
      <path
        d="M9 1V17"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        className={cn(
          'origin-center transition-transform duration-300 ease-in-out',
          isOpen ? 'scale-y-0' : 'scale-y-100',
        )}
      />
    </svg>
  );
}
