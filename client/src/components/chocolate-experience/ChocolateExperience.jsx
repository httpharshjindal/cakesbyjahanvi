import { useCallback, useEffect, useRef, useState } from "react";
import {
  DndContext,
  DragOverlay,
  MouseSensor,
  pointerWithin,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { BOX_SIZES, chocolatesById, formatMoney } from "../../data/chocolates";
import { useChocolateBox } from "../../hooks/useChocolateBox";
import ChocolateStorefront from "./ChocolateStorefront";
import ChocolateSelector from "./ChocolateSelector";
import ChocolateBox from "./ChocolateBox";
import AddToBoxToast from "./AddToBoxToast";
import CheckoutModal from "./CheckoutModal";
import "./chocolate-experience.css";

function ChocolateExperience({
  brand = "cakes",
  brandName,
  brandMarkSrc,
  tagline = "LITTLE BITES. BIG HAPPINESS.",
}) {
  const {
    slots,
    capacity,
    setCapacity,
    addChocolate,
    removeChocolate,
    replaceChocolate,
    clearBox,
    selectedCount,
    subtotalCents,
    isFull,
  } = useChocolateBox();

  const [activeProductId, setActiveProductId] = useState(null);
  const [toast, setToast] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [modalMode, setModalMode] = useState("checkout");
  const [order, setOrder] = useState(null);

  const toastTimer = useRef(null);
  const toastId = useRef(0);
  const lastDragEnd = useRef(0);

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } })
  );

  const activeProduct = activeProductId ? chocolatesById.get(activeProductId) : null;

  const notify = useCallback((message, tone = "success") => {
    window.clearTimeout(toastTimer.current);
    setToast({ id: ++toastId.current, message, tone });
    toastTimer.current = window.setTimeout(() => setToast(null), 2900);
  }, []);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const addToNextEmpty = useCallback(
    (product) => {
      const result = addChocolate(product.id);
      if (result.ok) {
        notify(`${product.name} added to your box.`);
      }
    },
    [addChocolate, notify]
  );

  const handleCapacityChange = useCallback(
    (nextCapacity) => {
      if (nextCapacity === capacity) return;
      const dropped = setCapacity(nextCapacity);
      if (dropped > 0) {
        notify(
          `${dropped} chocolate${dropped > 1 ? "s" : ""} removed to fit a ${nextCapacity}-piece box.`,
          "neutral"
        );
      }
    },
    [capacity, notify, setCapacity]
  );

  const handleProductClick = useCallback(
    (product) => {
      if (Date.now() - lastDragEnd.current < 260) return;
      addToNextEmpty(product);
    },
    [addToNextEmpty]
  );

  const handleDragStart = useCallback((event) => {
    const productId = event.active.data.current?.productId;
    lastDragEnd.current = Date.now();
    setActiveProductId(productId ?? null);
  }, []);

  const handleDragEnd = useCallback(
    (event) => {
      const productId = event.active.data.current?.productId;
      const overId = event.over?.id;
      lastDragEnd.current = Date.now();
      setActiveProductId(null);

      if (!productId || overId == null) return;
      const slotId = Number(String(overId).replace("slot-", ""));
      const slot = slots.find((entry) => entry.slotId === slotId);
      if (!slot) return;

      if (slot.product) {
        const result = replaceChocolate(slotId, productId);
        if (result.ok) {
          notify(
            `${result.product.name} replaced ${slot.product.name} in your box.`
          );
        }
      } else {
        const result = addChocolate(productId, slotId);
        if (result.ok) notify(`${result.product.name} added to your box.`);
      }
    },
    [addChocolate, notify, replaceChocolate, slots]
  );

  const handleDragCancel = useCallback(() => {
    lastDragEnd.current = Date.now();
    setActiveProductId(null);
  }, []);

  const handleRemove = useCallback(
    (slot) => {
      const result = removeChocolate(slot.slotId);
      if (result.ok) notify(`${result.product.name} removed from your box.`, "neutral");
    },
    [notify, removeChocolate]
  );

  const handleClear = useCallback(() => {
    if (selectedCount === 0) return;
    clearBox();
    notify("Your box is empty. Start picking favourites.", "neutral");
  }, [clearBox, notify, selectedCount]);

  const openCheckout = useCallback(() => {
    if (selectedCount === 0) {
      notify("Your box is empty! Add a chocolate first.", "warn");
      return;
    }
    setModalMode("checkout");
    setCheckoutOpen(true);
  }, [notify, selectedCount]);

  const closeCheckout = useCallback(() => {
    setCheckoutOpen(false);
  }, []);

  const confirmOrder = useCallback(() => {
    const now = new Date();
    const items = slots
      .filter((slot) => slot.product)
      .map((slot) => ({ slotId: slot.slotId, product: slot.product }));
    const prefix = brand === "cocoelan" ? "COC" : "CBJ";
    const demoOrder = {
      id: `${prefix}-${now.getFullYear()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
      createdAt: now.toISOString(),
      items,
      count: items.length,
      subtotalCents,
      packagingCents: 0,
      totalCents: subtotalCents,
    };
    setOrder(demoOrder);
    setModalMode("confirmation");
  }, [brand, slots, subtotalCents]);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={pointerWithin}
      autoScroll={false}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <MotionConfig reducedMotion="user">
        <section
          id="chocolate-studio"
          className={`ce-experience ce-theme-${brand}${activeProduct ? " is-dragging" : ""}`}
          aria-label={`${brandName} build your own chocolate box`}
        >
          <ChocolateStorefront
            brandName={brandName}
            brandMarkSrc={brandMarkSrc}
            tagline={tagline}
            selectedCount={selectedCount}
          />

          <div className="ce-stage">
            <div className="ce-stage-inner">
              <ChocolateSelector onAdd={handleProductClick} />

              <div className="ce-box-col">
                <div className="ce-capacity" role="group" aria-label="Choose box size">
                  <span className="ce-capacity-label">BOX SIZE</span>
                  {BOX_SIZES.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={`ce-capacity-btn${capacity === size ? " is-active" : ""}`}
                      onClick={() => handleCapacityChange(size)}
                      aria-pressed={capacity === size}
                    >
                      {size}
                    </button>
                  ))}
                </div>

                <ChocolateBox
                  slots={slots}
                  capacity={capacity}
                  brandName={brandName}
                  isDragging={Boolean(activeProduct)}
                  onRemove={handleRemove}
                />

                <div className="ce-cta-bar">
                  <div className="ce-cta-total" aria-live="polite" aria-atomic="true">
                    <span>YOUR BOX · {selectedCount}/{capacity}</span>
                    <strong>{formatMoney(subtotalCents)}</strong>
                  </div>
                  <button
                    type="button"
                    className="ce-cta ce-cta-primary"
                    onClick={openCheckout}
                    disabled={selectedCount === 0}
                  >
                    CHECKOUT
                  </button>
                  <button
                    type="button"
                    className="ce-cta ce-cta-ghost"
                    onClick={handleClear}
                    disabled={selectedCount === 0}
                  >
                    CLEAR
                  </button>
                </div>
                {isFull ? (
                  <p className="ce-stage-note" role="status">
                    Your box is full! Remove a chocolate to make room.
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          <AddToBoxToast toast={toast} />
        </section>

        <AnimatePresence>
          {checkoutOpen ? (
            <CheckoutModal
              brand={brand}
              brandName={brandName}
              slots={slots}
              subtotalCents={subtotalCents}
              selectedCount={selectedCount}
              mode={modalMode}
              order={order}
              onClose={closeCheckout}
              onConfirm={confirmOrder}
            />
          ) : null}
        </AnimatePresence>

        <DragOverlay dropAnimation={null}>
          {activeProduct ? (
            <img
              className="ce-drag-img"
              src={activeProduct.image}
              alt=""
              width="512"
              height="512"
              draggable={false}
            />
          ) : null}
        </DragOverlay>
      </MotionConfig>
    </DndContext>
  );
}

export default ChocolateExperience;
