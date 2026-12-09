import { useLocaleTextsContext, useNavigationContext } from '../utils/Contexts';

export default function GoUp() {
  const localeTexts = useLocaleTextsContext();
  return (
    <button
      className="h-fit w-fit cursor-pointer overflow-visible"
      onClick={useNavigationContext().up}
    >
      |&nbsp;{localeTexts[0]}&nbsp;|
    </button>
  );
}
