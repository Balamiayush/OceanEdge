import Image from 'next/image';

import LayoutWrapper from '@/components/layouts/wrapper/LayoutWrapper';
import { ArrowRightIcon } from '@/components/icons';
import Button from '@/components/ui/buttons/Button';

import { aboutCards } from '../_data';

export default function AboutSection() {
  return (
    <section id="about" className="bg-neutral-20 py-12 lg:py-37.5">
      <LayoutWrapper>
        <div className="flex flex-col items-start gap-8 lg:gap-25">
          <div className="flex w-full flex-col items-start gap-4 lg:gap-8">
            <div className="flex items-center gap-2">
              <span className="bg-primary-5 size-2 shrink-0 rounded-full" />
              <p className="text-mobile-passage-p2 lg:text-desktop-passage-p3 text-primary-5 uppercase">
                Meet Ocean Edge
              </p>
            </div>

            <div className="flex w-full items-end justify-between gap-8">
              <h2 className="text-mobile-heading-h1 lg:text-desktop-heading-h1 font-heading text-primary-10 w-full max-w-[300px] lg:max-w-[530px]">
                Driving the future of cloud innovation
              </h2>

              <Button
                rightIcon={<ArrowRightIcon />}
                className="hidden shrink-0 uppercase lg:inline-flex"
              >
                More about us
              </Button>
            </div>
          </div>

          <div className="scrollbar-hidden flex w-full items-stretch gap-4 overflow-x-auto lg:overflow-visible">
            {aboutCards.map(({ title, description, icon }) => (
              <div
                key={title}
                className="bg-neutral-0 relative flex h-100 w-78.5 shrink-0 flex-col justify-end overflow-hidden rounded-2xl p-5 lg:w-auto lg:flex-1 lg:p-8"
              >
                <div className="absolute inset-0">
                  <Image
                    src="/icons/grid-bg.svg"
                    alt="Background grid pattern"
                    fill
                    className="pointer-events-none object-cover"
                  />
                </div>

                {icon && (
                  <Image
                    src={icon}
                    alt={title}
                    width={80}
                    height={80}
                    className="relative z-10 mb-auto size-15 lg:size-20"
                  />
                )}

                <div className="relative z-10 flex flex-col items-start gap-4">
                  <p className="text-mobile-passage-p2 lg:text-desktop-passage-p3 text-primary-5 uppercase">
                    {title}
                  </p>
                  <p className="text-mobile-passage-p2-loose lg:text-desktop-passage-p3-loose text-gray-0 w-full max-w-[400px]">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Button
            rightIcon={<ArrowRightIcon />}
            className="w-full uppercase lg:hidden"
          >
            More about us
          </Button>
        </div>
      </LayoutWrapper>
    </section>
  );
}
