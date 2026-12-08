import ImageWithText from './ImageWithText';
import Title from './Title';
import { useIsMobileContext, useNavigationContext } from '../utils/Contexts';
import { ProjectsType } from '../utils/Types';
import PrintText from './PrintText';

const BASE = import.meta.env.BASE_URL;

export default function MainMenu() {
  const toPrint =
    'I am a graphic designer, photographer and programmer and I combine my experience to build websites. I mainly focus on the complete front-end process – design, implementation, graphical and photography content and user testing. Im happy to show some of my projects.';
  const navigation = useNavigationContext();
  const isMobile = useIsMobileContext();

  // TODO add terminal like loading to images
  return (
    <div className="w-full max-w-200 h-fit flex flex-col p-(--padding)">
      <Title hasBack={false}>Ondřej Chudíček Portfolio</Title>
      <div
        className={
          isMobile ? 'flex flex-col items-center gap-y-10' : 'grid grid-cols-2'
        }
      >
        <div className={`text-left border-b-2 ${isMobile ? 'min-h-60' : ''}`}>
          <PrintText text={toPrint} />
        </div>
        <ImageWithText
          src={`${BASE}images/knezdubjan.jpg`}
          title="| About Me |"
          onClick={() => navigation.aboutMe()}
          tw="w-70 h-70 justify-self-end"
        />
      </div>
      <div
        className={
          isMobile
            ? 'flex flex-col gap-y-10 items-center pt-10'
            : 'flex justify-between pt-15'
        }
      >
        <ImageWithText
          src={`${import.meta.env.BASE_URL}images/programming.jpg`}
          title="| Programming |"
          onClick={() => navigation.projectList(ProjectsType.prog)}
          tw={isMobile ? 'w-70 h-70' : 'w-50 h-50'}
        />
        <ImageWithText
          src={`${import.meta.env.BASE_URL}images/gd.jpg`}
          title="| Ghraphic Design |"
          onClick={() => navigation.projectList(ProjectsType.gd)}
          tw={isMobile ? 'w-70 h-70' : 'w-50 h-50'}
        />
        <ImageWithText
          src={`${import.meta.env.BASE_URL}images/photo.jpg`}
          title="| Photography |"
          onClick={() => navigation.projectList(ProjectsType.photo)}
          tw={isMobile ? 'w-70 h-70' : 'w-50 h-50'}
        />
      </div>
    </div>
  );
}
