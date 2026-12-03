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
      },
      {
        title: 'CSS',
        logo: cssLogo,
      },
      {
        title: 'JavaScript',
        logo: javascriptLogo,
      },
      {
        title: 'TypeScript',
        logo: typescriptLogo,
      },
      {
        title: 'React',
        logo: reactLogo,
      },
      {
        title: 'Tailwind CSS',
        logo: tailwindLogo,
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
      },
      {
        title: 'Figma',
        logo: figmaLogo,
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
      },
    ],
  },
];
