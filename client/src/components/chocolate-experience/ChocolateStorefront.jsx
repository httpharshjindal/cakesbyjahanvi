function ChocolateStorefront({ brandName, brandMarkSrc, tagline, selectedCount }) {
  return (
    <div className="ce-storebar">
      <header className="ce-store-header">
        <div className="ce-store-brand">
          {brandMarkSrc ? (
            <img src={brandMarkSrc} alt="" className="ce-store-brand-mark" width="44" height="44" />
          ) : null}
          <span>
            <strong>{brandName}</strong>
            <small>CHOCOLATERIE</small>
          </span>
        </div>
        <p className="ce-store-tagline">{tagline}</p>
        <div className="ce-box-pill" aria-live="polite" aria-atomic="true">
          <span>YOUR BOX</span>
          <b>{String(selectedCount).padStart(2, "0")}</b>
        </div>
      </header>
    </div>
  );
}

export default ChocolateStorefront;
