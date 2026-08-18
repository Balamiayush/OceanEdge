'use client';
import { ArrowRightIcon } from '@/components/icons';
import LayoutWrapper from '@/components/layouts/wrapper/LayoutWrapper';
import Button from '@/components/ui/buttons/Button';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import Image from 'next/image';
import Link from 'next/link';

import React, { useRef } from 'react';

export default function CloudStorage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsTrackRef = useRef<HTMLDivElement>(null);

  const CARD_DATA = [
    {
      id: 1,
      category: 'Multi-Cloud Managed Services',
      description:
        '24/7 comprehensive management of AWS, GCP, and Azure. This is a key revenue driver, billed monthly with 50% margins.',
    },
    {
      id: 2,
      category: 'Multi-Cloud Managed Services',
      description:
        '24/7 comprehensive management of AWS, GCP, and Azure. This is a key revenue driver, billed monthly with 50% margins.',
    },
    {
      id: 3,
      category: 'Multi-Cloud Managed Services',
      description:
        '24/7 comprehensive management of AWS, GCP, and Azure. This is a key revenue driver, billed monthly with 50% margins.',
    },
    {
      id: 4,
      category: 'DevOps & CI/CD Automation',
      description:
        'End-to-end DevOps transformation services that accelerate software delivery cycles and reduce operational overhead.',
    },
    {
      id: 5,
      category: 'Security & Compliance',
      description:
        'Cloud security assessments and ongoing compliance monitoring tailored for enterprise standards.',
    },
    {
      id: 6,
      category: 'Cloud Migration',
      description:
        'Seamless lift-and-shift or re-platforming solutions ensuring zero downtime during transition.',
    },
  ];

  useGSAP(
    () => {
      let mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        const cardsTrack = cardsTrackRef.current;
        const container = containerRef.current;
        if (!cardsTrack || !container) return;

        const cards = gsap.utils.toArray<HTMLElement>('.card-item', container);
        if (!cards.length) return;

        const getScrollAmount = () => {
          return cardsTrack.scrollWidth - cardsTrack.parentElement!.clientWidth;
        };

        const getXPercent = () => {
          if (!cardsTrack.scrollWidth) return 0;
          return -(getScrollAmount() / cardsTrack.scrollWidth) * 100;
        };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            pin: true,
            start: 'top top',
            end: () => `+=${getScrollAmount()}`,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          '#container',
          {
            xPercent:-110,
            // xPercent: mm.add('(min-width: 1280px)', () => -100) ? -50 : '',
            ease: 'none',
          },
          '<',
        );

        const totalCards = cards.length;
        cards.forEach((card, index) => {
          if (index === 0) return;

          gsap.set(card, { y: `${6 * index}vw` });

          const startTime = index / totalCards;

          tl.to(
            card,
            {
              y: '0vw',
              ease: 'none',
            },
            '<',
          );
        });
      });
    },
    { scope: containerRef, dependencies: [] },
  );
  return (
    <div
      ref={containerRef}
      className="flex lg:h-screen w-full items-center overflow-hidden bg-white  "
    >
      <div
        id="container"
        className="flex h-full w-full flex-col lg:flex-row  gap-8 md:items-center"
      >
        <div className="z-10   md:h-full shrink-0 border-b border-[#E7E7F1] pb-[24px] md:border-r md:border-b-0 md:flex md:items-center ">
          <LayoutWrapper>
            <div className="flex h-full w-full flex-col items-start justify-center">
              <p className="text-mobile-passage-p2 text-primary-0">
                {' '}
                CLOUD SOLUTIONS
              </p>
              <div className="mt-[16px] flex flex-col items-start gap-[64px] md:mt-8">
                <h3 className="lg:text-desktop-heading-h1 text-mobile-heading-h1 leading-[100%]">
                  Explore our <br />
                  curated solution
                </h3>
                <Button className="hidden md:block">EXPLORE ALL</Button>
              </div>
            </div>
          </LayoutWrapper>

          <div className="absolute bottom-0 left-0 h-[1px] w-full"></div>
        </div>

        <LayoutWrapper>
          <div className="scrollbar-hidden flex h-full w-full items-center max-sm:overflow-x-auto md:flex-1">
            <div
              ref={cardsTrackRef}
              className="flex shrink-0 items-center gap-4 md:gap-[2.5vw]"
            >
              {CARD_DATA.map((item) => {
                return (
                  <div
                    key={item.id}
                    className="card-item w-[75vw] shrink-0 sm:w-[50vw] md:w-[25.63vw]"
                  >
                    <div className="relative h-[251px] w-full overflow-clip rounded-2xl bg-blue-500 md:h-[19.22vw]">
                      <Image
                        fill
                        alt=""
                        className="h-full w-full object-cover"
                        src={
                          'https://res.cloudinary.com/dfajjqglx/image/upload/v1785751522/Frame_2147227780_ugruco.png'
                        }
                      />
                    </div>
                    <div className="mt-4 flex flex-col gap-2 md:mt-[0.83vw] md:gap-[0.83vw]">
                      <p className="text-primary-5  md:text-desktop-passage-p3 text-mobile-passage-p2-loose uppercase md:text-[0.94vw]">
                        {item.category}
                      </p>
                      <p className="max-w-full md:text-desktop-passage-p3 text-mobile-passage-p2 leading-[120%] text-gray-0 ">
                        {item.description}
                      </p>
                      <Link
                        href={'#'}
                        className="flex max-w-full items-center gap-3 md:text-desktop-passage-p3 text-mobile-passage-p2-loose leading-[120%] text-gray-0 "
                      >
                        <span>Explore service</span> <ArrowRightIcon />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </LayoutWrapper>
        <div className="block md:hidden w-full px-4 pb-12">
          <Button className='w-full'>EXPLORE ALL</Button>
        </div>
      </div>
    </div>
  );
}
