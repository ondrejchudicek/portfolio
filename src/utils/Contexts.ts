import {
  createContext,
  useContext,
  type Dispatch,
  type SetStateAction,
} from 'react';
import { type Navigation } from './Types.ts';

export const NavigationContext = createContext<Navigation | null>(null);

export function useNavigationContext() {
  const context = useContext(NavigationContext);

  if (context === null) {
    throw new Error(
      'useNavigationContext must be used inside NavigationContext.Provider',
    );
  }

  return context;
}
