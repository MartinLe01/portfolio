export type buttonVariation =
  | 'primary'
  | 'secondary'
  | 'navlink_primary'
  | 'navlink_ghost'
  | 'icon'
  | 'icon_ghost';

export const variationStyles: Record<buttonVariation, string> = {
  primary:
    'bg-blueberry text-cream border-3 border-ink shadow-neo-sm px-4 py-2 md:px-6 md:py-3 transition ease-in-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-neo-md active:translate-x-[3px] active:translate-y-[3px] active:shadow-none',
  secondary:
    'bg-cream text-ink border-3 border-ink px-4 py-2 md:px-6 md:py-3 transition ease-in-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-neo-md active:translate-x-[3px] active:translate-y-[3px] active:shadow-none',
  navlink_primary:
    'bg-blueberry text-cream border-3 border-ink shadow-neo-sm p-1 transition ease-in-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-neo-md active:translate-x-[3px] active:translate-y-[3px] active:shadow-none',
  navlink_ghost:
    'bg-cream-tinted border-3 border-cream-tinted px-1 py-5 flex items-center gap-3 transition ease-in-out hover:border-ink hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-ink hover:shadow-neo-md active:translate-x-0.5 active:translate-y-0.5 active:shadow-none',
  icon: 'border-3 border-ink shadow-neo-sm shadow-ink bg-ink transition ease-in-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-neo-md active:translate-x-[3px] active:translate-y-[3px] active:shadow-none',
  icon_ghost:
    'bg-cream-tinted border-3 border-cream-tinted transition ease-in-out hover:border-ink hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-ink hover:shadow-neo-md active:translate-x-0.5 active:translate-y-0.5 active:shadow-none',
};

export type navLinkInfo = {
  id: keyof Translations['nav']['links'];
  title: string;
  icon: string;
};

export type skillsInfo = {
  id: string;
  title: string;
  logo: string;
  colors: string;
};

export type Language = 'en' | 'cs';

export type Translations = {
  nav: {
    links: {
      home: string;
      about: string;
      projects: string;
      skills: string;
      contact: string;
    };
    altTexts: {
      openIcon: string;
      closeIcon: string;
      expandSidebar: string;
      collapseSidebar: string;
    };
  };
  home: {
    greeting: string;
    viewProjects: string;
    contactMe: string;
  };
  about: {
    heading: string;
    text: string[];
    tags: {
      openToWork: string;
      prague: string;
      remote: string;
      bachelor: string;
      czech: string;
      english: string;
    };
    downloadCV: string;
    githubLabel: string;
    profilePicture: string;
  };
  projects: {
    heading: string;
  };
  skills: {
    heading: string;
    categories: {
      frontend: string;
      design: string;
      extras: string;
      tools: string;
    };
  };
  contact: {
    heading: string;
    infoCard: {
      letsTalk: string;
      infoText: string;
      resume: string;
      resumeLink: string;
    };
    formCard: {
      name: string;
      email: string;
      message: string;
      buttons: {
        send: string;
      };
    };
  };
};
