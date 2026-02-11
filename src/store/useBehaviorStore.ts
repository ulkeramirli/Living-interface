import { create } from "zustand";

export type BehaviorState = {
  mouseMoves: number;
  lastMoveTime: number;
  scrollSpeed: number;
  isIdle: boolean;

  trackMouseMove: () => void;
  trackScroll: (speed: number) => void;
  setIdle: (idle: boolean) => void;
};

export const useBehaviorStore = create<BehaviorState>()((set, get) => ({
  mouseMoves: 0,
  lastMoveTime: Date.now(),
  scrollSpeed: 0,
  isIdle: false,

  trackMouseMove: () =>
    set({
      mouseMoves: get().mouseMoves + 1,
      lastMoveTime: Date.now(),
      isIdle: false,
    }),

  trackScroll: (speed: number) =>
    set({
      scrollSpeed: speed,
    }),

  setIdle: (idle: boolean) =>
    set({
      isIdle: idle,
    }),
}));
