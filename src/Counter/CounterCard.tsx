import { useEffect, useRef } from "react";
import useSWR from "swr";
import { useStore } from "zustand";
import type { CounterStoreType } from "./CounterStore";

async function fetchData(index: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Data for index ${index}`);
    }, 0);
  });
}

type Props = {
  index: number;
  store: CounterStoreType;
};

export function CounterCard({ index, store }: Props) {
  // const increment = useCounterStore((s) => s.increment);
  const increment = useStore(store, (s) => s.increment);
  const initialized = useRef(false);

  const { data } = useSWR(`counter-data-${index}`, () => fetchData(index), {
    suspense: true,
  });

  useEffect(() => {
    if (!initialized.current) {
      increment();
      initialized.current = true;
    }
  }, [increment]);

  return (
    <div
      style={{
        borderBottom: "1px solid #393cc2",
        margin: "5px",
      }}
    >
      {data}
    </div>
  );
}
