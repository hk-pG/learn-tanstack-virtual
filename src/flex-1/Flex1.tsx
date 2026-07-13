"use client";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useRef, useState } from "react";
import { CounterCard } from "../Counter/CounterCard";
import { createCounterStore } from "../Counter/CounterStore";
import { CountView } from "../Counter/CountView";
import { data } from "./data";

export function Flex1() {
  const parentRef = useRef(null);
  const rowVirtualizer = useVirtualizer({
    count: data.length,
    getScrollElement: () => parentRef.current,
    // 仮想スクロールさせる1要素の高さを推定する。
    estimateSize: () => 80,
    directDomUpdates: true,
  });

  const [store] = useState(() => createCounterStore());

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      <CountView store={store} />
      {/*
       仮想スクロールを適用する要素。
       この要素の高さが確定している必要がある。
       */}
      <div
        ref={parentRef}
        style={{
          flex: 1,
          overflow: "auto",
        }}
      >
        {/* 
        仮想スクロールさせるコンテンツ 
        内部の要素の絶対位置の基準となる。
        */}
        <div
          style={{
            height: `${rowVirtualizer.getTotalSize()}px`,
            width: "100%",
            position: "relative",
          }}
        >
          {rowVirtualizer.getVirtualItems().map((item) => (
            <div
              key={item.key}
              ref={rowVirtualizer.measureElement}
              data-index={item.index}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: `${item.size}px`,
                transform: `translateY(${item.start}px)`,
              }}
            >
              <CounterCard index={item.index} store={store} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
