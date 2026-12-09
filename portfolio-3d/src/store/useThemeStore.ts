import { create } from "zustand";

export type SuitId = "classic" | "miles" | "venom" | "iron";

export interface SuitTheme {
  id: SuitId;
  keyNum: string;
  name: string;
  label: string;
  bg: string;
  primary: string;
  accent: string;
  glow: string;
  dotColor: string;
}

export const SUITS: Record<SuitId, SuitTheme> = {
  classic: {
    id: "classic",
    keyNum: "1",
    name: "Classic",
    label: "Classic [1]",
    bg: "#080810",
    primary: "#CC0000",
    accent: "#0047FF",
    glow: "#CC0000",
    dotColor: "#CC0000",
  },
  miles: {
    id: "miles",
    keyNum: "2",
    name: "Miles",
    label: "Miles [2]",
    bg: "#080810",
    primary: "#9900FF",
    accent: "#CC0000",
    glow: "#6600FF",
    dotColor: "#9900FF",
  },
  venom: {
    id: "venom",
    keyNum: "3",
    name: "Venom",
    label: "Venom [3]",
    bg: "#080810",
    primary: "#F8FAFC",
    accent: "#A855F7",
    glow: "#C084FC",
    dotColor: "#F8FAFC",
  },
  iron: {
    id: "iron",
    keyNum: "4",
    name: "Iron",
    label: "Iron [4]",
    bg: "#080810",
    primary: "#CC0000",
    accent: "#EAB308",
    glow: "#FF8800",
    dotColor: "#EAB308",
  },
};

export const SUIT_ORDER: SuitId[] = ["classic", "miles", "venom", "iron"];

interface SuitStore {
  suitId: SuitId;
  sfxEnabled: boolean;
  hotkeysOpen: boolean;
  setSuit: (id: SuitId) => void;
  toggleSfx: () => void;
  setHotkeysOpen: (open: boolean) => void;
}

export const useThemeStore = create<SuitStore>((set) => ({
  suitId: "classic",
  sfxEnabled: false,
  hotkeysOpen: false,
  setSuit: (id) => set({ suitId: id }),
  toggleSfx: () => set((s) => ({ sfxEnabled: !s.sfxEnabled })),
  setHotkeysOpen: (open) => set({ hotkeysOpen: open }),
}));
