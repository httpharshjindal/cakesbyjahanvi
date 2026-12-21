import { useEffect, useRef, useState } from "react";
import ChocolateSlot from "./ChocolateSlot";

const LAYOUT_BY_CAPACITY = {
  6: { cols: 3, rows: 2 },
  8: { cols: 4, rows: 2 },
  10: { cols: 5, rows: 2 },
  12: { cols: 4, rows: 3 },
  15: { cols: 4, rows: 4 },
  20: { cols: 4, rows: 5 },
};

const SLOT_GAP = 8;

function ChocolateBox({ slots, capacity, brandName, isDragging, onRemove }) {
  const filledCount = slots.filter((slot) => slot.product).length;
  const total = capacity ?? slots.length;
  const layout = LAYOUT_BY_CAPACITY[total] ?? { cols: 3, rows: 2 };
  const slotsRef = useRef(null);
  const [slotSize, setSlotSize] = useState(0);

  useEffect(() => {
    const node = slotsRef.current;
    if (!node) return undefined;

    const measure = () => {
      const width = node.clientWidth;
      const height = node.clientHeight;
      if (!width || !height) return;
      const byWidth = (width - (layout.cols - 1) * SLOT_GAP) / layout.cols;
      const byHeight = (height - (layout.rows - 1) * SLOT_GAP) / layout.rows;
      const next = Math.floor(Math.min(byWidth, byHeight));
      setSlotSize((current) => (current === next ? current : Math.max(0, next)));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [layout.cols, layout.rows]);

  return (
    <div className="ce-box-wrap">
      <div
        className="ce-gift-box"
        role="group"
        aria-label={`${brandName} chocolate gift box, ${filledCount} of ${total} compartments filled`}
      >
        <div className="ce-box-lid-back" aria-hidden="true">
          <span>{brandName}</span>
        </div>
        <div className="ce-tray">
          <span className="ce-tray-stitch" aria-hidden="true" />
          <div
            className="ce-slots"
            ref={slotsRef}
            style={{
              "--slot-size": slotSize ? `${slotSize}px` : undefined,
              "--ce-box-cols": layout.cols,
              "--ce-box-rows": layout.rows,
            }}
          >
            {slots.map((slot) => (
              <ChocolateSlot
                key={slot.slotId}
                slot={slot}
                isDragging={isDragging}
                onRemove={onRemove}
              />
            ))}
          </div>
        </div>
        <div className="ce-box-front">
          <span className="ce-box-front-ornament" aria-hidden="true" />
          <span className="ce-box-brand">{brandName}</span>
          <span className="ce-box-front-ornament" aria-hidden="true" />
          <small>{total}-PIECE COLLECTION · {filledCount}/{total}</small>
        </div>
      </div>
      <p className="ce-box-caption">
        {isDragging
          ? "Drop onto a compartment — filled compartments will swap."
          : filledCount === 0
            ? `${total} little spaces, waiting for something lovely.`
            : filledCount >= total
              ? "Your box is full! Remove a chocolate to make room."
              : `${filledCount} of ${total} compartments filled.`}
      </p>
    </div>
  );
}

export default ChocolateBox;
