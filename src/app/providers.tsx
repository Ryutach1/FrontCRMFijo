import { createContext, useContext, useEffect, useMemo, useState, type PropsWithChildren } from 'react';
import { createDarkTheme, createLightTheme, FluentProvider, type BrandVariants } from '@fluentui/react-components';

type ThemeMode = 'light' | 'dark' | 'system';
interface ThemeContextValue {
  mode: ThemeMode;
  dark: boolean;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);
const brandRamp: BrandVariants = {
  10: '#1A1112', 20: '#38191B', 30: '#551F22', 40: '#741F24', 50: '#941A1F',
  60: '#B21D24', 70: '#C61F27', 80: '#D9232D', 90: '#E8323B', 100: '#F04B52',
  110: '#F5686E', 120: '#F9878C', 130: '#FAA8AB', 140: '#FCC7C9', 150: '#FDE1E2',
  160: '#FEF0F0',
};
const lightTheme = { ...createLightTheme(brandRamp), fontFamilyBase: '"Inter", "Segoe UI", system-ui, sans-serif' };
const darkTheme = { ...createDarkTheme(brandRamp), fontFamilyBase: '"Inter", "Segoe UI", system-ui, sans-serif' };

function prefersDark(): boolean {
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function ThemeProvider({ children }: PropsWithChildren) {
  const [mode, setMode] = useState<ThemeMode>(() => {
    const saved = window.localStorage.getItem('app-theme');
    return saved === 'light' || saved === 'dark' || saved === 'system' ? saved : 'system';
  });
  const [systemDark, setSystemDark] = useState(prefersDark);
  const dark = mode === 'dark' || (mode === 'system' && systemDark);

  useEffect(() => {
    const listener = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  const value = useMemo<ThemeContextValue>(() => ({
    mode,
    dark,
    toggle: () => {
      const next = dark ? 'light' : 'dark';
      window.localStorage.setItem('app-theme', next);
      setMode(next);
    },
  }), [mode, dark]);

  return (
    <ThemeContext.Provider value={value}>
      <FluentProvider theme={dark ? darkTheme : lightTheme} className={dark ? 'app-theme theme-dark' : 'app-theme theme-light'}>
        {children}
      </FluentProvider>
    </ThemeContext.Provider>
  );
}

export function useAppTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useAppTheme requiere ThemeProvider');
  return context;
}

interface SessionContextValue {
  signedIn: boolean;
  signIn: () => void;
  signOut: () => void;
}
const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: PropsWithChildren) {
  const [signedIn, setSignedIn] = useState(false);
  const value = useMemo(() => ({
    signedIn,
    signIn: () => setSignedIn(true),
    signOut: () => setSignedIn(false),
  }), [signedIn]);
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionContextValue {
  const context = useContext(SessionContext);
  if (!context) throw new Error('useSession requiere SessionProvider');
  return context;
}
