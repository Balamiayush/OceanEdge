import { EXTERNAL_LINKS } from '@/constants';

export const footerLinks = [
  {
    title: 'Explore',
    items: [
      { label: 'Solutions', href: '#solutions' },
      { label: 'Industries', href: '#industries' },
      { label: 'About', href: '#about' },
      { label: 'Blogs', href: '#blogs' },
      { label: 'Career', href: '#career' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Contacts',
    items: [
      { label: 'kathmandu, Nepal' },
      { label: '+977 9713922924', href: 'tel:+9779713922924' },
      { label: 'oceanedge@gmail.com', href: 'mailto:oceanedge@gmail.com' },
    ],
  },
  {
    title: 'Social',
    items: [
      { label: 'Linkedin', href: EXTERNAL_LINKS.LINKEDIN },
      { label: 'Facebook', href: EXTERNAL_LINKS.FACEBOOK },
      { label: 'Instagram', href: EXTERNAL_LINKS.INSTAGRAM },
    ],
  },
];
