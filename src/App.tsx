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
import isHex from './utils/isHex';

const projects: Project[] = await (await fetch('/projects.json')).json();

function App() {
  const [appState, setAppState] = useState<AppState>({
    content: Content.mainMenu,
    projectsType: ProjectsType.prog,
    projectID: null,
    projectIndex: null,
    bgColor: '002e0f',
  });

  const [newBGColor, setNewBGColor] = useState(appState.bgColor);
  const [oldBGColor, setOldBGColor] = useState(appState.bgColor);

  /*useEffect(() => {
    const interval = setInterval(() => {
      setAnimatedBGColor((prev) => {
        if (prev >= text.length) {
          clearInterval(interval);
          return text.length;
        }

        return prev + 3;
      });
    }, 20);

    return () => clearInterval(interval);
  }, []);*/

  const [isMobile, setIsMobile] = useState<boolean>(
    window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 1080,
  );

  function isColorSafe(color: string) {
    console.log(color);
    console.log(color.length);
    return (color.length === 6 || color.length === 8) && isHex(color);
  }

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
      bgColor: '002e0f',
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
        bgColor: projects[index].bgColor || '',
      }));
      console.log(appState.bgColor);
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
      bgColor: '002e0f',
    }));
    resetScroll();
  }

  function openAboutMe() {
    setAppState((prev) => ({
      ...prev,
      content: Content.aboutMe,
      bgColor: '002e0f',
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
        bgColor: projects[nextProjectIndex].bgColor || '',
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
        bgColor: projects[prevProjectIndex].bgColor || '',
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
        bgColor: '002f0e',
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

  const safeBGColor = isColorSafe(appState.bgColor)
    ? appState.bgColor
    : '002e0f';

  return (
    <div
      className={'h-full w-full flex flex-col items-center'}
      style={{ backgroundColor: `#${safeBGColor}` }}
    >
      <NavigationContext.Provider value={navigation}>
        <IsMobileContext.Provider value={isMobile}>
          {displayContent()}
        </IsMobileContext.Provider>
      </NavigationContext.Provider>
    </div>
  );
}

export default App;
