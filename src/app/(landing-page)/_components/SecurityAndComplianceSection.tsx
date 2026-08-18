import Image from 'next/image';

import LayoutWrapper from '@/components/layouts/wrapper/LayoutWrapper';

import { securityBadges } from '../_data';

export default function SecurityAndComplianceSection() {
  return (
    <section
      id="security-and-compliance"
      className="bg-neutral-0 py-12 lg:py-37.5"
    >
      <LayoutWrapper>
        <div className="flex flex-col items-center gap-8 lg:gap-25">
          <div className="flex flex-col items-center gap-4 lg:gap-8">
            <div className="flex items-center gap-2">
              <span className="bg-primary-5 size-2 shrink-0 rounded-full" />
              <p className="text-mobile-passage-p2 lg:text-desktop-passage-p3 text-primary-5 uppercase">
                Security and Compliance
              </p>
            </div>

            <h2 className="text-mobile-heading-h1 lg:text-desktop-heading-h1 font-heading text-primary-10 max-w-75 text-center lg:max-w-183.5">
              Securing the Foundations of Modern Business
            </h2>
          </div>

          <div className="border-primary-20 divide-primary-20 flex w-full flex-col divide-x-0 divide-y border lg:scrollbar-hidden lg:flex-row lg:divide-x lg:divide-y-0 lg:overflow-x-auto lg:rounded-2xl">
            {securityBadges.map(({ label, icon }) => (
              <div
                key={label}
                className="flex h-54.5 w-full shrink-0 flex-col items-center justify-center gap-2 px-7.5 py-8 lg:h-78 lg:w-auto lg:flex-1 lg:gap-4 lg:p-7.5"
              >
                <Image
                  src={icon}
                  alt={label}
                  width={150}
                  height={150}
                  className="size-22 lg:size-37.5"
                />
                <p className="text-mobile-body-b1 lg:text-desktop-passage-p0 text-black-0 text-center">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </LayoutWrapper>
    </section>
  );
}
