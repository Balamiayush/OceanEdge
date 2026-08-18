import type { ComponentPropsWithoutRef } from 'react';

import { tv } from 'tailwind-variants';

type InputProps = {
  size?: 'md';
} & ComponentPropsWithoutRef<'input'>;

const inputClasses = tv({
  base: 'w-full h-[48px] rounded-full bg-neutral-0 text-[18px] text-black-0 placeholder-gray-5 outline-none',
  variants: {
    size: {
      md: 'px-6 py-4',
    },
  },

  defaultVariants: {
    size: 'md',
  },
});

export default function Input({ size, className, ...otherProps }: InputProps) {
  return (
    <input className={inputClasses({ size, className })} {...otherProps} />
  );
}
