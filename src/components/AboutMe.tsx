import Title from './Title';
import { useNavigationContext } from '../utils/Contexts';
import CopyText from './CopyText';
import HorSpacer from './HorSpacer';

export default function AboutMe() {
  const navigation = useNavigationContext();

  return (
    <div className="w-full max-w-200 h-fit flex flex-col p-(--padding)">
      <Title hasBack={true}>Mgr. Ondřej Chudíček</Title>
      <div className="text-left">
        <h2>Education</h2>
        <p>
          2019-2026, Masaryk University, Faculty of Informatics, Graphic Design
          specialization
        </p>
        <br />
        <p>
          Master's thesis: Interactive Web Platform for Presenting 3D Models of
          Folk Costumes
        </p>
        <div className="flex w-full h-fit pt-3 justify-end gap-x-5">
          <button
            onClick={() => navigation.project(0)}
            className="cursor-pointer"
          >
            | Work Showcase |
          </button>
          <a href="https://is.muni.cz/th/vh8i9/">| Thesis on is.muni |</a>
        </div>
      </div>
      <HorSpacer tw="w-[50%] h-25" />
      <div className="text-left flex flex-col gap-y-3">
        <h2>Skills</h2>
        <p>Programming</p>
        <ul>
          <li>
            JavaScript, TypeScript, HTML, CSS, React, Tailwind, p5.js, three.js
          </li>
          <li>
            Basic knowledge: Git, REST, Vitest, NestJS, Node.js, PostgreSQL, SEO
          </li>
          <li>C#, C++, Java, Python</li>
        </ul>
        <br />
        <p>Graphic Design</p>
        <ul>
          <li>
            Adobe: Illustrator, Photoshop, InDesign, Lightroom, Premiere,
            AfterEffects
          </li>
          <li>Blender</li>
          <li>Figma, Canva</li>
        </ul>
        <br />
        <p>Photography</p>
        <br />
        <p>User research and testing</p>
        <br />
        <p>Other random skills</p>
        <ul>
          <li>Photogrammetry, RealityScan</li>
          <li>Reaper</li>
        </ul>
      </div>
      <HorSpacer tw="w-[50%] h-25" />
      <div className="text-left flex flex-col gap-y-3">
        <h2>Contact</h2>
        <CopyText text="ondrej.chudicek@seznam.cz" />
        <CopyText text="+420605541942" />
      </div>
    </div>
  );
}
