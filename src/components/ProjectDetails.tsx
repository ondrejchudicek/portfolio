import { useNavigationContext } from '../utils/Contexts';
import type { Project } from '../utils/Types';
import GoUp from './GoUp';
import Title from './Title';

//TODO render other images + decriptions
//TODO add prev next
export default function ProjectDetails({ project }: { project: Project }) {
  const navigation = useNavigationContext();

  return (
    <div className="w-full max-w-200 h-fit flex flex-col p-(--padding)">
      <Title>{project.title}</Title>
      <div className="w-full h-fit pb-15 overflow-hidden flex justify-center">
        <img
          src={project.images[0].src}
          alt=""
          className="w-full h-auto object-cover"
          loading="lazy"
        />
      </div>
      {project.descriptions.map((description) => {
        return (
          <div className="w-full h-fit pb-5 text-left" key={description}>
            {description}
          </div>
        );
      })}
      <div className="h-5"></div>
      {project.links.length > 0 ? (
        <div className="w-full h-fit flex flex-row flex-wrap justify-center gap-x-10 pb-5">
          {project.links.map((link) => {
            return (
              <div className="h-fit w-fit" key={link.title}>
                <a href={link.url}>| {link.title} |</a>
              </div>
            );
          })}
        </div>
      ) : null}
      {project.images.slice(1, project.images.length).map((image) => {
        return (
          <div
            className="relative w-full h-fit max-h-[90dvh] pt-5 overflow-hidden flex justify-center"
            key={image.src}
          >
            <img
              className="h-auto w-full object-contain block"
              src={image.src}
              alt=""
              loading="lazy"
            />
            {image.title.length > 0 ? (
              <div className="absolute w-fit h-fit p-2 bottom-0 bg-black/70">
                {image.title}
              </div>
            ) : null}
          </div>
        );
      })}
      <div className="flex justify-between w-full h-fit pt-15">
        <button onClick={navigation.prev}>| Previous |</button>
        <button onClick={navigation.next}>| Next |</button>
      </div>
      <GoUp />
    </div>
  );
}
