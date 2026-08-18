import Image from 'next/image';

import LayoutWrapper from '@/components/layouts/wrapper/LayoutWrapper';

import { cloudPlatforms } from '../_data';

export default function CloudPlatformSection() {
  const [azure, aws, gcp] = cloudPlatforms;

  return (
    <section id="cloud-platform" className="bg-neutral-0 py-12 lg:py-37.5">
      <LayoutWrapper>
        <div className="flex flex-col items-start gap-8 lg:items-center lg:gap-25">
          <div className="flex flex-col items-start gap-4 lg:items-center lg:gap-8">
            <div className="flex items-center gap-2">
              <span className="bg-primary-5 size-2 shrink-0 rounded-full" />
              <p className="text-mobile-passage-p2 lg:text-desktop-passage-p3 text-primary-5 uppercase">
                Cloud Platform and Technologies
              </p>
            </div>

            <h2 className="text-mobile-heading-h1 lg:text-desktop-heading-h1 font-heading text-primary-10 w-full lg:max-w-183.5 lg:text-center">
              Designed around leading cloud ecosystems
            </h2>
          </div>

          <div className="flex w-full flex-col gap-4 lg:flex-row">
            <div className="flex flex-col gap-4 lg:h-168.75 lg:flex-1">
              <div className="relative h-37 w-full overflow-hidden rounded-2xl lg:aspect-552/251 lg:h-auto">
                <Image
                  src={azure.photo!}
                  alt={azure.name}
                  fill
                  className="object-cover"
                />
                <div className="bg-primary-5 absolute inset-0 mix-blend-soft-light" />
              </div>
              <div className="bg-neutral-20 flex flex-col items-start gap-6 rounded-2xl p-4 lg:flex-1 lg:justify-between lg:gap-0 lg:p-8">
                <Image
                  src={azure.logo}
                  alt={azure.name}
                  width={135}
                  height={100}
                  className="h-15.5 w-auto object-contain lg:h-16"
                />
                <div className="flex flex-col gap-2 lg:gap-4">
                  <p className="text-mobile-body-b2 lg:text-desktop-body-b1 text-primary-5 uppercase">
                    {azure.name}
                  </p>
                  <p className="text-mobile-passage-p2-loose lg:text-desktop-passage-p3-loose text-gray-0">
                    {azure.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-neutral-20 flex h-105.25 flex-col items-start justify-between p-4 lg:h-auto lg:flex-1 lg:p-8">
              <Image
                src={aws.logo}
                alt={aws.name}
                width={135}
                height={100}
                className="h-13.25 w-auto object-contain lg:h-16"
              />
              <div className="flex flex-col gap-2 lg:gap-4">
                <p className="text-mobile-body-b2 lg:text-desktop-body-b1 text-primary-5 uppercase">
                  {aws.name}
                </p>
                <p className="text-mobile-passage-p2-loose lg:text-desktop-passage-p3-loose text-gray-0">
                  {aws.description}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4 lg:h-168.75 lg:flex-1">
              <div className="bg-neutral-20 flex flex-col items-start gap-6 rounded-2xl p-4 lg:flex-1 lg:justify-between lg:gap-0 lg:p-8">
                <Image
                  src={gcp.logo}
                  alt={gcp.name}
                  width={135}
                  height={100}
                  className="h-16.5 w-auto object-contain lg:h-16"
                />
                <div className="flex flex-col gap-2 lg:gap-4">
                  <p className="text-mobile-body-b2 lg:text-desktop-body-b1 text-primary-5 uppercase">
                    {gcp.name}
                  </p>
                  <p className="text-mobile-passage-p2-loose lg:text-desktop-passage-p3-loose text-gray-0">
                    {gcp.description}
                  </p>
                </div>
              </div>
              <div className="relative h-37 w-full overflow-hidden rounded-2xl lg:aspect-552/251 lg:h-auto">
                <Image
                  src={gcp.photo!}
                  alt={gcp.name}
                  fill
                  className="object-cover"
                />
                <div className="bg-primary-5 absolute inset-0 mix-blend-soft-light" />
              </div>
            </div>
          </div>
        </div>
      </LayoutWrapper>
    </section>
  );
}
