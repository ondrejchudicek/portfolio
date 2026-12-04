import type { ReactNode } from 'react';

export default function Title({ children }: { children: ReactNode }) {
  return <div className="text-4xl pt-15 pb-25 text-left">{children}</div>;
}
