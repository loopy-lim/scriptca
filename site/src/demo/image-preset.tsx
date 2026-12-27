import { createContext, useContext, useState, type ReactNode } from 'react';
import spec from './image-presets.json';

const PresetContext = createContext<{
  index: number;
  setIndex: (next: number) => void;
} | null>(null);

export function ImagePresetProvider({ children }: { children: ReactNode }) {
  const [index, setIndex] = useState(0);
  return <PresetContext.Provider value={{ index, setIndex }}>{children}</PresetContext.Provider>;
}

export function useImagePreset() {
  const value = useContext(PresetContext);
  if (!value) throw new Error('ImagePresetProvider is missing');
  return { ...value, preset: spec.presets[value.index] };
}
