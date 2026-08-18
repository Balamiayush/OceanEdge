import Image from 'next/image';

import LayoutWrapper from '@/components/layouts/wrapper/LayoutWrapper';
import { ArrowRightIcon, BackupIcon } from '@/components/icons';
import Button from '@/components/ui/buttons/Button';

import { cn } from '@/utils/cn';

import { heroFeatures } from '../_data';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="bg-black-0 text-neutral-0 relative isolate min-h-[80vh] overflow-hidden"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src="/images/hero/bg.webp"
          alt="Hero background image"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute top-[35%] left-1/2 hidden h-70 w-90 -translate-x-1/3 rounded-full bg-black blur-[80px] lg:block" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 from-[29.665%] to-black to-[58.765%] lg:from-46% lg:to-91%" />
      </div>

      <LayoutWrapper>
        <div className="flex min-h-[90vh] flex-col justify-end gap-16 pb-8 lg:min-h-0 lg:justify-normal lg:gap-25 lg:pt-56 lg:pb-16">
          <div className="flex flex-col items-start gap-4 lg:gap-8">
            <div className="flex items-center gap-2">
              <BackupIcon className="text-primary-0 size-4.5 lg:size-5" />
              <p className="text-label-l1 lg:text-desktop-passage-p3 uppercase">
                A Cloud Infrastructure
              </p>
            </div>

            <div className="flex flex-col items-start gap-6 lg:gap-16">
              <h1 className="text-mobile-display-d1 lg:text-desktop-display-d1 font-heading lg:max-w-246.25">
                Enterprise cloud infrastructure engineered for growth and
                innovation
              </h1>

              <div className="flex items-center gap-3 lg:gap-4">
                <Button rightIcon={<ArrowRightIcon />} className="uppercase">
                  Get Started
                </Button>
                <Button variant="secondary" className="uppercase">
                  Join Us
                </Button>
              </div>
            </div>
          </div>

          <div className="scrollbar-hidden flex gap-10 overflow-x-auto border-t border-white/20 pt-6 pb-2 lg:grid lg:grid-cols-4 lg:gap-8 lg:overflow-visible lg:pt-12.5 lg:pb-0">
            {heroFeatures.map(({ icon: Icon, title, description }, index) => {
              const isCompact = index < 2;
              const mobileWidth = ['w-68', 'w-65', 'w-70', 'w-70'][index];
              const textClasses = isCompact
                ? 'text-mobile-passage-p2-loose lg:text-desktop-passage-p3-loose'
                : 'text-desktop-passage-p3-loose';

              return (
                <div
                  key={title}
                  className={cn(
                    'flex shrink-0 flex-col items-start gap-2 lg:w-auto lg:gap-3',
                    mobileWidth,
                  )}
                >
                  <div className="flex w-full items-center gap-2">
                    <Icon
                      className={cn(
                        'shrink-0',
                        isCompact ? 'size-5 lg:size-6' : 'size-6',
                      )}
                    />
                    <p className={cn(textClasses, 'text-white whitespace-nowrap')}>
                      {title}
                    </p>
                  </div>
                  <p className={cn(textClasses, 'text-neutral-10')}>
                    {description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </LayoutWrapper>
    </section>
  );
}
