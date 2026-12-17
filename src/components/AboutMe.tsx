import Title from './Title';
import { useLocaleTextsContext, useNavigationContext } from '../utils/Contexts';
import CopyText from './CopyText';
import HorSpacer from './HorSpacer';

export default function AboutMe() {
  const navigation = useNavigationContext();
  const localeTexts = useLocaleTextsContext();

  return (
    <div className="w-full max-w-200 h-fit flex flex-col p-(--padding) pb-20">
      <Title hasBack={true}>Mgr. Ondřej Chudíček</Title>
      <div className="text-left flex flex-col gap-y-3">
        <h2 className="pb-5">{localeTexts[8]}</h2>
        <p>{localeTexts[9]}</p>
        <p>{localeTexts[10]}</p>
        <div className="flex w-full h-fit pt-5 justify-end gap-x-5">
          <button
            onClick={() => navigation.project(0)}
            className="cursor-pointer"
          >
            | {localeTexts[11]} |
          </button>
          <a href="https://is.muni.cz/th/vh8i9/">| {localeTexts[12]} |</a>
        </div>
      </div>
      <HorSpacer tw="w-[50%] h-25" />
      <div className="text-left flex flex-col gap-y-5">
        <h2 className="pb-5">{localeTexts[13]}</h2>
        <h3>{localeTexts[14]}</h3>
        <ul>
          <li>{localeTexts[15]}</li>
          <li>{localeTexts[16]}</li>
          <li>{localeTexts[17]}</li>
        </ul>
        <br />
        <h3>{localeTexts[18]}</h3>
        <ul>
          <li>{localeTexts[19]}</li>
          <li>{localeTexts[20]}</li>
          <li>{localeTexts[21]}</li>
        </ul>
        <br />
        <h3>{localeTexts[22]}</h3>
        <br />
        <h3>{localeTexts[23]}</h3>
        <br />
        <h3>{localeTexts[24]}</h3>
        <ul>
          <li>{localeTexts[25]}</li>
          <li>{localeTexts[26]}</li>
        </ul>
      </div>
      <HorSpacer tw="w-[50%] h-25" />
      <div className="text-left flex flex-col gap-y-3">
        <h2 className="pb-5">{localeTexts[27]}</h2>
        <CopyText text="ondrej.chudicek@seznam.cz" />
        <CopyText text="+420605541942" />
      </div>
    </div>
  );
}
