import type { Project } from '../utils/Types';
import GoUp from './GoUp';
import Title from './Title';

function Card({ image, desc }: { image: string; desc: string }) {
  return (
    <div className="w-full grid grid-cols-2 gap-x-5">
      <img src={image} alt="" className="w-full h-full object-cover" />
      <div className="w-full h-fit text-left">{desc}</div>
    </div>
  );
}
//TODO render other images + decriptions
export default function ProjectDetails({ project }: { project: Project }) {
  return (
    <div className="w-full max-w-200 h-fit flex flex-col gap-y-1 p-(--padding)">
      <Title>{project.title}</Title>
      <Card image={project.images[0]} desc={project.descriptions[0]} />
      <GoUp />
    </div>
  );
}
