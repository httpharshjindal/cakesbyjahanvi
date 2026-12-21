import { useEffect, useRef, useState } from "react";
import { useDraggable } from "@dnd-kit/core";
import { chocolates, formatMoney } from "../../data/chocolates";

const STRIP_COPIES = 3;
const LOOPED = Array.from({ length: STRIP_COPIES }, () => chocolates).flat();

function DraggableChocolate({
  product,
  source,
  className,
  onClick,
  ariaLabel,
  pressed,
  children,
}) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `shelf-${product.id}-${source}`,
    data: { type: "product", productId: product.id },
  });

  return (
    <button
      ref={setNodeRef}
      type="button"
      className={`${className}${isDragging ? " is-dragging" : ""}`}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={pressed}
      {...listeners}
      {...attributes}
    >
      {children}
    </button>
  );
}

function ChocolateSelector({ onAdd }) {
  const [index, setIndex] = useState(0);
  const visualRef = useRef(null);
  const stripRef = useRef(null);
  const itemRefs = useRef([]);
  const wheelLock = useRef(0);
  const touchStart = useRef(null);
  const swipedAt = useRef(0);
  const recentering = useRef(false);
  const product = chocolates[index];
  const total = chocolates.length;

  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `shelf-${product.id}-current`,
    data: { type: "product", productId: product.id },
  });

  const select = (i) => {
    setIndex(((i % total) + total) % total);
  };

  const prev = () => select(index - 1);
  const next = () => select(index + 1);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const setWidth = strip.scrollWidth / STRIP_COPIES;
    if (setWidth > 0) strip.scrollLeft = setWidth;
  }, []);

  useEffect(() => {
    const node = itemRefs.current[total + index];
    const strip = stripRef.current;
    if (!node || !strip) return;
    const setWidth = strip.scrollWidth / STRIP_COPIES;
    if (setWidth <= 0) return;
    const nodeCenter = node.offsetLeft + node.offsetWidth / 2;
    const target = nodeCenter - strip.clientWidth / 2;
    strip.scrollTo({ left: target, behavior: "smooth" });
  }, [index, total]);

  const handleStripScroll = () => {
    const strip = stripRef.current;
    if (!strip || recentering.current) return;
    const setWidth = strip.scrollWidth / STRIP_COPIES;
    if (setWidth <= 0) return;
    if (strip.scrollLeft < setWidth * 0.35 || strip.scrollLeft > setWidth * 1.65) {
      recentering.current = true;
      const prev = strip.style.scrollBehavior;
      strip.style.scrollBehavior = "auto";
      const shift = strip.scrollLeft < setWidth * 0.35 ? setWidth : -setWidth;
      strip.scrollLeft += shift;
      strip.style.scrollBehavior = prev;
      window.requestAnimationFrame(() => {
        recentering.current = false;
      });
    }
  };

  useEffect(() => {
    const node = visualRef.current;
    if (!node) return undefined;

    const onWheel = (event) => {
      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      const delta = horizontal ? event.deltaX : event.shiftKey ? event.deltaY : 0;
      if (!delta) return;
      event.preventDefault();
      if (Math.abs(delta) < 3) return;
      const now = Date.now();
      if (now - wheelLock.current < 240) return;
      wheelLock.current = now;
      setIndex((current) => {
        if (delta > 0) return (current + 1) % total;
        return (current - 1 + total) % total;
      });
    };

    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, [total]);

  const handleTouchStart = (event) => {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
    swipedAt.current = Date.now();
    setIndex((current) => {
      if (dx < 0) return (current + 1) % total;
      return (current - 1 + total) % total;
    });
  };

  const prevProduct = chocolates[(index - 1 + total) % total];
  const nextProduct = chocolates[(index + 1) % total];

  return (
    <div className="ce-selector" aria-label="Choose a chocolate">
      <div className="ce-feature-card">
        <div
          className="ce-feature-visual"
          ref={visualRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="ce-feature-glow" aria-hidden="true" />
          <div
            key={product.id}
            className={`ce-feature-sphere${isDragging ? " is-dragging" : ""}`}
            ref={setNodeRef}
            {...listeners}
            {...attributes}
            onClick={() => {
              if (Date.now() - swipedAt.current < 400) return;
              onAdd(product);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onAdd(product);
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                prev();
              } else if (e.key === "ArrowRight") {
                e.preventDefault();
                next();
              }
            }}
            aria-label={`Add ${product.name} to your box`}
          >
            <img
              src={product.image}
              alt={`${product.name} chocolate`}
              className="ce-feature-img"
              draggable={false}
            />
          </div>
          <div className="ce-feature-shadow" aria-hidden="true" />

          <DraggableChocolate
            key={`prev-${prevProduct.id}`}
            product={prevProduct}
            source="prev"
            className="ce-nav ce-nav-prev"
            onClick={prev}
            ariaLabel={`Previous chocolate: ${prevProduct.name}`}
          >
            <img src={prevProduct.image} alt="" className="ce-nav-choc" draggable={false} />
          </DraggableChocolate>
          <DraggableChocolate
            key={`next-${nextProduct.id}`}
            product={nextProduct}
            source="next"
            className="ce-nav ce-nav-next"
            onClick={next}
            ariaLabel={`Next chocolate: ${nextProduct.name}`}
          >
            <img src={nextProduct.image} alt="" className="ce-nav-choc" draggable={false} />
          </DraggableChocolate>
        </div>

        <div className="ce-feature-copy">
          <p className="ce-feature-kicker">{product.flavour}</p>
          <h3 className="ce-feature-name">{product.name}</h3>
          <p className="ce-feature-desc">{product.description}</p>
          <div className="ce-feature-meta">
            <button type="button" className="ce-add-btn" onClick={() => onAdd(product)}>
              ADD TO BOX
            </button>
            <span className="ce-feature-price">{formatMoney(product.priceCents)}</span>
          </div>
        </div>
      </div>

      <div className="ce-thumbs" aria-label="All chocolates">
        <div
          className="ce-thumbs-strip"
          ref={stripRef}
          onScroll={handleStripScroll}
        >
          {LOOPED.map((item, i) => {
            const copy = Math.floor(i / total);
            const realIndex = i % total;
            return (
              <DraggableChocolate
                key={`${copy}-${item.id}`}
                product={item}
                source={`thumb-${copy}`}
                className={`ce-thumb${realIndex === index ? " is-active" : ""}`}
                onClick={() => select(realIndex)}
                ariaLabel={`Show ${item.name}`}
                pressed={realIndex === index}
              >
                <span
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  className="ce-thumb-img-wrap"
                >
                  <img
                    src={item.image}
                    alt=""
                    className="ce-thumb-img"
                    draggable={false}
                    loading="lazy"
                  />
                </span>
                <span className="ce-thumb-name">{item.name}</span>
              </DraggableChocolate>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ChocolateSelector;
