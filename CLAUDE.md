@AGENTS.md

# Project Conventions

## Folder structure

```
src/
  app/                          Next.js App Router
    (landing-page)/             Route group
      _components/              Sections used only by this route
        expert/                 Sub-component group (own folder once a
                                 section has helper components)
          ExpertsSection.tsx
          ExpertCard.tsx
      _data/                    Static data used only by this route
        index.ts                Barrel: `export * from './x'`
        about-cards.ts
      page.tsx
    about/
      _data/
    layout.tsx
    globals.css
  components/
    icons/                      One icon per file, PascalCase, barrel index.ts
    layouts/                    footer/, navbar/, wrapper/ — cross-route layout pieces
    shared/                     Components reused across multiple routes
    ui/                         Generic design-system primitives
      buttons/
      inputs/
      cards/
  data/                         Static data shared across routes (barrel index.ts)
  utils/                        Small pure helpers (cn.ts, scroll.ts)
  lib/                          Third-party setup/wrappers (gsap.ts)
  constants/                    App-wide constants (routes, external links)
  types/                        Shared TypeScript types
```

**Where data goes:**

- Used by a single route only → `app/<route>/_data/`.
- Used by more than one route, or by a shared component → `src/data/`.
- Every data folder exposes an `index.ts` barrel (`export * from './file'`); import from the barrel (`@/data`, `../_data`), never the file directly.

**Where components go:**

- Route-specific section → `app/<route>/_components/SectionName.tsx`, default export, named after the file.
- A section that needs a small helper component (e.g. a card rendered in a loop) → give the section its own folder under `_components/<name>/` containing `<Name>Section.tsx` and `<Name>Card.tsx` (see `_components/expert/`).
- Reused across routes → `src/components/shared/`.
- Generic/presentational primitive (button, input, card) → `src/components/ui/<kind>/`.
- Icon → `src/components/icons/<Name>Icon.tsx`, re-exported from `icons/index.ts`.

## Import order

Imports are grouped into up to four blocks, each separated by a blank line, no blank line within a block:

1. **External packages** — `react`, `next/*`, third-party npm modules.
2. **Components** — anything rendered as JSX: `@/components/...` and sibling/relative component imports (`./ExpertCard`, `../_components/...`).
3. **Utilities/libs** — `@/utils/...`, `@/lib/...`, helper functions (e.g. `cn`).
4. **Data/constants** — `@/data`, `@/constants`, or relative `_data` imports.

`'use client'` (when present) is the first line of the file, before all imports.

```tsx
'use client';

import Image from 'next/image';
import { useState } from 'react';

import LayoutWrapper from '@/components/layouts/wrapper/LayoutWrapper';
import { ArrowRightIcon } from '@/components/icons';
import Button from '@/components/ui/buttons/Button';

import { cn } from '@/utils/cn';

import { heroFeatures } from '../_data';
```

Omit a block entirely if a file has no imports of that kind — don't leave an empty group.

## Naming

- Component files: `PascalCase.tsx`, one default-exported component per file, function name matches the file name.
- Data/util/lib files: `kebab-case.ts`, named exports only (no default export).
- Barrel files are always `index.ts` and only re-export (`export * from './x'`), no logic.

## Styling

- Tailwind utility classes only; class ordering is handled by `prettier-plugin-tailwindcss` — don't hand-sort classes.
- Conditional classes go through `cn()` from `@/utils/cn`, never template-string concatenation.

`cn()` wraps `twMerge` and takes each class group as a **separate argument**, not a template literal:

```tsx
className={cn(
  'border-primary-20 hover:bg-neutral-0 flex h-22 w-full items-center gap-3 border-b p-5',
  index === activeIndex && 'bg-neutral-0 rounded-2xl border-transparent',
)}
```

- First arg (or first few) = the always-applied base classes as one plain string.
- Each conditional group is its own argument, written `condition && 'classes'` (ternary `condition ? 'a' : 'b'` when both branches have classes, e.g. `isOpen ? 'opacity-100' : 'opacity-0'`) — never `` `${condition ? 'a' : 'b'} more-classes` ``.
- Never interpolate a class list into a template string (`` `flex ${isOpen && 'opacity-100'}` ``); that bypasses `twMerge`'s conflict resolution and `prettier-plugin-tailwindcss`'s sorting. Always pass conditional pieces as their own `cn()` argument instead.
- Inside `tv()` configs (UI primitives), this doesn't apply — variants are already separated by `tailwind-variants`, so `cn()` is only for one-off conditional classes on plain elements, not for building variant systems.

## globals.css conventions

`src/app/globals.css` is a Tailwind v4 CSS-first theme (no `tailwind.config.*`). Structure, top to bottom:

1. `@import 'tailwindcss';` — first line.
2. `@theme { ... }` — all design tokens as CSS custom properties, split into major blocks marked with an uppercase `/* * SECTION NAME */` comment (e.g. `/* * COLORS */`, `/* * TYPOGRAPHY */`). Sub-groups within a block use a plain `/* Subsection */` comment (e.g. `/* Neutral */`, `/* Primary */`, `/* Desktop/Heading */`).
3. `@layer utilities { ... }` — custom utility classes not expressible as Tailwind tokens (e.g. `.scrollbar-hidden`).
4. Bare element selectors (e.g. `body { ... }`) — global base styles, placed last, outside any `@theme`/`@layer` block.

**Color tokens** — `--color-{name}-{step}`, one custom property per shade:

- `{name}` groups: `neutral`, `primary`, `secondary`, `gray`, `black`, etc.
- `{step}` is `0, 5, 10, 20, ...` — `0` is the base/default shade of that group; higher numbers are other variants used in the design (not a strict light→dark scale, and not all groups have every step). Values can be hex or `rgba(...)` when opacity is needed.

**Typography tokens** — `--text-{platform}-{category}-{name}` plus three companion properties using the same base name:

```css
--text-desktop-heading-h1: 64px;
--text-desktop-heading-h1--line-height: 100%;
--text-desktop-heading-h1--letter-spacing: -2%;
--text-desktop-heading-h1--font-weight: 400;
```

- `{platform}`: `desktop`, `mobile`, or platform-less (e.g. `label`).
- `{category}`: `display`, `heading`, `body`, `passage`, `label`, etc., grouped under a `/* Platform/Category */` comment.
- Font family/weight globals (`--font-heading`, `--font-body`, `--font-weight-normal`, `--font-weight-medium`) live at the top of the `TYPOGRAPHY` block, before the per-style tokens.

When adding a new token: put colors under `COLORS`, text styles under `TYPOGRAPHY` in the matching platform/category subsection, and keep the four companion properties (`size`, `line-height`, `letter-spacing`, `font-weight`) together for any new text style.

## public/ directory

Top-level bucket is chosen by file type, not by route or section:

```
public/
  icons/                        .svg only
    grid-bg.svg                 Shared across routes → flat, at the bucket root
    about/                      Used only by the about route/section → own subfolder
      mission-icon.svg          named after that route/section
      vision-icon.svg
  images/                       .webp, .png, .jpg
    footer-bg.webp               Shared across routes → flat, at the bucket root
    hero/                       Used only by the hero section → own subfolder
      bg.webp                   named after that route/section
  videos/                       video files
  fonts/                        font files
  docs/                         documents (pdf, etc.)
```

- Bucket = file type: `icons/` holds only `.svg`; `images/` holds raster images (`.webp`/`.png`/`.jpg`); `videos/`, `fonts/`, `docs/` each hold their respective type. A raster logo or badge (e.g. a `.webp` certification badge) goes under `images/`, never under `icons/`.
- Within a bucket: a file shared across routes/sections sits flat at the bucket root (`icons/grid-bg.svg`, `images/footer-bg.webp`); a file used by a single route or section gets its own subfolder named after that route/section (`icons/about/`, `images/hero/`, `images/cloud-platform/`), mirroring the `_data`/`_components` name it belongs to. Same rule applies inside `videos/`, `fonts/`, `docs/` if they grow route-specific subfolders.
- Filenames are `kebab-case` and end with a role suffix when relevant (`-icon.svg`, `-logo.webp`, `-photo.webp`, `-bg.webp`).
- Reference assets by their root-relative path string (`/icons/...`, `/images/...`), either inline in a component (`src="/images/hero/bg.webp"`) or as a field value in the matching `_data` file (`icon: '/icons/about/mission-icon.svg'`) — never import them as modules.

## Starter dependencies

Baseline stack already installed — reach for these before adding a new package:

**Runtime**

- `gsap` + `@gsap/react` — animation; use the `useGSAP` hook, set up shared config in `src/lib/gsap.ts`.
- `lenis` — smooth scrolling.
- `tailwind-merge` + `tailwind-variants` — used inside `cn()` (`@/utils/cn`) and for variant-based component styling; don't hand-roll class merging.

**Dev/tooling**

- `tailwindcss` (v4) + `@tailwindcss/postcss` — CSS-first config via `@theme` in `globals.css`, no `tailwind.config.*`.
- `prettier` + `prettier-plugin-tailwindcss` — formatting and automatic Tailwind class ordering; don't hand-sort classes.
- `eslint` + `eslint-config-next` — linting.
- `babel-plugin-react-compiler` — React Compiler enabled; avoid manual `useMemo`/`useCallback` micro-optimizations it already handles.
- `typescript`, `@types/node`, `@types/react`, `@types/react-dom`.

When a task needs something outside this list (forms, data fetching, animation beyond GSAP, icons packs, etc.), ask before adding a new dependency rather than assuming one.

## UI primitives (`src/components/ui/`)

Every primitive (`Button`, `IconButton`, `Input`, ...) follows the same shape:

```tsx
import type { ComponentPropsWithoutRef, ReactNode } from 'react';

import { tv } from 'tailwind-variants';

type ButtonProps = {
  variant?: 'primary' | 'secondary';
  size?: 'md';
  leftIcon?: ReactNode;
  children: ReactNode;
  rightIcon?: ReactNode;
} & ComponentPropsWithoutRef<'button'>;

const buttonClasses = tv({
  base: '...',
  variants: {
    variant: { primary: '...', secondary: '...' },
    size: { md: '...' },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
});

export default function Button({
  variant = 'primary',
  size = 'md',
  className,
  ...otherProps
}: ButtonProps) {
  return <button className={buttonClasses({ variant, size, className })} {...otherProps} />;
}
```

- Props type: `{Name}Props`, intersected with `ComponentPropsWithoutRef<'{element}'>` so native attributes (`onClick`, `disabled`, `type`, ...) pass through without redeclaring them.
- Variants live in a `tv()` call named `{name}Classes` (lowercase, from `tailwind-variants`), placed above the component, with `base` for shared classes, `variants` for each variant axis, and `defaultVariants` mirroring the destructured defaults in the function signature.
- The component destructures `variant`/`size`/etc. with the same defaults as `defaultVariants`, plus `className` and `...otherProps`; `className` is always passed through `{name}Classes({ ..., className })` last so a caller can override styles.
- Default export, function name matches the file name (per the general naming rule).
- One primitive per file; a new visual variant (e.g. a `lg` size or `danger` variant) is a new key in the existing `tv()` config, not a new component.

## Icons (`src/components/icons/`)

```tsx
import type { SVGProps } from 'react';

export function ArrowRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none" {...props}>
      <path d="..." stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
```

- One icon per file, `src/components/icons/{Name}Icon.tsx` (logos are the exception — no `Icon` suffix, e.g. `MainLogo.tsx`).
- **Named export** (`export function {Name}Icon`), not default — the one deliberate exception to the default-export component rule, so all icons can be re-exported from a single barrel.
- Props are just `SVGProps<SVGSVGElement>`, spread onto the root `<svg>` last, so callers can override `width`/`height`/`className`/etc.
- Paths/shapes use `stroke="currentColor"` (or `fill="currentColor"`) instead of a hardcoded color, so the icon inherits `text-*` color utilities from its parent.
- Every new icon file is re-exported from `src/components/icons/index.ts` (`export * from './{Name}Icon'`) and imported elsewhere only from that barrel (`@/components/icons`), never from the individual file.
