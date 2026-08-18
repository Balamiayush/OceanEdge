import Image from 'next/image';

import LayoutWrapper from '@/components/layouts/wrapper/LayoutWrapper';

import { industriesCards } from '../_data';

export default function IndustriesSection() {
  return (
    <section id="industries" className="bg-neutral-20 py-12 lg:py-37.5">
      <LayoutWrapper>
        <div className="flex flex-col items-center gap-8 lg:gap-25">
          <div className="flex flex-col items-center gap-4 lg:gap-8">
            <div className="flex items-center gap-2">
              <span className="bg-primary-5 size-2 shrink-0 rounded-full" />
              <p className="text-mobile-passage-p2 lg:text-desktop-passage-p3 text-primary-5 uppercase">
                Industries Overview
              </p>
            </div>

            <h2 className="text-mobile-heading-h1 lg:text-desktop-heading-h1 font-heading text-primary-10 max-w-75 text-center lg:max-w-[700px]">
              Empowering organizations to scale
            </h2>
          </div>

          <div className="scrollbar-hidden flex w-full items-stretch gap-4 overflow-x-auto lg:overflow-visible">
            {industriesCards.map(({ title, description, image }) => (
              <div
                key={title}
                className="bg-neutral-0 relative flex h-97.5 w-78.5 shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#eeeef2] p-4 lg:h-auto lg:w-auto lg:flex-1 lg:gap-16 lg:p-8"
              >
                <div className="absolute inset-0">
                  <Image
                    src="/icons/grid-bg.svg"
                    alt="Background grid pattern"
                    fill
                    className="pointer-events-none object-cover"
                  />
                </div>

                <div className="relative z-10 flex flex-col items-start gap-2 lg:gap-4">
                  <p className="text-mobile-passage-p2 lg:text-desktop-passage-p3 text-primary-5 w-full uppercase lg:max-w-[230px]">
                    {title}
                  </p>
                  <p className="text-mobile-passage-p2-loose lg:text-desktop-passage-p3-loose text-gray-0">
                    {description}
                  </p>
                </div>

                <div className="relative z-10 aspect-[346/232] w-full">
                  <Image
                    src={image}
                    alt={title}
                    fill
                    className="pointer-events-none object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </LayoutWrapper>
    </section>
  );
}
