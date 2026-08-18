import LayoutWrapper from '@/components/layouts/wrapper/LayoutWrapper';
import { ArrowRightIcon, ArrowUpRightIcon } from '@/components/icons';
import Button from '@/components/ui/buttons/Button';

import { cn } from '@/utils/cn';

import { blogs } from '@/data';

export default function BlogsSection() {
  return (
    <section id="blogs" className="bg-neutral-20 py-12 lg:py-37.5">
      <LayoutWrapper>
        <div className="flex flex-col gap-8 lg:gap-25">
          <div className="flex flex-col items-start gap-4 lg:gap-6.5">
            <div className="flex items-center gap-2">
              <span className="bg-primary-5 size-2 shrink-0 rounded-full" />
              <p className="text-mobile-passage-p2 lg:text-desktop-passage-p3 text-primary-5 uppercase">
                Blogs
              </p>
            </div>

            <div className="flex w-full items-end justify-between gap-8">
              <h2 className="text-mobile-heading-h1 lg:text-desktop-heading-h1 font-heading text-primary-10 max-w-68.25 lg:max-w-178">
                Stay ahead with the industry intelligence
              </h2>

              <Button
                rightIcon={<ArrowRightIcon />}
                className="hidden shrink-0 uppercase lg:inline-flex"
              >
                Read the latest
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-8 lg:grid lg:grid-cols-3 lg:gap-6">
            {blogs.map(
              ({ author, date, category, title, href, variant }, index) => {
                const isDark = variant === 'dark';

                const desktopGridPositions = [
                  'lg:col-start-1 lg:row-start-1',
                  'lg:col-start-2 lg:row-start-1',
                  'lg:col-start-2 lg:row-start-2',
                  'lg:col-start-3 lg:row-start-2',
                ];

                return (
                  <a
                    key={`${title}-${index}`}
                    href={href}
                    className={cn(
                      'relative flex aspect-358/379 w-full flex-col justify-between rounded-2xl p-4 lg:aspect-554/379 lg:p-6 ',
                      desktopGridPositions[index % desktopGridPositions.length],
                      isDark
                        ? 'bg-gradient-to-b from-[#0256A4] to-[#0097A2]'
                        : 'bg-neutral-0',
                    )}
                  >
                    <div className="flex w-full items-center justify-between gap-4">
                      <p
                        className={cn(
                          'text-mobile-passage-p2-loose lg:text-desktop-passage-p3-loose whitespace-nowrap',
                          isDark ? 'text-gray-10' : 'text-gray-0',
                        )}
                      >
                        {author}
                      </p>
                      <p
                        className={cn(
                          'text-mobile-passage-p2-loose lg:text-desktop-passage-p3-loose whitespace-nowrap',
                          isDark ? 'text-gray-10' : 'text-gray-0',
                        )}
                      >
                        {date}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-2 pr-16 lg:pr-20">
                      <p
                        className={cn(
                          'text-mobile-passage-p2-loose lg:text-desktop-passage-p3-loose uppercase',
                          isDark ? 'text-gray-10' : 'text-gray-0',
                        )}
                      >
                        {category}
                      </p>
                      <p
                        className={cn(
                          'text-mobile-passage-p1 lg:text-desktop-passage-p2 line-clamp-2',
                          isDark ? 'text-neutral-0' : 'text-primary-10',
                        )}
                      >
                        {title}
                      </p>
                    </div>

                    <div className="bg-neutral-20 absolute right-0 bottom-0 size-16 rounded-tl-xl p-2 lg:size-20 lg:p-2.5">
                      <div className="absolute -top-5 right-0 size-5 rounded-br-xl bg-transparent shadow-[6px_6px_0_0_#F4F4F4]" />

                      <div className="absolute bottom-0 -left-5 size-5 rounded-br-xl bg-transparent shadow-[6px_6px_0_0_#F4F4F4]" />

                      <div className="bg-neutral-0 text-primary-5 flex size-full rotate-90 items-center justify-center rounded-xl">
                        <ArrowUpRightIcon className="size-5 lg:size-6" />
                      </div>
                    </div>
                  </a>
                );
              },
            )}
          </div>

          <Button
            rightIcon={<ArrowRightIcon />}
            className="w-full uppercase lg:hidden"
          >
            Read the latest
          </Button>
        </div>
      </LayoutWrapper>
    </section>
  );
}
