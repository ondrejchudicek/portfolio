import type { ReactNode } from 'react';
import GoUp from './GoUp';

export default function Title({
  children,
  hasBack,
}: {
  children: ReactNode;
  hasBack: boolean;
}) {
  return (
    <div className="pt-5 pb-15 h-fit w-full flex items-center">
      <div className="text-4xl text-left h-fit w-[80%]">{children}</div>
      {hasBack ? <GoUp /> : null}
    </div>
  );
}
