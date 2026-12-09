import { useState } from 'react';
import { useLocaleContext } from '../utils/Contexts';
import { Locales } from '../utils/Types';

export default function CopyText({ text }: { text: string }) {
  const [currentText, setCurrentText] = useState(text);
  const locale = useLocaleContext().locale;

  return (
    <p
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCurrentText(locale === Locales.en ? 'Copied' : 'Zkopírováno');
        setTimeout(() => setCurrentText(text), 2000);
      }}
      className="cursor-pointer"
    >
      {currentText}
    </p>
  );
}
