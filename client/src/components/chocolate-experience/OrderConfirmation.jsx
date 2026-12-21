import BoxPreview from "./BoxPreview";
import { formatMoney } from "../../data/chocolates";

function formatOrderDate(isoDate) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(isoDate));
}

function OrderConfirmation({ order, brandName, onBack, onPrint }) {
  const products = order.items.map((item) => item.product);

  return (
    <div className="ce-confirm">
      <div className="ce-receipt">
        <div className="ce-receipt-heading">
          <p className="ce-receipt-eyebrow">{brandName} · DEMO PURCHASE</p>
          <h2 id="ce-modal-title">Made with love.<br /><em>Packed for you.</em></h2>
          <p className="ce-receipt-sub">Your chocolate gift box has been wrapped and is ready for its next adventure.</p>
        </div>

        <div className="ce-receipt-overview">
          <BoxPreview products={products} brandName={brandName} />
          <dl className="ce-receipt-meta">
            <div>
              <dt>ORDER ID</dt>
              <dd>{order.id}</dd>
            </div>
            <div>
              <dt>DATE</dt>
              <dd>{formatOrderDate(order.createdAt)}</dd>
            </div>
            <div>
              <dt>BOX</dt>
              <dd>{order.count} of 6 chocolates</dd>
            </div>
            <div>
              <dt>PACKAGING</dt>
              <dd>Gift wrapped, on us</dd>
            </div>
          </dl>
        </div>

        <div className="ce-receipt-items">
          <div className="ce-receipt-section-head">
            <span>YOUR CHOCOLATE BOX</span>
            <span>QTY {String(order.count).padStart(2, "0")}</span>
          </div>
          <ul>
            {order.items.map((item) => (
              <li key={`${item.slotId}-${item.product.id}`}>
                <span className="ce-receipt-item-slot">{String(item.slotId).padStart(2, "0")}</span>
                <span className="ce-receipt-item-name">
                  {item.product.name}
                  <small>{item.product.flavour}</small>
                </span>
                <span>{formatMoney(item.product.priceCents)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="ce-receipt-totals">
          <div><span>Chocolates</span><span>{formatMoney(order.subtotalCents)}</span></div>
          <div><span>Packaging</span><span>FREE</span></div>
          <div className="ce-receipt-grand-total"><span>TOTAL</span><span>{formatMoney(order.totalCents)}</span></div>
        </div>

        <div className="ce-receipt-foot">
          <div className="ce-barcode" aria-hidden="true" />
          <p className="ce-receipt-demo">DEMO PURCHASE · NO PAYMENT WAS PROCESSED · NO CARD DETAILS COLLECTED</p>
          <p className="ce-receipt-thanks">Thank you for building a little box of happiness.</p>
        </div>
      </div>

      <div className="ce-confirm-actions ce-no-print">
        <button type="button" className="ce-button ce-button-primary" onClick={onPrint}>
          PRINT RECEIPT
        </button>
        <button type="button" className="ce-button ce-button-secondary" onClick={onBack} data-autofocus="true">
          BACK TO STORE
        </button>
      </div>
    </div>
  );
}

export default OrderConfirmation;
