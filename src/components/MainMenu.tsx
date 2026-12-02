import { useEffect, useState } from 'react';
import ImageWithText from './ImageWithText';

export default function MainMenu() {
  const toPrint =
    'Im am a graphic designer, photographer and programmer and I combine my experience in building websites. I mainly focus on the complete front-end process – design, implementation, graphical and photography content and user testing. Im happy to show some of my projects.';
  const [count, setCount] = useState(0);
  const [isCursorDisplayed, setIsCursorDisplayed] = useState(false);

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

  return (
    <div className="w-full max-w-200 h-fit flex flex-col gap-y-1 p-1">
      <div className="text-4xl pt-20 pb-10">Ondřej Chudíček Portfolio</div>
      <div className="grid grid-cols-2">
        <div className="text-left">{`${toPrint.slice(0, count)}${isCursorDisplayed ? '█' : ''}`}</div>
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
          onClick={() => {}}
          tw="w-50 h-50"
        />
        <ImageWithText
          src="/images/ph.jpg"
          title="| Ghraphic Design |"
          onClick={() => {}}
          tw="w-50 h-50"
        />
        <ImageWithText
          src="/images/ph.jpg"
          title="| Photography |"
          onClick={() => {}}
          tw="w-50 h-50"
        />
      </div>
      <div className="flex justify-evenly p-2 gap-x-2 gap-y-2"></div>
    </div>
  );
}
