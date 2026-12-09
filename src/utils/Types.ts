export const Content = {
  mainMenu: 'mainMenu',
  projectList: 'projectList',
  projectDetails: 'projectDetails',
  aboutMe: 'aboutMe',
};

export const ProjectsType = {
  prog: 'prog',
  gd: 'gd',
  photo: 'photo',
};

export interface Image {
  src: string;
  title: string;
}

export interface Link {
  url: string;
  title: string;
}

export interface Project {
  id: number;
  title: string;
  shortDescription: string;
  descriptions: string[];
  images: Image[];
  type: string | string[];
  links: Link[];
  bgColor: string;
}

export interface AppState {
  content: string;
  projectsType: string;
  projectID: number | null;
  projectIndex: number | null;
  bgColor: string;
}

export interface Navigation {
  mainMenu: () => void;
  aboutMe: () => void;
  projectList: (projectType: string) => void;
  project: (projectID: number) => void;
  up: () => void;
  next: () => void;
  prev: () => void;
}

export const Locales = {
  cs: 'cs',
  en: 'en',
};
