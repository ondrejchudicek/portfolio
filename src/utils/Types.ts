export const Content = {
  mainMenu: 'mainMenu',
  projectList: 'projectList',
  projectDetails: 'projectDetails',
  aboutMe: 'aboutMe',
};

export const ProjectType = {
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
