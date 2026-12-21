import { motion } from "framer-motion";
import { useDraggable } from "@dnd-kit/core";
import { formatMoney } from "../../data/chocolates";

const productVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 },
};

function ChocolateProduct({ product, onAdd }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `shelf-${product.id}`,
    data: { type: "product", productId: product.id },
  });

  return (
    <motion.li
      className="ce-product-item"
      variants={productVariants}
      transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <button
        ref={setNodeRef}
        type="button"
        className={`ce-product${isDragging ? " is-dragging" : ""}`}
        style={{ "--ce-product-accent": product.backgroundColor }}
        onClick={() => onAdd(product)}
        aria-label={`Add ${product.name}, ${product.flavour} chocolate, ${formatMoney(product.priceCents)}, to your box`}
        {...listeners}
        {...attributes}
      >
        <span className="ce-product-stage">
          <span className="ce-product-halo" aria-hidden="true" />
          <span className="ce-product-tray" aria-hidden="true" />
          <span className="ce-product-sphere">
            <img
              className="ce-product-img"
              src={product.image}
              alt={`${product.name} spherical ${product.flavour.toLowerCase()} chocolate`}
              width="512"
              height="512"
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          </span>
          <span className="ce-product-shadow" aria-hidden="true" />
        </span>
        <span className="ce-product-label">
          <strong>{product.name}</strong>
          <small>{product.flavour}</small>
          <span className="ce-product-price">{formatMoney(product.priceCents)}</span>
          <span className="ce-product-desc">{product.description}</span>
        </span>
      </button>
    </motion.li>
  );
}

export default ChocolateProduct;
