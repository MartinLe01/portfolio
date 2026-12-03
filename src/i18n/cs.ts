import { type Translations } from '../types';

export const cs: Translations = {
  nav: {
    links: {
      home: 'Domů',
      about: 'O Mně',
      projects: 'Projekty',
      skills: 'Dovednosti',
      contact: 'Kontakt',
    },
    altTexts: {
      openIcon: 'Otevřít menu',
      closeIcon: 'Zavřít menu',
      expandSidebar: 'Rozbalit postranní panel',
      collapseSidebar: 'Sbalit postranní panel',
    },
  },
  home: {
    greeting: 'Ahoj, jmenuji se',
    viewProjects: 'Moje projekty',
    contactMe: 'Napište mi',
  },
  about: {
    heading: 'O MNĚ',
    text: [
      'Ahoj, jsem Chi Thanh Le, ale klidně mi můžete říkat Martin. Frontend vývojář pracující s Reactem a TypeScriptem, s přesahem do UX/UI designu.',
      'Vystudoval jsem obor Aplikovaná informatika, kde jsem se dostal k webovému vývoji a UX/UI designu. Po dokončení studia jsem se zaměřil na rozšiřování svých frontendových dovedností U+2013 hlavně React, TypeScript a Tailwind CSS. Nejlépe se učím tím, že stavím projekty od plánování až po nasazení. Moje projekty mě naučily, jak důležité je plánování, takže si design a strukturu promyslím dřív, než začnu programovat. Teď hledám svou první práci jako junior frontend vývojář v Praze.',
    ],
    tags: {
      openToWork: 'Hledám práci',
      prague: 'Praha',
      remote: 'Práce na dálku',
      bachelor: 'Bc. Aplikovaná Informatika',
      czech: 'Čeština',
      english: 'Angličtina',
    },
    downloadCV: 'Stáhnout CV',
    githubLabel: 'Profil na GitHubu',
    profilePicture: 'Portrét Martina Le',
  },
  projects: {
    heading: 'PROJEKTY',
  },
  skills: {
    heading: 'DOVEDNOSTI',
    categories: {
      frontend: 'Frontend',
      design: 'Design',
      extras: 'Další',
      tools: 'Nástroje',
    },
  },
  contact: {
    heading: 'KONTAKT',
    infoCard: {
      letsTalk: 'Ozvěte se!',
      infoText:
        'V současné době hledám pozici junior frontend vývojáře v Praze nebo na dálku, ať už na plný úvazek, částečný úvazek nebo v rámci stáže.\nNeváhejte mě kontaktovat, klidně jen s krátkým dotazem!',
      resume: 'Životopis',
      resumeLink: 'Stáhnout CV',
    },
    formCard: {
      name: 'Jméno',
      email: 'Email',
      message: 'Zpráva',
      buttons: {
        send: 'Odeslat',
      },
    },
  },
};
