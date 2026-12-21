import { useCallback, useMemo, useRef, useState } from "react";
import { BOX_CAPACITY, BOX_SIZES, chocolates, chocolatesById } from "../data/chocolates";

const MAX_CAPACITY = Math.max(...BOX_SIZES);

function createEmptySlots(capacity) {
  return Array.from({ length: capacity }, (_, index) => ({
    slotId: index + 1,
    product: null,
    uid: null,
  }));
}

export function useChocolateBox(initialCapacity = BOX_CAPACITY) {
  const [capacity, setCapacityState] = useState(initialCapacity);
  const masterRef = useRef(createEmptySlots(MAX_CAPACITY));
  const [slots, setSlots] = useState(() => createEmptySlots(MAX_CAPACITY).slice(0, initialCapacity));
  const placedCounter = useRef(0);

  const setCapacity = useCallback(
    (nextCapacity) => {
      if (!BOX_SIZES.includes(nextCapacity)) return 0;
      if (nextCapacity === capacity) return 0;
      setCapacityState(nextCapacity);
      setSlots(masterRef.current.slice(0, nextCapacity));
      return 0;
    },
    [capacity]
  );

  const addChocolate = useCallback(
    (productId, targetSlotId) => {
      const product = chocolatesById.get(productId);
      if (!product) return { ok: false, reason: "unknown" };

      const current = masterRef.current.slice(0, capacity);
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
      const nextMaster = masterRef.current.map((slot) =>
        slot.slotId === slotId ? { ...slot, product, uid } : slot
      );
      masterRef.current = nextMaster;
      setSlots(nextMaster.slice(0, capacity));
      return { ok: true, slotId, product };
    },
    [capacity]
  );

  const removeChocolate = useCallback(
    (slotId) => {
      const current = masterRef.current.find((slot) => slot.slotId === slotId);
      if (!current || !current.product) return { ok: false, reason: "empty" };

      const nextMaster = masterRef.current.map((slot) =>
        slot.slotId === slotId ? { ...slot, product: null, uid: null } : slot
      );
      masterRef.current = nextMaster;
      setSlots(nextMaster.slice(0, capacity));
      return { ok: true, slotId, product: current.product };
    },
    [capacity]
  );

  const replaceChocolate = useCallback(
    (slotId, productId) => {
      const product = chocolatesById.get(productId);
      if (!product) return { ok: false, reason: "unknown" };

      const target = masterRef.current.find((slot) => slot.slotId === slotId);
      if (!target || slotId > capacity) return { ok: false, reason: "invalid-slot" };

      const previousProduct = target.product;
      const uid = `placed-${++placedCounter.current}`;
      const nextMaster = masterRef.current.map((slot) =>
        slot.slotId === slotId ? { ...slot, product, uid } : slot
      );
      masterRef.current = nextMaster;
      setSlots(nextMaster.slice(0, capacity));
      return { ok: true, slotId, product, previousProduct };
    },
    [capacity]
  );

  const clearBox = useCallback(() => {
    const nextMaster = masterRef.current.map((slot) =>
      slot.slotId <= capacity ? { ...slot, product: null, uid: null } : slot
    );
    masterRef.current = nextMaster;
    setSlots(nextMaster.slice(0, capacity));
  }, [capacity]);

  const fillRandom = useCallback(() => {
    const nextMaster = masterRef.current.map((slot) => {
      if (slot.slotId > capacity || slot.product) return slot;
      const product = chocolates[Math.floor(Math.random() * chocolates.length)];
      return { ...slot, product, uid: `placed-${++placedCounter.current}` };
    });
    masterRef.current = nextMaster;
    setSlots(nextMaster.slice(0, capacity));
  }, [capacity]);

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
    fillRandom,
    selectedCount,
    subtotalCents,
    subtotal: subtotalCents / 100,
    selectedProducts,
    isFull: selectedCount >= capacity,
  };
}
