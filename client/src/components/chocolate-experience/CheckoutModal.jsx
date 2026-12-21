import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import BoxPreview from "./BoxPreview";
import OrderConfirmation from "./OrderConfirmation";
import { formatMoney } from "../../data/chocolates";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function CheckoutContent({ slots, brandName, subtotalCents, selectedCount, onClose, onConfirm }) {
  const filledSlots = slots.filter((slot) => slot.product);
  const products = filledSlots.map((slot) => slot.product);

  return (
    <div className="ce-checkout">
      <div className="ce-checkout-heading">
        <p className="ce-receipt-eyebrow">ALMOST THERE</p>
        <h2 id="ce-modal-title">Your chocolate happiness<br /><em>is ready.</em></h2>
      </div>

      <div className="ce-checkout-grid">
        <div className="ce-checkout-visual">
          <p className="ce-checkout-visual-label">YOUR BOX, ALL WRAPPED UP</p>
          <BoxPreview products={products} brandName={brandName} capacity={slots.length} />
          <p className="ce-checkout-visual-note">
            Each order is arranged by hand in our signature gift box.
          </p>
        </div>

        <div className="ce-checkout-summary">
          <div className="ce-summary-head">
            <span>YOUR CHOCOLATE BOX</span>
            <span>{String(selectedCount).padStart(2, "0")} / {String(slots.length).padStart(2, "0")}</span>
          </div>
          <ul className="ce-summary-items">
            {filledSlots.map((slot) => (
              <li key={slot.uid}>
                <span className="ce-summary-slot">{String(slot.slotId).padStart(2, "0")}</span>
                <span className="ce-summary-name">
                  {slot.product.name}
                  <small>{slot.product.flavour}</small>
                </span>
                <span className="ce-summary-price">{formatMoney(slot.product.priceCents)}</span>
              </li>
            ))}
          </ul>

          <div className="ce-summary-totals">
            <div>
              <span>{selectedCount} {selectedCount === 1 ? "Chocolate" : "Chocolates"}</span>
              <span>{formatMoney(subtotalCents)}</span>
            </div>
            <div>
              <span>Packaging</span>
              <span>FREE</span>
            </div>
            <div className="ce-summary-grand-total">
              <span>TOTAL</span>
              <span>{formatMoney(subtotalCents)}</span>
            </div>
          </div>

          <p className="ce-demo-note">
            This is a demo checkout. No payment details are collected and no real payment is processed.
          </p>

          <div className="ce-checkout-actions">
            <button type="button" className="ce-button ce-button-secondary" onClick={onClose}>
              BACK TO MY BOX
            </button>
            <button type="button" className="ce-button ce-button-primary" onClick={onConfirm}>
              CONTINUE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckoutModal({
  brand,
  brandName,
  slots,
  subtotalCents,
  selectedCount,
  mode,
  order,
  onClose,
  onConfirm,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const dialog = dialogRef.current;
    dialog?.focus({ preventScroll: true });

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = [...dialogRef.current.querySelectorAll(FOCUSABLE)].filter(
        (node) => node.getClientRects().length > 0
      );
      if (focusable.length === 0) {
        event.preventDefault();
        dialogRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !dialogRef.current.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused && typeof previouslyFocused.focus === "function") {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [onClose]);

  useEffect(() => {
    const target = dialogRef.current?.querySelector("[data-autofocus]");
    if (target) target.focus({ preventScroll: true });
  }, [mode]);

  return createPortal(
    <motion.div
      className={`ce-modal-root ce-theme-${brand} ce-modal-backdrop`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={dialogRef}
        className="ce-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ce-modal-title"
        tabIndex={-1}
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.985 }}
        transition={{ duration: 0.32, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <div className="ce-modal-topbar ce-no-print">
          <span className="ce-modal-brand">
            {brandName} <i>·</i> Chocolate Studio
          </span>
          <button
            type="button"
            className="ce-modal-close"
            onClick={onClose}
            aria-label="Close checkout"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="ce-modal-scroll">
          {mode === "confirmation" && order ? (
            <OrderConfirmation
              order={order}
              brandName={brandName}
              onBack={onClose}
              onPrint={() => window.print()}
            />
          ) : (
            <CheckoutContent
              slots={slots}
              brandName={brandName}
              subtotalCents={subtotalCents}
              selectedCount={selectedCount}
              onClose={onClose}
              onConfirm={onConfirm}
            />
          )}
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

export default CheckoutModal;
