import { useEffect, useState } from 'react';

export default function PrintText({ text, tw }: { text: string; tw?: string }) {
  const [count, setCount] = useState(0);
  const [isCursorDisplayed, setIsCursorDisplayed] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= text.length) {
          clearInterval(interval);
          return text.length;
        }

        return prev + 3;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [text]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsCursorDisplayed((prev) => !prev);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`${tw}`}
      style={{ whiteSpace: 'pre-line' }}
    >{`${text.slice(0, count)}${isCursorDisplayed ? '\u200B█' : ''}`}</div>
  );
}
