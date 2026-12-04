import { useState } from 'react';
import Title from './Title';
import { useNavigationContext } from '../utils/Contexts';
import { ProjectsType, type Project } from '../utils/Types';
import GoUp from './GoUp';

function Card({
  image,
  onClick,
  title,
  desc,
}: {
  image: string;
  onClick: () => void;
  title: string;
  desc: string;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative w-full aspect-square flex flex-col p-10 gap-y-5`}
    >
      <div
        className={`absolute inset-0 bg-cover bg-center ${isHovered ? 'brightness-20' : 'brightness-50'}`}
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="relative z-10 text-2xl text-left">{title}</div>
      <div className="relative z-10 text-left">{isHovered && desc}</div>
    </div>
  );
}

function Grid({ projects, type }: { projects: Project[]; type: string }) {
  const navigation = useNavigationContext();

  return (
    <div className="w-full grid grid-cols-2 gap-20">
      {projects.map(
        (project) =>
          ((typeof project.type === 'string' && project.type === type) ||
            project.type.includes(type)) && (
            <Card
              image={project.images[0]}
              onClick={() => navigation.project(project.id)}
              title={project.title}
              desc={project.shortDescription}
              key={project.id}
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
  const title = () => {
    switch (type) {
      case ProjectsType.web:
        return 'Web projects';
      case ProjectsType.gd:
        return 'Graphic design';
      case ProjectsType.photo:
        return 'Photography';
    }
  };
  return (
    <div className="w-full max-w-200 h-fit flex flex-col gap-y-1 p-(--padding)">
      <Title>{title()}</Title>
      <Grid projects={projects} type={type} />
      <GoUp />
    </div>
  );
}
