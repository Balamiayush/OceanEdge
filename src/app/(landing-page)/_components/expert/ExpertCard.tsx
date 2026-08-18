import Image from 'next/image';
import { LinkedInIcon } from '@/components/icons';

type ExpertCardProps = {
  name: string;
  title: string;
  photo: string;
  linkedin: string;
};

export default function ExpertCard({
  name,
  title,
  photo,
  linkedin,
}: ExpertCardProps) {
  return (
    <div className="relative aspect-552/679 w-full overflow-hidden rounded-2xl bg-neutral-20">
      <div className="relative h-full w-full overflow-hidden">
        <Image src={photo} alt={name} fill className="object-cover" />

        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-4 pr-20 lg:gap-2 lg:p-6 lg:pr-24">
          <p className="text-mobile-body-b1 lg:text-desktop-body-b0 font-medium text-neutral-0">
            {name}
          </p>
          <p className="text-mobile-passage-p2-loose lg:text-desktop-passage-p1 text-gray-5">
            {title}
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 right-0 flex size-14 items-center justify-center rounded-tl-2xl bg-neutral-20 p-1.5 lg:size-16 lg:pt-2">
        <span 
          className="absolute -top-4 right-0 size-4 rounded-br-2xl shadow-[5px_5px_0_0] shadow-[#F4F4F4] pointer-events-none" 
          aria-hidden="true" 
        />

        <span 
          className="absolute bottom-0 -left-4 size-4 rounded-br-2xl shadow-[5px_5px_0_0] shadow-[#F4F4F4] pointer-events-none" 
          aria-hidden="true" 
        />

        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} on LinkedIn`}
          className="flex size-full items-center justify-center text-primary-5"
        >
          <LinkedInIcon className="size-full" />
        </a>
      </div>
    </div>
  );
}