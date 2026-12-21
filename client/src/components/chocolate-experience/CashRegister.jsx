import { motion, useReducedMotion } from "framer-motion";
import { formatMoney } from "../../data/chocolates";

const keypad = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", ".", "C"];

function CashRegister({ subtotalCents, selectedCount, onCheckout }) {
  const reduceMotion = useReducedMotion();
  const isEmpty = selectedCount === 0;

  return (
    <div className="ce-register-wrap">
      <div className="ce-register" aria-label="Vintage cash register">
        <div className="ce-register-top">
          <span className="ce-register-label">YOUR TOTAL</span>
          <div className="ce-register-screen" role="status" aria-live="polite" aria-atomic="true">
            <motion.span
              key={subtotalCents}
              className="ce-register-amount"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
            >
              {formatMoney(subtotalCents)}
            </motion.span>
          </div>
        </div>
        <div className="ce-register-body">
          <div className="ce-register-crest" aria-hidden="true">
            <span className="ce-register-crest-dot" />
            <i>CHOCOLAT</i>
            <span className="ce-register-crest-dot" />
          </div>
          <div className="ce-register-keys" aria-hidden="true">
            {keypad.map((key) => (
              <span key={key} className={key === "C" ? "ce-register-key is-clear" : "ce-register-key"}>
                {key}
              </span>
            ))}
          </div>
          <button
            type="button"
            className="ce-checkout-btn"
            onClick={onCheckout}
            disabled={isEmpty}
          >
            <span>CHECKOUT</span>
            <span className="ce-checkout-btn-count">{String(selectedCount).padStart(2, "0")} / 06</span>
          </button>
        </div>
        <div className="ce-register-base" aria-hidden="true">
          <span />
        </div>
        <span className="ce-register-crank" aria-hidden="true" />
      </div>
      <p className="ce-register-note">
        {isEmpty ? "Your register is waiting for its first chocolate." : "Packaging is on us. Your total updates as you build."}
      </p>
    </div>
  );
}

export default CashRegister;
