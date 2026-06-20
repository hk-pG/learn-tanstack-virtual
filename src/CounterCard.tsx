import { useEffect, useRef } from "react";
import { useCounterStore } from "./CounterStore";
import useSWR from "swr";

async function fetchData(index: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Data for index ${index}`);
    }, 500);
  });
}

export function CounterCard({ index }: { index: number }) {
  const increment = useCounterStore((s) => s.increment);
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
