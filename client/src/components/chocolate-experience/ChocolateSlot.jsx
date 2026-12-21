import { AnimatePresence, motion } from "framer-motion";
import { useDroppable } from "@dnd-kit/core";
import { formatMoney } from "../../data/chocolates";

function ChocolateSlot({ slot, isDragging, onRemove }) {
  const { isOver, setNodeRef } = useDroppable({
    id: `slot-${slot.slotId}`,
    data: { type: "slot", slotId: slot.slotId, occupied: Boolean(slot.product) },
  });
  const { product } = slot;
  const label = product
    ? `Compartment ${slot.slotId}: ${product.name}, ${product.flavour}, ${formatMoney(product.priceCents)}`
    : `Compartment ${slot.slotId}: empty`;

  const slotClass = [
    "ce-slot",
    product ? "is-filled" : "is-empty",
    isOver ? "is-over" : "",
    isOver && product ? "is-replacing" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={setNodeRef}
      className={slotClass}
      role="group"
      aria-label={label}
    >
      <span className="ce-slot-number" aria-hidden="true">
        {String(slot.slotId).padStart(2, "0")}
      </span>
      <span className="ce-slot-cup" aria-hidden="true" />
      <AnimatePresence mode="wait" initial={false}>
        {product ? (
          <motion.span
            key={slot.uid}
            className="ce-slot-choc-wrap"
            initial={{ opacity: 0, scale: 0.55, y: -18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.45, y: 8 }}
            transition={{ type: "spring", stiffness: 360, damping: 24, mass: 0.7 }}
          >
            <img
              className="ce-slot-choc"
              src={product.image}
              alt={`${product.name} chocolate in compartment ${slot.slotId}`}
              width="512"
              height="512"
              draggable={false}
            />
          </motion.span>
        ) : null}
      </AnimatePresence>
      {!product && isDragging ? (
        <span className="ce-slot-hint" aria-hidden="true">DROP</span>
      ) : null}
      {product ? (
        <button
          type="button"
          className="ce-slot-remove"
          onClick={() => onRemove(slot)}
          aria-label={`Remove ${product.name} from compartment ${slot.slotId}`}
        >
          <span aria-hidden="true">×</span>
        </button>
      ) : null}
    </div>
  );
}

export default ChocolateSlot;
