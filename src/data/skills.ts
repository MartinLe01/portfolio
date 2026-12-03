import { type skillsInfo } from '../types';
import htmlLogo from '../assets/logos/html5.svg';
import cssLogo from '../assets/logos/css.svg';
import javascriptLogo from '../assets/logos/javascript.svg';
import typescriptLogo from '../assets/logos/typescript.svg';
import reactLogo from '../assets/logos/react.svg';
import tailwindLogo from '../assets/logos/tailwindcss.svg';

export const frontend: skillsInfo[] = [
  {
    id: 'html5',
    title: 'HTML',
    logo: htmlLogo,
  },
  {
    id: 'css',
    title: 'CSS',
    logo: cssLogo,
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    logo: javascriptLogo,
  },
  {
    id: 'typescript',
    title: 'TypeScript',
    logo: typescriptLogo,
  },
  {
    id: 'react',
    title: 'React',
    logo: reactLogo,
  },
  {
    id: 'tailwind',
    title: 'Tailwind CSS',
    logo: tailwindLogo,
  },
];
