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

interface LocaleContextType {
  locale: string;
  toggleLocale: () => void;
}

export const LocaleContext = createContext<LocaleContextType | null>(null);

export function useLocaleContext() {
  const context = useContext(LocaleContext);

  if (context === null) {
    throw new Error(
      'useLocaleContext must be used in useLocaleContext.Provider',
    );
  }

  return context;
}

export const LocaleTextsContext = createContext<string[] | null>(null);

export function useLocaleTextsContext() {
  const context = useContext(LocaleTextsContext);

  if (context === null) {
    throw new Error(
      'useLocaleTextsContext must be used in useLocaleTextsContext.Provider',
    );
  }

  return context;
}
