import { createContext, useContext } from 'react';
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

export const IsMobileContext = createContext<boolean | null>(null);

export function useIsMobileContext() {
  const context = useContext(IsMobileContext);

  if (context === null) {
    throw new Error(
      'useIsMobileContext must be used in useIsMobileContext.Provider',
    );
  }

  return context;
}
