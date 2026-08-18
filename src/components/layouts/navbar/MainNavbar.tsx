import Link from 'next/link';

import LayoutWrapper from '@/components/layouts/wrapper/LayoutWrapper';
import { HamburgerIcon, MainLogo } from '@/components/icons';

import { navLinks } from '@/data';

import { ROUTE } from '@/constants';

export default function MainNavbar() {
  return (
    <nav className="border-gray-0 fixed top-0 z-50 w-full border-b bg-black/85 backdrop-blur-[6px]">
      <LayoutWrapper>
        <div className="flex items-center justify-between py-6">
          <Link href={ROUTE.LANDING_PAGE} aria-label="Ocean Edge home">
            <MainLogo className="text-neutral-0 h-6 w-auto lg:h-10.5" />
          </Link>

          <ul className="hidden items-center gap-14 lg:flex">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-neutral-5 hover:text-neutral-0 text-label-l1 whitespace-nowrap uppercase transition-colors duration-200 ease-in-out"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            type="button"
            aria-label="Open menu"
            className="text-neutral-0 cursor-pointer lg:hidden"
          >
            <HamburgerIcon className="size-6" />
          </button>
        </div>
      </LayoutWrapper>
    </nav>
  );
}
