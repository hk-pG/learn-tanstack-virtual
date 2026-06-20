import { useCounterStore } from "./CounterStore";

export function CountView() {
  const { count } = useCounterStore();

  return (
    <div
      style={{
        border: "1px solid #393cc2",
        margin: "10px",
        padding: "10px",
      }}
    >
      <h2>Count: {count}</h2>
    </div>
  );
}
