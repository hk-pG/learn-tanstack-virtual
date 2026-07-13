import { useState } from "react";
import { createCounterStore } from "../Counter/CounterStore";
import { CountView } from "../CounterView/CountView";
import { VirtualScroll } from "./VirtualScroll";

export function SimpleUsage() {
  const [store] = useState(() => createCounterStore());

  return (
    <>
      <CountView store={store} />
      <VirtualScroll store={store} />
    </>
  );
}
