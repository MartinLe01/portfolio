import { type Skill, type Translations } from '../types';
import htmlLogo from '../assets/logos/html5.svg';
import cssLogo from '../assets/logos/css.svg';
import javascriptLogo from '../assets/logos/javascript.svg';
import typescriptLogo from '../assets/logos/typescript.svg';
import reactLogo from '../assets/logos/react.svg';
import tailwindLogo from '../assets/logos/tailwindcss.svg';
import designLogo from '../assets/logos/design.svg';
import figmaLogo from '../assets/logos/figma.svg';

type SkillCategory = {
  id: keyof Translations['skills']['categories'];
  wide: boolean;
  skills: Skill[];
};

export const skillsCategory: SkillCategory[] = [
  {
    id: 'frontend',
    wide: true,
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
        className: 'border-[#9D8C06] bg-[#FDF5BA]',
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
    wide: false,
    skills: [
      {
        title: 'UX/UI Design',
        logo: designLogo,
        className: 'border-[#E34F26] bg-[#F2AB97]',
      },
      {
        title: 'Figma',
        logo: figmaLogo,
        className: 'border-[#E34F26] bg-[#F2AB97]',
      },
    ],
  },
  {
    id: 'extras',
    wide: false,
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
    wide: true,
    skills: [
      {
        title: 'HTML',
        logo: htmlLogo,
        className: 'border-[#E34F26] bg-[#F2AB97]',
      },
    ],
  },
];
