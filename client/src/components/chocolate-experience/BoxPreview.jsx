function BoxPreview({ products, brandName, capacity }) {
  const total = capacity ?? Math.max(6, products.length);
  const slots = Array.from({ length: total }, (_, index) => products[index] || null);
  const filled = slots.filter(Boolean).length;

  return (
    <div className="ce-preview-stage" aria-label={`${brandName} gift box preview with ${filled} chocolates`}>
      <div className="ce-preview-bag" aria-hidden="true">
        <span className="ce-preview-bag-handle" />
        <span className="ce-preview-bag-brand">{brandName}</span>
        <span className="ce-preview-bag-line">MADE WITH LOVE</span>
      </div>
      <div className="ce-preview-box">
        <div className="ce-preview-tray">
          {slots.map((product, index) => (
            <span
              key={index}
              className={`ce-preview-slot${product ? " is-filled" : ""}`}
            >
              {product ? (
                <img
                  src={product.image}
                  alt=""
                  width="512"
                  height="512"
                  draggable={false}
                />
              ) : null}
            </span>
          ))}
        </div>
        <span className="ce-preview-box-brand">{brandName}</span>
      </div>
    </div>
  );
}

export default BoxPreview;
