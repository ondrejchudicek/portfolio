import { useState, type ReactNode } from 'react';
import './App.css';
import MainMenu from './components/MainMenu';
import ProjectList from './components/ProjectList';
import ProjectDetails from './components/ProjectDetails';
import AboutMe from './components/AboutMe';
import {
  Content,
  ProjectsType,
  type AppState,
  type Navigation,
  type Project,
} from './utils/Types';
import { NavigationContext } from './utils/Contexts';

const projects: Project[] = await (await fetch('/projects.json')).json();

function App() {
  const [appState, setAppState] = useState<AppState>({
    content: Content.mainMenu,
    projectsType: ProjectsType.web,
    projectID: 1,
  });

  function openProjectList(projectsType: string) {
    setAppState((prev) => ({
      ...prev,
      content: Content.projectList,
      projectsType: projectsType,
    }));
  }

  function openProject(projectID: number) {
    setAppState((prev) => ({
      ...prev,
      content: Content.projectDetails,
      projectID: projectID,
    }));
  }

  function openMainMenu() {
    setAppState((prev) => ({
      ...prev,
      content: Content.mainMenu,
    }));
  }

  function openAboutMe() {
    setAppState((prev) => ({
      ...prev,
      content: Content.aboutMe,
    }));
  }

  function goUp() {
    setAppState((prev) => {
      const content =
        prev.content === Content.projectDetails
          ? Content.projectList
          : Content.mainMenu;

      return {
        ...prev,
        content: content,
      };
    });
  }

  const navigation: Navigation = {
    mainMenu: openMainMenu,
    aboutMe: openAboutMe,
    projectList: openProjectList,
    project: openProject,
    up: goUp,
  };

  function displayContent() {
    switch (appState.content) {
      case Content.mainMenu:
        return <MainMenu />;
      case Content.projectList:
        return <ProjectList projects={projects} type={appState.projectsType} />;
      case Content.projectDetails:
        for (let i = 0; i < projects.length; i++) {
          if (projects[i].id === appState.projectID) {
            return <ProjectDetails project={projects[i]} />;
          }
        }
        return <ProjectList projects={projects} type={appState.projectsType} />;
      case Content.aboutMe:
        return <AboutMe />;
      default:
        return <MainMenu />;
    }
  }

  return (
    <NavigationContext.Provider value={navigation}>
      {displayContent()}
    </NavigationContext.Provider>
  );
}

export default App;
