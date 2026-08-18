'use client';

import Image from 'next/image';
import { useState } from 'react';

import LayoutWrapper from '@/components/layouts/wrapper/LayoutWrapper';

import { cn } from '@/utils/cn';

import { whyChooseFeatures } from '../_data';

export default function WhyChooseSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeFeature = whyChooseFeatures[activeIndex];

  return (
    <section id="why-choose" className="bg-neutral-20 py-12 lg:py-37.5">
      <LayoutWrapper>
        <div className="flex flex-col items-start gap-8 lg:gap-25">
          <div className="flex flex-col items-start gap-4 lg:gap-8">
            <div className="flex items-center gap-2">
              <span className="bg-primary-5 size-2 shrink-0 rounded-full" />
              <p className="text-mobile-passage-p2 lg:text-desktop-passage-p3 text-primary-5 uppercase">
                Why Choose Ocean Edge
              </p>
            </div>

            <h2 className="text-mobile-heading-h1 lg:text-desktop-heading-h1 font-heading text-primary-10 max-w-59.75 lg:max-w-144.75">
              Bringing clarity to cloud operations
            </h2>
          </div>

          <div className="flex w-full flex-col justify-between gap-8 lg:flex-row">
            <div className="flex flex-col gap-8 lg:w-137.5">
              <div className="relative aspect-358/179 w-full overflow-hidden rounded-2xl lg:aspect-515/343">
                <Image
                  src={activeFeature.image}
                  alt={activeFeature.label}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-mobile-passage-p2-loose lg:text-desktop-passage-p3-loose text-gray-0">
                {activeFeature.description}
              </p>
            </div>

            <div className="flex w-full flex-col lg:max-w-[580px] lg:flex-1">
              {whyChooseFeatures.map(({ icon: Icon, label }, index) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    'border-primary-20 hover:bg-neutral-0 flex h-22 w-full cursor-pointer items-center gap-3 border-b p-5 text-left transition-colors duration-200 last:border-b-0 hover:rounded-2xl hover:border-transparent lg:h-30 lg:gap-6 lg:px-10 lg:py-0',
                    index === activeIndex &&
                      'bg-neutral-0 rounded-2xl border-transparent',
                  )}
                >
                  <Icon className="size-6 shrink-0 lg:size-10" />
                  <p className="text-mobile-body-b1 lg:text-desktop-body-b0 text-gray-0">
                    {label}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </LayoutWrapper>
    </section>
  );
}
