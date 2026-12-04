import { useNavigationContext } from '../utils/Contexts';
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
//TODO add prev next
export default function ProjectDetails({ project }: { project: Project }) {
  const navigation = useNavigationContext();

  return (
    <div className="w-full max-w-200 h-fit flex flex-col gap-y-1 p-(--padding)">
      <Title>{project.title}</Title>
      <div className="w-full h-100 overflow-hidden flex justify-center">
        <img
          src={project.images[0]}
          alt=""
          className="h-full w-auto object-cover"
        />
      </div>
      <Card image={project.images[0]} desc={project.descriptions[0]} />
      <div className="flex justify-between w-full h-fit">
        <button onClick={navigation.prev}>Previous</button>
        <button onClick={navigation.next}>Next</button>
      </div>
      <GoUp />
    </div>
  );
}
