import type { ComponentPropsWithoutRef, ReactNode } from 'react';

import { tv } from 'tailwind-variants';

type ButtonProps = {
  variant?: 'primary' | 'secondary';
  size?: 'md';
  leftIcon?: ReactNode;
  children: ReactNode;
  rightIcon?: ReactNode;
} & ComponentPropsWithoutRef<'button'>;

const buttonClasses = tv({
  base: 'text-label-l1 inline-flex items-center justify-center gap-1.5 rounded-full whitespace-nowrap text-neutral-0 cursor-pointer transition-colors duration-200 ease-in-out disabled:cursor-default disabled:opacity-50',
  variants: {
    variant: {
      primary: 'bg-primary-5 hover:bg-primary-10',
      secondary: 'border-2 border-secondary-0 hover:bg-secondary-0',
    },
    size: {
      md: 'px-6 py-4',
    },
  },

  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
});

export default function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  leftIcon,
  rightIcon,
  ...otherProps
}: ButtonProps) {
  return (
    <button
      className={buttonClasses({ variant, size, className })}
      {...otherProps}
    >
      {leftIcon && <span>{leftIcon}</span>}
      {children}
      {rightIcon && <span>{rightIcon}</span>}
    </button>
  );
}
