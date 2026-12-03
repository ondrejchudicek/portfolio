export const Content = {
  mainMenu: 'mainMenu',
  projectList: 'projectList',
  projectDetails: 'projectDetails',
  aboutMe: 'aboutMe',
};

export const ProjectsType = {
  web: 'web',
  gd: 'gd',
  photo: 'photo',
};

export interface Project {
  id: number;
  title: string;
  shortDescription: string;
  descriptions: string[];
  images: string[];
  type: string | string[];
}

export interface AppState {
  content: string;
  projectsType: string;
  projectID: number;
}
