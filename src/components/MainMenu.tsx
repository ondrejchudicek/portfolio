import ImageWithText from './ImageWithText';
import Title from './Title';
import {
  useIsMobileContext,
  useLocaleTextsContext,
  useNavigationContext,
} from '../utils/Contexts';
import { ProjectsType } from '../utils/Types';
import PrintText from './PrintText';

const BASE = import.meta.env.BASE_URL;

export default function MainMenu() {
  const localeTexts = useLocaleTextsContext();
  const toPrint = localeTexts[3];
  const navigation = useNavigationContext();
  const isMobile = useIsMobileContext();

  // TODO add terminal like loading to images
  return (
    <div className="w-full max-w-200 h-fit flex flex-col p-(--padding)">
      <Title hasBack={false}>Ondřej Chudíček</Title>
      <div
        className={
          isMobile ? 'flex flex-col items-center gap-y-10' : 'grid grid-cols-2'
        }
      >
        <div
          className={`text-left border-b-2 w-fit ${isMobile ? 'min-h-40' : ''}`}
        >
          <PrintText text={toPrint} />
        </div>
        <ImageWithText
          src={`${BASE}images/knezdubjan.jpg`}
          title={`| ${localeTexts[4]} |`}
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
          title={`| ${localeTexts[5]} |`}
          onClick={() => navigation.projectList(ProjectsType.prog)}
          tw={isMobile ? 'w-70 h-70' : 'w-50 h-50'}
        />
        <ImageWithText
          src={`${import.meta.env.BASE_URL}images/gd.jpg`}
          title={`| ${localeTexts[6]} |`}
          onClick={() => navigation.projectList(ProjectsType.gd)}
          tw={isMobile ? 'w-70 h-70' : 'w-50 h-50'}
        />
        <ImageWithText
          src={`${import.meta.env.BASE_URL}images/photo.jpg`}
          title={`| ${localeTexts[7]} |`}
          onClick={() => navigation.projectList(ProjectsType.photo)}
          tw={isMobile ? 'w-70 h-70' : 'w-50 h-50'}
        />
      </div>
    </div>
  );
}
