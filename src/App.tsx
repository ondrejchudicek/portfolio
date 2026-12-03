import { useState } from 'react';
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
} from './utils/Types';
import { NavigationContext } from './utils/Contexts';

const projects = await (await fetch('/projects.json')).json();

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

  const navigation: Navigation = {
    mainMenu: openMainMenu,
    aboutMe: openAboutMe,
    projectList: openProjectList,
    project: openProject,
  };

  function displayContent() {
    switch (appState.content) {
      case Content.mainMenu:
        return <MainMenu />;
      case Content.projectList:
        return (
          <ProjectList
            title={'This needs to change dynamically'}
            projects={projects}
            type={appState.projectsType}
          />
        );
      case Content.projectDetails:
        // redo this to actually go through projects and lookup id
        return <ProjectDetails project={projects[appState.projectID]} />;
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
