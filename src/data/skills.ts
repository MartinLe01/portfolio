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

export const frontend: skillCategory[] = [
  {
    id: 'frontend',
    skills: [
      {
        title: 'HTML',
        logo: htmlLogo,
        colors: 'border-[#E34F26] bg-[#F2AB97]',
      },
      {
        title: 'CSS',
        logo: cssLogo,
        colors: 'border-[#663399] bg-[#AD85D6]',
      },
      {
        title: 'JavaScript',
        logo: javascriptLogo,
        colors: 'border-[#F7DF1E] bg-[#FBEE8E]',
      },
      {
        title: 'TypeScript',
        logo: typescriptLogo,
        colors: 'border-[#3178C6] bg-[#A1C3E8]',
      },
      {
        title: 'React',
        logo: reactLogo,
        colors: 'border-[#61DAFB] bg-[#B9EFFD]',
      },
      {
        title: 'Tailwind CSS',
        logo: tailwindLogo,
        colors: 'border-[#06B6D4] bg-[#61E3FA]',
      },
    ],
  },
];
