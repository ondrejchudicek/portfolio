import {
  createContext,
  useContext,
  type Dispatch,
  type SetStateAction,
} from 'react';

export const SetContentContext = createContext<Dispatch<
  SetStateAction<string>
> | null>(null);

export function useSetContentContext() {
  const context = useContext(SetContentContext);

  if (context === null) {
    throw new Error(
      'useSetContentContext must be used inside SetContentContext.Provider',
    );
  }

  return context;
}
