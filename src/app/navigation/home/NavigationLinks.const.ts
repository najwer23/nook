import type { NavigationLinkSection } from '../Naviagtion.types';
import { navigationLinkSectionsSort } from '../Naviagtion.utils';

const sections: NavigationLinkSection[] = [
  {
    title: 'Account',
    links: [{ to: '/auth/login', label: 'Log in', only: 'mobile' }],
  },
  {
    title: 'Tools',
    links: [
      { to: '/weather', label: 'Weather' },
      { to: '/', label: 'About' },
      { to: '/stock-quotes', label: 'Stock Quotes' },
      { to: '/visitors', label: 'Visitors' },
      { to: '/blog-post-creator', label: 'Blog Post Creator' },
      { to: '/vacations', label: 'Vacations' },
      { to: '/gps-session', label: 'Gps Session' },
      { to: '/music', label: 'Music' },
    ],
  },
  {
    title: 'Projects',
    links: [
      { to: 'https://najwer23.github.io/najwer23morsels', label: 'najwer23morsels', type: 'external' },
      { to: 'https://najwer23.github.io/react-starter/', label: 'React Starter', type: 'external' },
      { to: 'https://www.npmjs.com/package/najwer23lang', label: 'najwer23lang', type: 'external' },
    ],
  },
  {
    title: 'More of Me',
    links: [
      { to: 'https://najwer23.github.io/', label: 'Portfolio', type: 'external' },
      { to: 'https://najwer23.github.io/resume/', label: 'Résumé', type: 'external' },
      { to: 'https://najwer23.github.io/#/blog', label: 'Blog', type: 'external' },
      { to: 'https://najwer23.github.io/#/contact', label: 'Contact', type: 'external' },
    ],
  },
  {
    title: 'Social Media',
    links: [
      { to: 'https://www.npmjs.com/~najwer23', label: 'NPM' },
      { to: 'https://github.com/najwer23', label: 'GitHub' },
      { to: 'https://linkedin.com/in/najwer23', label: 'Linkedin' },
      { to: 'https://x.com/najwer23', label: 'X' },
      { to: 'https://pl.pinterest.com/najwer23/', label: 'Pinterest' },
      { to: 'https://leetcode.com/u/najwer23/', label: 'Leetcode' },
      { to: 'https://gitfut.com/najwer23', label: 'Gitfut' },
    ],
  },
];

export const navigationHomeLinkSections: NavigationLinkSection[] = navigationLinkSectionsSort(sections);
