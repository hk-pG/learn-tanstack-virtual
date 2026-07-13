import { createStore } from "zustand";

export type CounterStore = {
  count: number;
  increment: () => void;
};

export const createCounterStore = () => {
  return createStore<CounterStore>((set) => (
    {
      count: 0,
      increment: () => set((state) => ({ count: state.count + 1 })),
    }
  ))
}

export type CounterStoreType = ReturnType<typeof createCounterStore>;