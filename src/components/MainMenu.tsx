import ImageWithText from './ImageWithText';
import Title from './Title';
import { useNavigationContext } from '../utils/Contexts';
import { ProjectsType } from '../utils/Types';
import PrintText from './PrintText';

export default function MainMenu() {
  const toPrint =
    'I am a graphic designer, photographer and programmer and I combine my experience to build websites. I mainly focus on the complete front-end process – design, implementation, graphical and photography content and user testing. Im happy to show some of my projects.';
  const navigation = useNavigationContext();

  // TODO add terminal like loading to images
  return (
    <div className="w-full max-w-200 h-fit flex flex-col gap-y-1 p-(--padding)">
      <Title>Ondřej Chudíček Portfolio</Title>
      <div className="grid grid-cols-2">
        <div className="text-left border-b-2">
          <PrintText text={toPrint} />
        </div>
        <ImageWithText
          src="/images/ph.jpg"
          title="| About Me |"
          onClick={() => {}}
          tw="w-70 h-70 justify-self-end"
        />
      </div>
      <div className="flex justify-between pt-20 pb-20 gap-x-2 gap-y-2">
        <ImageWithText
          src="/images/ph.jpg"
          title="| Webdev |"
          onClick={() => navigation.projectList(ProjectsType.web)}
          tw="w-50 h-50"
        />
        <ImageWithText
          src="/images/ph.jpg"
          title="| Ghraphic Design |"
          onClick={() => navigation.projectList(ProjectsType.gd)}
          tw="w-50 h-50"
        />
        <ImageWithText
          src="/images/ph.jpg"
          title="| Photography |"
          onClick={() => navigation.projectList(ProjectsType.photo)}
          tw="w-50 h-50"
        />
      </div>
      <div className="flex justify-evenly p-2 gap-x-2 gap-y-2"></div>
    </div>
  );
}
