import { useRef } from "react";
export function useMagnetic<T extends HTMLElement>() {
  return useRef<T>(null);
}