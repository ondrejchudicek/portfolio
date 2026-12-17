import { useState } from 'react';
import Title from './Title';
import {
  useIsMobileContext,
  useLocaleTextsContext,
  useNavigationContext,
} from '../utils/Contexts';
import { ProjectsType, type Project } from '../utils/Types';

const BASE = import.meta.env.BASE_URL;

function Card({
  image,
  onClick,
  title,
  tw,
}: {
  image: string;
  onClick: () => void;
  title: string;
  tw?: string;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const isMobile = useIsMobileContext();

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative w-full aspect-square p-4 gap-y-5 cursor-pointer ${tw}`}
    >
      <div
        className={`absolute inset-0 bg-cover bg-center ${isHovered || isMobile ? 'brightness-30' : ''}`}
        style={{ backgroundImage: `url(${BASE}${image})` }}
      />{' '}
      <div className="relative w-full h-full z-10 flex flex-col justify-center text-2xl text-center overflow-hidden">
        {(isHovered || isMobile) && title}
      </div>
    </div>
  );
}

function Grid({ projects, type }: { projects: Project[]; type: string }) {
  const navigation = useNavigationContext();
  const isMobile = useIsMobileContext();

  return (
    <div
      className={`w-full ${isMobile ? 'flex flex-col gap-y-10 items-center' : 'grid grid-cols-2 gap-20'}`}
    >
      {projects.map(
        (project) =>
          ((typeof project.type === 'string' && project.type === type) ||
            project.type.includes(type)) && (
            <Card
              image={project.images[0].src}
              onClick={() => navigation.project(project.id)}
              title={project.title}
              key={project.id}
              tw={isMobile ? 'max-w-[50dvh]' : ''}
            />
          ),
      )}
    </div>
  );
}

export default function ProjectList({
  projects,
  type,
}: {
  projects: Project[];
  type: string;
}) {
  const localeTexts = useLocaleTextsContext();

  function title() {
    switch (type) {
      case ProjectsType.prog:
        return localeTexts[28];
      case ProjectsType.gd:
        return localeTexts[29];
      case ProjectsType.photo:
        return localeTexts[30];
      default:
        return '';
    }
  }
  return (
    <div className="w-full max-w-200 h-fit flex flex-col p-(--padding)">
      <div className="flex w-full">
        <Title hasBack={true}>{title()}</Title>
      </div>
      <Grid projects={projects} type={type} />
    </div>
  );
}
