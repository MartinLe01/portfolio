import { type Translations } from '../types';

export const en: Translations = {
  nav: {
    links: {
      home: 'Home',
      about: 'About Me',
      projects: 'Projects',
      skills: 'My Skills',
      contact: 'Contact',
    },
    altTexts: {
      openIcon: 'Open menu',
      closeIcon: 'Close menu',
      expandSidebar: 'Expand sidebar',
      collapseSidebar: 'Collapse sidebar',
    },
  },
  home: {
    greeting: "Hi, I'm",
    viewProjects: 'View projects',
    contactMe: 'Contact me',
  },
  about: {
    heading: 'ABOUT ME',
    text: [
      "Hi, I'm Chi Thanh Le, but you can just call me Martin. I'm a frontend developer building with React and TypeScript, with a background in UX/UI design.",
      'I studied Applied Informatics, where I got into web development and UX/UI design. After graduating, I focused on expanding my frontend skills - mainly React, TypeScript, and Tailwind CSS. I learn best by building projects from planning all the way to deployment. My projects have taught me the value of planning, so I design and structure things before I do any coding. I am now looking for my first job as a junior frontend developer in Prague.',
    ],
    tags: {
      openToWork: 'Open to work',
      prague: 'Prague',
      remote: 'Remote',
      bachelor: "Bachelor's in Applied Informatics",
      czech: 'Czech',
      english: 'English',
    },
    downloadCV: 'Download CV',
    githubLabel: 'GitHub profile',
    profilePicture: 'Portrait photo of Martin Le',
  },
  projects: {
    heading: 'PROJECTS',
  },
  skills: {
    heading: 'MY SKILLS',
    categories: {
      frontend: 'Frontend',
      design: 'Design',
      extras: 'Extras',
      tools: 'Tools',
    },
  },
  contact: {
    heading: 'CONTACT',
    infoCard: {
      letsTalk: "Let's talk!",
      infoText:
        "I am currently looking for a role as a junior frontend developer in Prague or remote, whether full-time, part-time, or an internship.\nDon't hesitate to reach out, even for a quick chat!",
      resume: 'Resume',
      resumeLink: 'Download CV',
    },
    formCard: {
      name: 'Name',
      email: 'Email',
      message: 'Message',
      buttons: {
        send: 'Send',
      },
    },
  },
};
