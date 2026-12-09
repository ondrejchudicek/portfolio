import type { ReactNode } from 'react';
import GoUp from './GoUp';
import { useLocaleContext } from '../utils/Contexts';
import { Locales } from '../utils/Types';

export default function Title({
  children,
  hasBack,
}: {
  children: ReactNode;
  hasBack: boolean;
}) {
  const locale = useLocaleContext();

  return (
    <div className="pt-5 pb-15 h-fit w-full grid grid-cols-[5fr_3fr] gap-x-4 items-start">
      <div className="text-4xl text-left h-fit">{children}</div>
      <div className="flex justify-end w-full gap-x-5 gap-y-7 flex-wrap pt-2">
        <div
          onClick={locale.toggleLocale}
          className="h-fit w-fit cursor-pointer"
        >
          {locale.locale === Locales.cs ? '| CZ |' : '| EN |'}
        </div>
        {hasBack ? <GoUp /> : null}
      </div>
    </div>
  );
}
