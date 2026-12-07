import { useNavigationContext } from '../utils/Contexts';
import type { Project, Image, Link } from '../utils/Types';
import GoUp from './GoUp';
import Title from './Title';

const BASE = import.meta.env.BASE_URL;

//TODO render other images + decriptions
//TODO add prev next
export default function ProjectDetails({ project }: { project: Project }) {
  const navigation = useNavigationContext();

  function renderDescription(description: string) {
    return (
      <div className="w-full h-fit pb-5 text-left" key={description}>
        {description}
      </div>
    );
  }

  function renderLinks(links: Link[]) {
    return (
      <div className="w-full h-fit flex flex-row flex-wrap justify-center gap-x-10 pb-5">
        {links.map((link) => (
          <div className="h-fit w-fit" key={link.title}>
            <a href={link.url}>| {link.title} |</a>
          </div>
        ))}
      </div>
    );
  }

  function renderImage(image: Image) {
    return (
      <div className="w-full h-fit flex flex-col items-center">
        <div
          className="relative w-full h-fit max-h-[90dvh] pt-5 overflow-hidden flex"
          key={image.src}
        >
          <img
            className="h-auto w-full object-contain block"
            src={`${BASE}${image.src}`}
            alt=""
            loading="lazy"
          />
        </div>
        {image.title.length > 0 ? (
          <div className="w-fit h-fit p-2">{image.title}</div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="w-full max-w-200 h-fit flex flex-col p-(--padding)">
      <Title>{project.title}</Title>
      <div className="w-full h-fit pb-15 overflow-hidden flex justify-center">
        <img
          src={`${BASE}${project.images[0].src}`}
          alt=""
          className="w-full h-auto object-cover"
          loading="lazy"
        />
      </div>
      {project.descriptions.map((description) =>
        renderDescription(description),
      )}
      <div className="h-5"></div>
      {project.links.length > 0 ? renderLinks(project.links) : null}
      {project.images
        .slice(1, project.images.length)
        .map((image) => renderImage(image))}
      <div className="flex justify-between w-full h-fit pt-15">
        <button onClick={navigation.prev} className="cursor-pointer">
          | Previous |
        </button>
        <button onClick={navigation.next} className="cursor-pointer">
          | Next |
        </button>
      </div>
      <GoUp />
    </div>
  );
}
