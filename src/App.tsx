import { useEffect, useState } from 'react';
import './App.css';
import MainMenu from './components/MainMenu';
import ProjectList from './components/ProjectList';
import ProjectDetails from './components/ProjectDetails';
import AboutMe from './components/AboutMe';
import {
  Content,
  Locales,
  ProjectsType,
  type AppState,
  type Navigation,
  type Project,
} from './utils/Types';
import {
  IsMobileContext,
  NavigationContext,
  LocaleContext,
  LocaleTextsContext,
} from './utils/Contexts';
import isHex from './utils/isHex';
import interpolate from './utils/colorInterpolate';

const BASE = import.meta.env.BASE_URL;
const defaultBGColor = '002e0f';
const projects: Project[] = await (await fetch(`${BASE}projects.json`)).json();
const projectsCS: Project[] = await (
  await fetch(`${BASE}projectsCS.json`)
).json();
const textsCS = [
  'Zpět',
  'Přecdchozí',
  'Následující',
  'Jsem programátor, grafický designer a fotograf a kombinuji své dovednosti ve vývoji webových stránek. Primárně se zaměřuji na kompletní front-end – design, implementaci, grafický a fotografický obsah a uživatelské testování. Rád Vám představím některé z mých projektů.',
  'Resumé',
  'Programování',
  'Grafický design',
  'Forografie',
  'Vzdělání',
  '2019-2026, Masarykova Univerzita, Fakulta Informatiky, obor Grafický design',
  'Magisterská práce: Interactive Web Platform for Presenting 3D Models of Folk Costumes',
  'Ukázka',
  'Práce na is.muni',
  'Dovednosti',
  'Programování',
  'JavaScript, TypeScript, HTML, CSS, React, Tailwind, p5.js, three.js',
  'Základní znalosti: Git, REST, Vitest, NestJS, Node.js, PostgreSQL, SEO',
  'C#, C++, Java, Python',
  'Grafický design',
  'Adobe: Illustrator, Photoshop, InDesign, Lightroom, Premiere, AfterEffects',
  'Blender',
  'Figma, Canva',
  'Fotografie',
  'Uživatelský výzkum a testování',
  'Další dovednosti',
  'Fotogrametrie, RealityScan',
  'Reaper',
  'Kontakt',
  'Programování',
  'Grafický design',
  'Fotografie',
];
const textsEN = [
  'Back',
  'Previous',
  'Next',
  'I am a programmer, graphic designer and photographer and I combine my experience to build websites. I mainly focus on the complete front-end process – design, implementation, graphical and photography content and user testing. Im happy to show some of my projects.',
  'About Me',
  'Programming',
  'Graphic Design',
  'Photography',
  'Education',
  '2019-2026, Masaryk University, Faculty of Informatics, Graphic Design specialization',
  "Master's thesis: Interactive Web Platform for Presenting 3D Models of Folk Costumes",
  'Work Showcase',
  'Thesis on is.muni',
  'Skills',
  'Programming',
  'JavaScript, TypeScript, HTML, CSS, React, Tailwind, p5.js, three.js',
  'Basic knowledge: Git, REST, Vitest, NestJS, Node.js, PostgreSQL, SEO',
  'C#, C++, Java, Python',
  'Graphic Design',
  'Adobe: Illustrator, Photoshop, InDesign, Lightroom, Premiere, AfterEffects',
  'Blender',
  'Figma, Canva',
  'Photography',
  'User research and testing',
  'Other random skills',
  'Photogrammetry, RealityScan',
  'Reaper',
  'Contact',
  'Programming',
  'Graphic design',
  'Photography',
];

function App() {
  const [isMobile, setIsMobile] = useState<boolean>(
    window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 1080,
  );
  const [locale, setLocale] = useState(Locales.en);
  const [localeTexts, setLocaleTexts] = useState(textsEN);
  const [appState, setAppState] = useState<AppState>({
    content: Content.mainMenu,
    projectsType: ProjectsType.prog,
    projectID: null,
    projectIndex: null,
    bgColor: defaultBGColor,
  });

  const [lastBGColor, setLastBGColor] = useState(defaultBGColor);
  const [interpolatedBGColor, setInterpolatedBGColor] =
    useState(defaultBGColor);

  useEffect(() => {
    if (lastBGColor === appState.bgColor) return () => {};
    let i = 0;

    const interval = setInterval(() => {
      if (i >= 100) {
        setLastBGColor(appState.bgColor);
        setInterpolatedBGColor(appState.bgColor);
        clearInterval(interval);
      }
      setInterpolatedBGColor(
        interpolate(lastBGColor, appState.bgColor, i / 100),
      );
      i += 2;
    }, 20);

    return () => clearInterval(interval);
  }, [appState.bgColor, lastBGColor]);

  function toggleLocale() {
    if (locale === Locales.en) {
      setLocaleTexts(textsCS);
      setLocale(Locales.cs);
    } else {
      setLocaleTexts(textsEN);
      setLocale(Locales.en);
    }
  }

  function isColorSafe(color: string) {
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
      projectsType,
      bgColor: defaultBGColor,
    }));
    resetScroll();
  }

  function openProject(projectID: number) {
    const index = getProjectIndex(projectID);

    if (index !== null) {
      setAppState((prev) => ({
        ...prev,
        content: Content.projectDetails,
        projectID,
        projectIndex: index,
        bgColor: projects[index].bgColor || defaultBGColor,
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
      bgColor: defaultBGColor,
    }));
    resetScroll();
  }

  function openAboutMe() {
    setAppState((prev) => ({
      ...prev,
      content: Content.aboutMe,
      bgColor: defaultBGColor,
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
        bgColor: projects[nextProjectIndex].bgColor || defaultBGColor,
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
        bgColor: projects[prevProjectIndex].bgColor || defaultBGColor,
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
        content,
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
        return (
          <ProjectList
            projects={locale === Locales.en ? projects : projectsCS}
            type={appState.projectsType}
          />
        );
      case Content.projectDetails:
        if (appState.projectIndex !== null)
          return (
            <ProjectDetails
              project={
                locale === Locales.en
                  ? projects[appState.projectIndex]
                  : projectsCS[appState.projectIndex]
              }
            />
          );
        return (
          <ProjectList
            projects={locale === Locales.en ? projects : projectsCS}
            type={appState.projectsType}
          />
        );
      case Content.aboutMe:
        return <AboutMe />;
      default:
        return <MainMenu />;
    }
  }

  const safeBGColor = isColorSafe(interpolatedBGColor)
    ? interpolatedBGColor
    : defaultBGColor;

  return (
    <div
      className={'h-full w-full flex flex-col items-center'}
      style={{ backgroundColor: `#${safeBGColor}` }}
    >
      <NavigationContext.Provider value={navigation}>
        <IsMobileContext.Provider value={isMobile}>
          <LocaleContext value={{ locale, toggleLocale }}>
            <LocaleTextsContext.Provider value={localeTexts}>
              {displayContent()}
            </LocaleTextsContext.Provider>
          </LocaleContext>
        </IsMobileContext.Provider>
      </NavigationContext.Provider>
    </div>
  );
}

export default App;
