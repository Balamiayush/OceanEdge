import type { ComponentPropsWithoutRef, ReactNode } from 'react';

import { tv } from 'tailwind-variants';

type IconButtonProps = {
  variant?: 'primary' | 'secondary';
  size?: 'md';
  icon: ReactNode;
} & ComponentPropsWithoutRef<'button'>;

const iconButtonClasses = tv({
  base: 'inline-flex items-center justify-center rounded-full text-neutral-0 cursor-pointer transition-colors duration-200 ease-in-out disabled:cursor-default disabled:opacity-50',
  variants: {
    variant: {
      primary: 'bg-primary-5 hover:bg-primary-10',
      secondary: 'border-2 border-secondary-0 hover:bg-secondary-0',
    },
    size: {
      md: 'p-4',
    },
  },

  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
});

export default function IconButton({
  variant = 'primary',
  size = 'md',
  className,
  icon,
  ...otherProps
}: IconButtonProps) {
  return (
    <button
      className={iconButtonClasses({ variant, size, className })}
      {...otherProps}
    >
      {icon}
    </button>
  );
}
