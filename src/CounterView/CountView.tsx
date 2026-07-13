import { useStore } from "zustand";
import type { CounterStoreType } from "../Counter/CounterStore";

type Props = {
  store: CounterStoreType;
};

export function CountView(props: Props) {
  const { store } = props;
  const count = useStore(store, (state) => state.count);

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
