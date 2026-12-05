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
  type Project,
} from './utils/Types';
import { IsMobileContext, NavigationContext } from './utils/Contexts';

const projects: Project[] = await (await fetch('/projects.json')).json();

function App() {
  const [appState, setAppState] = useState<AppState>({
    content: Content.mainMenu,
    projectsType: ProjectsType.prog,
    projectID: null,
    projectIndex: null,
  });

  const [isMobile, setIsMobile] = useState<boolean>(
    window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 1080,
  );

  window.addEventListener('resize', () => {
    if (
      (window.matchMedia('(pointer: coarse)').matches ||
        window.innerWidth < 1080) !== isMobile
    )
      setIsMobile(!isMobile);
  });

  function getProjectIndex(id: number) {
    for (let i = 0; i < projects.length; i++) {
      if (projects[i].id === id) {
        return i;
      }
    }
    return null;
  }

  function getNextProjectIndex(currentIndex: number) {
    // wraps around
    for (let i = currentIndex + 1; i < projects.length + currentIndex; i++) {
      const project = projects[i % projects.length];

      // looks for next project of the same type as currently selected
      if (
        (typeof project.type === 'string' &&
          project.type === appState.projectsType) ||
        project.type.includes(appState.projectsType)
      ) {
        return i % projects.length;
      }
    }
    return currentIndex;
  }

  function getPrevProjectIndex(currentIndex: number) {
    // wraps around
    for (let i = currentIndex - 1 + projects.length; i > currentIndex; i--) {
      const project = projects[i % projects.length];

      // looks for next project of the same type as currently selected
      if (
        (typeof project.type === 'string' &&
          project.type === appState.projectsType) ||
        project.type.includes(appState.projectsType)
      ) {
        return i % projects.length;
      }
    }
    return currentIndex;
  }

  function resetScroll() {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openProjectList(projectsType: string) {
    setAppState((prev) => ({
      ...prev,
      content: Content.projectList,
      projectsType: projectsType,
    }));
    resetScroll();
  }

  function openProject(projectID: number) {
    const index = getProjectIndex(projectID);

    if (index !== null) {
      setAppState((prev) => ({
        ...prev,
        content: Content.projectDetails,
        projectID: projectID,
        projectIndex: index,
      }));
      resetScroll();
    } else {
      setAppState((prev) => ({
        ...prev,
        projectIndex: null,
      }));
    }
  }

  function openMainMenu() {
    setAppState((prev) => ({
      ...prev,
      content: Content.mainMenu,
    }));
    resetScroll();
  }

  function openAboutMe() {
    setAppState((prev) => ({
      ...prev,
      content: Content.aboutMe,
    }));
    resetScroll();
  }

  function nextProject() {
    if (appState.projectIndex !== null) {
      const nextProjectIndex = getNextProjectIndex(appState.projectIndex);

      setAppState((prev) => ({
        ...prev,
        content: Content.projectDetails,
        projectID: projects[nextProjectIndex].id,
        projectIndex: nextProjectIndex,
      }));
      resetScroll();
    }
  }

  function prevProject() {
    if (appState.projectIndex !== null) {
      const prevProjectIndex = getPrevProjectIndex(appState.projectIndex);

      setAppState((prev) => ({
        ...prev,
        content: Content.projectDetails,
        projectID: projects[prevProjectIndex].id,
        projectIndex: prevProjectIndex,
      }));
      resetScroll();
    }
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
    resetScroll();
  }

  const navigation: Navigation = {
    mainMenu: openMainMenu,
    aboutMe: openAboutMe,
    projectList: openProjectList,
    project: openProject,
    up: goUp,
    next: nextProject,
    prev: prevProject,
  };

  function displayContent() {
    switch (appState.content) {
      case Content.mainMenu:
        return <MainMenu />;
      case Content.projectList:
        return <ProjectList projects={projects} type={appState.projectsType} />;
      case Content.projectDetails:
        if (appState.projectIndex !== null)
          return <ProjectDetails project={projects[appState.projectIndex]} />;
        return <ProjectList projects={projects} type={appState.projectsType} />;
      case Content.aboutMe:
        return <AboutMe />;
      default:
        return <MainMenu />;
    }
  }

  return (
    <NavigationContext.Provider value={navigation}>
      <IsMobileContext.Provider value={isMobile}>
        {displayContent()}
      </IsMobileContext.Provider>
    </NavigationContext.Provider>
  );
}

export default App;
