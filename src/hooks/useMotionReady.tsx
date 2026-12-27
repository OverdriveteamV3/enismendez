"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

const MotionReadyContext = createContext(false);

export function MotionReadyProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <MotionReadyContext.Provider value={ready}>{children}</MotionReadyContext.Provider>
  );
}

export function useMotionReady() {
  return useContext(MotionReadyContext);
}

/** Avoid Framer `initial` styles during hydration (SSR vs client). */
export function whenMotionReady<T>(ready: boolean, initial: T): T | false {
  return ready ? initial : false;
}