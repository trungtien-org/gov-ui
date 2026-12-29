import * as React from "react";
import { cn } from "../lib/cn";
import type { GovMode, GovScale, GovTarget, GovTheme } from "../lib/types";

export interface GovContextValue {
  theme: GovTheme;
  setTheme: (theme: GovTheme) => void;
  mode: GovMode;
  setMode: (mode: GovMode) => void;
  toggleMode: () => void;
  scale: GovScale;
  setScale: (scale: GovScale) => void;
  highContrast: boolean;
  setHighContrast: (enabled: boolean) => void;
  toggleHighContrast: () => void;
  reducedMotion: boolean;
  setReducedMotion: (reduced: boolean) => void;
}

const GovContext = React.createContext<GovContextValue | null>(null);

export interface GovProviderProps {
  children: React.ReactNode;
  defaultTheme?: GovTheme;
  theme?: GovTheme;
  onThemeChange?: (theme: GovTheme) => void;
  defaultMode?: GovMode;
  mode?: GovMode;
  onModeChange?: (mode: GovMode) => void;
  defaultScale?: GovScale;
  scale?: GovScale;
  onScaleChange?: (scale: GovScale) => void;
  defaultHighContrast?: boolean;
  highContrast?: boolean;
  onHighContrastChange?: (enabled: boolean) => void;
  defaultReducedMotion?: boolean;
  reducedMotion?: boolean;
  target?: GovTarget;
  className?: string;
}

export function GovProvider({
  children,
  defaultTheme = "gov-portal",
  theme: controlledTheme,
  onThemeChange,
  defaultMode = "light",
  mode: controlledMode,
  onModeChange,
  defaultScale = "md",
  scale: controlledScale,
  onScaleChange,
  defaultHighContrast = false,
  highContrast: controlledHighContrast,
  onHighContrastChange,
  defaultReducedMotion = false,
  reducedMotion: controlledReducedMotion,
  target = "root",
  className,
}: GovProviderProps) {
  const [uncontrolledTheme, setUncontrolledTheme] =
    React.useState<GovTheme>(defaultTheme);
  const [uncontrolledMode, setUncontrolledMode] =
    React.useState<GovMode>(defaultMode);
  const [uncontrolledScale, setUncontrolledScale] =
    React.useState<GovScale>(defaultScale);
  const [uncontrolledHighContrast, setUncontrolledHighContrast] =
    React.useState<boolean>(defaultHighContrast);
  const [uncontrolledReducedMotion, setUncontrolledReducedMotion] =
    React.useState<boolean>(defaultReducedMotion);

  const theme = controlledTheme ?? uncontrolledTheme;
  const mode = controlledMode ?? uncontrolledMode;
  const scale = controlledScale ?? uncontrolledScale;
  const highContrast = controlledHighContrast ?? uncontrolledHighContrast;
  const reducedMotion = controlledReducedMotion ?? uncontrolledReducedMotion;

  const setTheme = React.useCallback(
    (next: GovTheme) => {
      if (controlledTheme === undefined) setUncontrolledTheme(next);
      onThemeChange?.(next);
    },
    [controlledTheme, onThemeChange],
  );

  const setMode = React.useCallback(
    (next: GovMode) => {
      if (controlledMode === undefined) setUncontrolledMode(next);
      onModeChange?.(next);
    },
    [controlledMode, onModeChange],
  );

  const toggleMode = React.useCallback(() => {
    setMode(mode === "light" ? "dark" : "light");
  }, [mode, setMode]);

  const setScale = React.useCallback(
    (next: GovScale) => {
      if (controlledScale === undefined) setUncontrolledScale(next);
      onScaleChange?.(next);
    },
    [controlledScale, onScaleChange],
  );

  const setHighContrast = React.useCallback(
    (next: boolean) => {
      if (controlledHighContrast === undefined) {
        setUncontrolledHighContrast(next);
      }
      onHighContrastChange?.(next);
    },
    [controlledHighContrast, onHighContrastChange],
  );

  const toggleHighContrast = React.useCallback(() => {
    setHighContrast(!highContrast);
  }, [highContrast, setHighContrast]);

  const isFirstMount = React.useRef(true);

  React.useEffect(() => {
    if (target !== "root" || typeof document === "undefined") return;
    const root = document.documentElement;
    if (!isFirstMount.current) {
      root.setAttribute("data-theme-switching", "");
    }
    root.setAttribute("data-gov-theme", theme);
    root.setAttribute("data-gov-mode", mode);
    root.setAttribute("data-gov-scale", scale);
    root.setAttribute("data-gov-contrast", highContrast ? "high" : "normal");
    root.setAttribute("data-gov-reduced-motion", String(reducedMotion));
    root.classList.toggle("dark", mode === "dark");
    root.style.colorScheme = mode;

    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    const raf = window.requestAnimationFrame(() => {
      root.removeAttribute("data-theme-switching");
    });
    return () => window.cancelAnimationFrame(raf);
  }, [target, theme, mode, scale, highContrast, reducedMotion]);

  const value = React.useMemo<GovContextValue>(
    () => ({
      theme,
      setTheme,
      mode,
      setMode,
      toggleMode,
      scale,
      setScale,
      highContrast,
      setHighContrast,
      toggleHighContrast,
      reducedMotion,
      setReducedMotion: setUncontrolledReducedMotion,
    }),
    [
      theme,
      setTheme,
      mode,
      setMode,
      toggleMode,
      scale,
      setScale,
      highContrast,
      setHighContrast,
      toggleHighContrast,
      reducedMotion,
    ],
  );

  if (target === "self") {
    return (
      <GovContext.Provider value={value}>
        <div
          data-gov-theme={theme}
          data-gov-mode={mode}
          data-gov-scale={scale}
          data-gov-contrast={highContrast ? "high" : "normal"}
          data-gov-reduced-motion={String(reducedMotion)}
          className={cn("gov-scoped-stage", mode === "dark" && "dark", className)}
        >
          {children}
        </div>
      </GovContext.Provider>
    );
  }

  return <GovContext.Provider value={value}>{children}</GovContext.Provider>;
}

const FALLBACK_CONTEXT: GovContextValue = {
  theme: "gov-portal",
  setTheme: () => {},
  mode: "light",
  setMode: () => {},
  toggleMode: () => {},
  scale: "md",
  setScale: () => {},
  highContrast: false,
  setHighContrast: () => {},
  toggleHighContrast: () => {},
  reducedMotion: false,
  setReducedMotion: () => {},
};

export function useGov(): GovContextValue {
  const ctx = React.useContext(GovContext);
  return ctx ?? FALLBACK_CONTEXT;
}
