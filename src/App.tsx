import { useState } from 'react';
import './App.css';
import MainMenu from './components/MainMenu';
import ProjectList from './components/ProjectList';
import ProjectDetails from './components/ProjectDetails';
import AboutMe from './components/AboutMe';
import { Content, ProjectsType, type AppState } from './utils/Types';
import { SetContentContext } from './utils/Contexts';

const PROJECTS = await (await fetch('/projects.json')).json();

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

  function displayContent() {
    switch (appState.content) {
      case Content.mainMenu:
        return <MainMenu />;
      case Content.projectList:
        return (
          <ProjectList
            title={'This needs to change dynamically'}
            projects={PROJECTS}
            type={ProjectsType.gd}
          />
        );
      case Content.projectDetails:
        return (
          <ProjectDetails
            title="Project title"
            image="/images/ph.jpg"
            desc="dfuivagsfg  a ifghajikdsuy gfuas hjkjkfasgh uidgjhka fkaghsdkufghjak kfasiduf ghiuasd ifuhisdhfouhasud luhds"
          />
        );
      case Content.aboutMe:
        return <AboutMe />;
      default:
        return <MainMenu />;
    }
  }

  return (
    <SetContentContext.Provider value={setContent}>
      {displayContent()}
    </SetContentContext.Provider>
  );
}

export default App;
