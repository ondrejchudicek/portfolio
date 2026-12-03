import { useEffect, useState } from 'react';
import ImageWithText from './ImageWithText';
import Title from './Title';
import { useNavigationContext } from '../utils/Contexts';
import { Content, ProjectsType } from '../utils/Types';

export default function MainMenu() {
  const toPrint =
    'I am a graphic designer, photographer and programmer and I combine my experience to build websites. I mainly focus on the complete front-end process – design, implementation, graphical and photography content and user testing. Im happy to show some of my projects.';
  const [count, setCount] = useState(0);
  const [isCursorDisplayed, setIsCursorDisplayed] = useState(false);
  const navigation = useNavigationContext();

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= toPrint.length) {
          clearInterval(interval);
          return toPrint.length;
        }

        return prev + 3;
      });
    }, 20);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsCursorDisplayed((prev) => !prev);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  // TODO add terminal like loading to images
  return (
    <div className="w-full max-w-200 h-fit flex flex-col gap-y-1 p-(--padding)">
      <Title>Ondřej Chudíček Portfolio</Title>
      <div className="grid grid-cols-2">
        <div className="text-left border-b-2">{`${toPrint.slice(0, count)}${isCursorDisplayed ? '█' : ''}`}</div>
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
