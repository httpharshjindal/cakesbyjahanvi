import { useCallback, useMemo, useRef, useState } from "react";
import { BOX_CAPACITY, BOX_SIZES, chocolatesById } from "../data/chocolates";

function createEmptySlots(capacity) {
  return Array.from({ length: capacity }, (_, index) => ({
    slotId: index + 1,
    product: null,
    uid: null,
  }));
}

export function useChocolateBox(initialCapacity = BOX_CAPACITY) {
  const [capacity, setCapacityState] = useState(initialCapacity);
  const [slots, setSlots] = useState(() => createEmptySlots(initialCapacity));
  const slotsRef = useRef(slots);
  const placedCounter = useRef(0);

  const commit = useCallback((nextSlots) => {
    slotsRef.current = nextSlots;
    setSlots(nextSlots);
  }, []);

  const setCapacity = useCallback(
    (nextCapacity) => {
      if (!BOX_SIZES.includes(nextCapacity)) return 0;
      const current = slotsRef.current;
      if (nextCapacity === current.length) return 0;

      const filled = current.filter((slot) => slot.product);
      const kept = filled.slice(0, nextCapacity);
      const dropped = filled.length - kept.length;

      const nextSlots = Array.from({ length: nextCapacity }, (_, index) => {
        const existing = kept[index];
        if (existing) {
          return { ...existing, slotId: index + 1 };
        }
        return { slotId: index + 1, product: null, uid: null };
      });

      setCapacityState(nextCapacity);
      commit(nextSlots);
      return dropped;
    },
    [commit]
  );

  const addChocolate = useCallback(
    (productId, targetSlotId) => {
      const product = chocolatesById.get(productId);
      if (!product) return { ok: false, reason: "unknown" };

      const current = slotsRef.current;
      let slotId = targetSlotId;

      if (slotId != null) {
        const target = current.find((slot) => slot.slotId === slotId);
        if (!target) return { ok: false, reason: "invalid-slot" };
        if (target.product) return { ok: false, reason: "occupied", slotId };
      } else {
        const empty = current.find((slot) => !slot.product);
        if (!empty) return { ok: false, reason: "full" };
        slotId = empty.slotId;
      }

      const uid = `placed-${++placedCounter.current}`;
      commit(
        current.map((slot) =>
          slot.slotId === slotId ? { ...slot, product, uid } : slot
        )
      );
      return { ok: true, slotId, product };
    },
    [commit]
  );

  const removeChocolate = useCallback(
    (slotId) => {
      const current = slotsRef.current;
      const target = current.find((slot) => slot.slotId === slotId);
      if (!target || !target.product) return { ok: false, reason: "empty" };

      commit(
        current.map((slot) =>
          slot.slotId === slotId ? { ...slot, product: null, uid: null } : slot
        )
      );
      return { ok: true, slotId, product: target.product };
    },
    [commit]
  );

  const replaceChocolate = useCallback(
    (slotId, productId) => {
      const product = chocolatesById.get(productId);
      if (!product) return { ok: false, reason: "unknown" };

      const current = slotsRef.current;
      const target = current.find((slot) => slot.slotId === slotId);
      if (!target) return { ok: false, reason: "invalid-slot" };

      const previousProduct = target.product;
      const uid = `placed-${++placedCounter.current}`;
      commit(
        current.map((slot) =>
          slot.slotId === slotId ? { ...slot, product, uid } : slot
        )
      );
      return { ok: true, slotId, product, previousProduct };
    },
    [commit]
  );

  const clearBox = useCallback(() => {
    commit(createEmptySlots(slotsRef.current.length));
  }, [commit]);

  const selectedProducts = useMemo(
    () => slots.filter((slot) => slot.product).map((slot) => slot.product),
    [slots]
  );

  const selectedCount = selectedProducts.length;
  const subtotalCents = useMemo(
    () => selectedProducts.reduce((sum, product) => sum + product.priceCents, 0),
    [selectedProducts]
  );

  return {
    slots,
    capacity,
    setCapacity,
    addChocolate,
    removeChocolate,
    replaceChocolate,
    clearBox,
    selectedCount,
    subtotalCents,
    subtotal: subtotalCents / 100,
    selectedProducts,
    isFull: selectedCount >= capacity,
  };
}
