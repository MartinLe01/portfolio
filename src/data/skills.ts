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
    colors: 'border-[#E34F26] bg-[#F2AB97]',
  },
  {
    id: 'css',
    title: 'CSS',
    logo: cssLogo,
    colors: 'border-[#663399] bg-[#AD85D6]',
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    logo: javascriptLogo,
    colors: 'border-[#F7DF1E] bg-[#FBEE8E]',
  },
  {
    id: 'typescript',
    title: 'TypeScript',
    logo: typescriptLogo,
    colors: 'border-[#3178C6] bg-[#A1C3E8]',
  },
  {
    id: 'react',
    title: 'React',
    logo: reactLogo,
    colors: 'border-[#61DAFB] bg-[#B9EFFD]',
  },
  {
    id: 'tailwind',
    title: 'Tailwind CSS',
    logo: tailwindLogo,
    colors: 'border-[#06B6D4] bg-[#61E3FA]',
  },
];
