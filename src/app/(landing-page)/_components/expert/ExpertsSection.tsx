import LayoutWrapper from '@/components/layouts/wrapper/LayoutWrapper';
import Button from '@/components/ui/buttons/Button';
import ExpertCard from './ExpertCard';

import { experts } from '@/data';

export default function ExpertsSection() {
  const [first, second, third, fourth] = experts;

  return (
    <section id="experts" className="bg-neutral-20 py-12 lg:py-37.5">
      <LayoutWrapper>
        <div className="flex flex-col gap-8 lg:grid lg:grid-cols-3 lg:gap-6">
          <div className="flex flex-col items-start gap-4 lg:gap-8">
            <div className="flex items-center gap-2">
              <span className="bg-primary-5 size-2 shrink-0 rounded-full" />
              <p className="text-mobile-passage-p2 lg:text-desktop-passage-p3 text-primary-5 uppercase">
                Meet the Experts
              </p>
            </div>

            <h2 className="text-mobile-heading-h1 lg:text-desktop-heading-h1 font-heading text-primary-10 max-w-[385px]">
              Your most trusted cloud specialists
            </h2>
          </div>

          <div className="flex flex-col gap-7.75 lg:contents">
            <ExpertCard {...first} />
         
            <ExpertCard {...second} />
            
            <ExpertCard {...third} />
            
            <ExpertCard {...fourth} />
          </div>

          <div className="mt-8 flex justify-start items-end lg:mt-0 lg:justify-end">
            <Button className="w-full uppercase lg:w-auto">
              Meet all the experts
            </Button>
          </div>

        </div>
      </LayoutWrapper>
    </section>
  );
}