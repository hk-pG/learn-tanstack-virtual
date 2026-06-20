import { useVirtualizer } from "@tanstack/react-virtual";
import { Suspense, useRef } from "react";
import { CounterCard } from "./CounterCard";

export function VirtualScroll() {
  const parentRef = useRef<HTMLDivElement>(null);

  // eslint-disable-next-line react-hooks/incompatible-library
  const virtualizer = useVirtualizer({
    count: 1000,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 50,
    directDomUpdates: true,
  });

  return (
    <div
      ref={parentRef}
      style={{
        height: 300,
        resize: "both",
        overflow: "auto",
        border: "1px solid #393cc2",
        margin: "10px",
      }}
    >
      <div ref={virtualizer.containerRef} style={{ position: "relative" }}>
        {virtualizer.getVirtualItems().map((item) => (
          <Suspense fallback={<div>Loading...</div>} key={item.key}>
            <div
              ref={virtualizer.measureElement}
              data-index={item.index}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
              }}
            >
              <CounterCard index={item.index} />
            </div>
          </Suspense>
        ))}
      </div>
    </div>
  );
}
