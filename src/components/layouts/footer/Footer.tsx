import Image from 'next/image';
import Link from 'next/link';

import LayoutWrapper from '@/components/layouts/wrapper/LayoutWrapper';
import { ArrowRightIcon } from '@/components/icons';
import Input from '@/components/ui/inputs/Input';
import IconButton from '@/components/ui/buttons/IconButton';

import { footerLinks } from '@/data';

import { ROUTE } from '@/constants';

export default function Footer() {
  return (
    <footer className="bg-black-0 relative w-full overflow-hidden">
      <Image
        src="/images/footer-bg.webp"
        alt="Footer background"
        fill
        className="pointer-events-none object-cover object-bottom opacity-10"
      />

      <div className="relative z-10 flex flex-col gap-6 pt-12 lg:gap-24 lg:pt-16">
        <LayoutWrapper>
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:gap-16">
            <div className="flex w-full flex-col items-start gap-6 lg:w-174.75 lg:gap-8">
              <p className="text-label-l1 lg:text-desktop-passage-p3 text-gray-5 uppercase">
                Let&apos;s build work that inspires.
              </p>

              <div className="flex w-full flex-col items-start gap-10 lg:gap-14">
                <h2 className="text-mobile-display-d1 font-heading text-neutral-0 lg:text-desktop-display-d1">
                  Ready to build something bold?
                </h2>

                <div className="flex flex-col items-start gap-4 lg:gap-8">
                  <p className="text-label-l1 lg:text-desktop-passage-p3 text-gray-5 uppercase">
                    Subscribe to our news letter
                  </p>

                  <div className="flex w-full flex-col items-start gap-4 lg:gap-5">
                    <div className="flex items-center gap-2">
                      <Input
                        type="email"
                        placeholder="Your Email"
                        className="w-full px-4 py-3.5 lg:w-[349px] lg:px-6 lg:py-4"
                      />
                      <IconButton
                        type="button"
                        aria-label="Subscribe"
                        icon={<ArrowRightIcon />}
                        className="h-12 lg:h-auto"
                      />
                    </div>
                    <p className="text-mobile-passage-p2-loose lg:text-desktop-passage-p3-loose text-gray-5 w-full">
                      By submitting your email, you&apos;ll be the first to know
                      about upcoming updates.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid w-full grid-cols-2 gap-x-8 gap-y-10 lg:flex lg:w-auto lg:flex-wrap lg:justify-end lg:gap-x-[90px] lg:gap-y-10">
              {footerLinks.map(({ title, items }, index) => (
                <div
                  key={title}
                  className={[
                    'flex flex-col items-start gap-4',
                    index === footerLinks.length - 1 ? 'col-span-2' : '',
                  ].join(' ')}
                >
                  <p className="text-mobile-passage-p2-loose lg:text-desktop-passage-p3-loose text-gray-5 uppercase">
                    {title}
                  </p>
                  <ul className="text-gray-10 flex flex-col items-start gap-3">
                    {items.map(({ label, href }) => (
                      <li
                        key={label}
                        className="text-mobile-passage-p2-loose lg:text-desktop-passage-p3-loose whitespace-nowrap"
                      >
                        {href ? (
                          <Link
                            href={href}
                            className="hover:text-neutral-0 transition-colors duration-200 ease-in-out"
                          >
                            {label}
                          </Link>
                        ) : (
                          label
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </LayoutWrapper>

        <div className="border-gray-0 border-t">
          <LayoutWrapper>
            <div className="text-mobile-passage-p2-loose lg:text-desktop-passage-p3-loose text-neutral-0 flex w-full flex-col items-start gap-3 py-6 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:py-12">
              <p className="order-3 whitespace-nowrap lg:order-1">
                &copy; {new Date().getFullYear()} OceanEdge. All rights
                reserved.
              </p>
              <Link
                href={ROUTE.TERMS_AND_CONDITIONS}
                className="hover:text-gray-5 order-2 transition-colors duration-200 ease-in-out lg:flex-1 lg:text-center"
              >
                Terms and condition
              </Link>
              <Link
                href={ROUTE.PRIVACY_POLICY}
                className="hover:text-gray-5 order-1 transition-colors duration-200 ease-in-out lg:order-3 lg:flex-1 lg:text-right"
              >
                Privacy Policy
              </Link>
            </div>
          </LayoutWrapper>
        </div>
      </div>
    </footer>
  );
}
