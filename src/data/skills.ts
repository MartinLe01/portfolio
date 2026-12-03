import { type Skill, type Translations } from '../types';
import htmlLogo from '../assets/logos/html5.svg';
import cssLogo from '../assets/logos/css.svg';
import javascriptLogo from '../assets/logos/javascript.svg';
import typescriptLogo from '../assets/logos/typescript.svg';
import reactLogo from '../assets/logos/react.svg';
import tailwindLogo from '../assets/logos/tailwindcss.svg';

type skillCategory = {
  id: keyof Translations['skills']['categories'];
  skills: Skill[];
};

export const skillsCategory: skillCategory[] = [
  {
    id: 'frontend',
    skills: [
      {
        title: 'HTML',
        logo: htmlLogo,
        className: 'border-[#E34F26] bg-[#F2AB97]',
      },
      {
        title: 'CSS',
        logo: cssLogo,
        className: 'border-[#663399] bg-[#AD85D6]',
      },
      {
        title: 'JavaScript',
        logo: javascriptLogo,
        className: 'border-[#F7DF1E] bg-[#FBEE8E]',
      },
      {
        title: 'TypeScript',
        logo: typescriptLogo,
        className: 'border-[#3178C6] bg-[#A1C3E8]',
      },
      {
        title: 'React',
        logo: reactLogo,
        className: 'border-[#61DAFB] bg-[#B9EFFD]',
      },
      {
        title: 'Tailwind CSS',
        logo: tailwindLogo,
        className: 'border-[#06B6D4] bg-[#61E3FA]',
      },
    ],
  },
  {
    id: 'design',
    skills: [
      {
        title: 'HTML',
        logo: htmlLogo,
        className: 'border-[#E34F26] bg-[#F2AB97]',
      },
    ],
  },
  {
    id: 'extras',
    skills: [
      {
        title: 'HTML',
        logo: htmlLogo,
        className: 'border-[#E34F26] bg-[#F2AB97]',
      },
    ],
  },
  {
    id: 'tools',
    skills: [
      {
        title: 'HTML',
        logo: htmlLogo,
        className: 'border-[#E34F26] bg-[#F2AB97]',
      },
    ],
  },
];
