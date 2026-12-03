import { type Skill, type Translations } from '../types';
import htmlLogo from '../assets/logos/html5.svg';
import cssLogo from '../assets/logos/css.svg';
import javascriptLogo from '../assets/logos/javascript.svg';
import typescriptLogo from '../assets/logos/typescript.svg';
import reactLogo from '../assets/logos/react.svg';
import tailwindLogo from '../assets/logos/tailwindcss.svg';
import designLogo from '../assets/logos/design.svg';
import figmaLogo from '../assets/logos/figma.svg';
import bootstrapLogo from '../assets/logos/bootstrap.svg';
import wordpressLogo from '../assets/logos/wordpress.svg';
import gitLogo from '../assets/logos/git.svg';
import githubLogo from '../assets/logos/github.svg';
import vscodeLogo from '../assets/logos/visualStudioCode.svg';
import viteLogo from '../assets/logos/vite.svg';
import vercelLogo from '../assets/logos/vercel.svg';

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
        title: 'Bootstrap',
        logo: bootstrapLogo,
      },
      {
        title: 'WordPress',
        logo: wordpressLogo,
      },
    ],
  },
  {
    id: 'tools',
    wide: true,
    skills: [
      {
        title: 'Git',
        logo: gitLogo,
      },
      {
        title: 'GitHub',
        logo: githubLogo,
      },
      {
        title: 'VS Code',
        logo: vscodeLogo,
      },
      {
        title: 'Vite',
        logo: viteLogo,
      },
      {
        title: 'Vercel',
        logo: vercelLogo,
      },
    ],
  },
];
