import { useState } from 'react';
import './App.css';
import MainMenu from './components/MainMenu';
import ProjectList from './components/ProjectList';
import ProjectDetails from './components/ProjectDetails';
import AboutMe from './components/AboutMe';
import { Content } from './utils/Types';
import { SetContentContext } from './utils/Contexts';

function App() {
  const [content, setContent] = useState(Content.mainMenu);

  function displayContent() {
    switch (content) {
      case Content.mainMenu:
        return <MainMenu />;
      case Content.projectList:
        return <ProjectList title={'This needs to change dynamically'} />;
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
