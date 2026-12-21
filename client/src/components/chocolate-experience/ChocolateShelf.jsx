import { motion } from "framer-motion";
import { chocolates } from "../../data/chocolates";
import ChocolateProduct from "./ChocolateProduct";

const shelfVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.055, delayChildren: 0.08 },
  },
};

function ChocolateShelf({ onAdd }) {
  return (
    <div className="ce-shelf-area">
      <div className="ce-shelf-scroll" role="group" aria-label="The chocolate collection">
        <motion.ul
          className="ce-shelf"
          variants={shelfVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {chocolates.map((product) => (
            <ChocolateProduct key={product.id} product={product} onAdd={onAdd} />
          ))}
        </motion.ul>
      </div>
      <div className="ce-shelf-front" aria-hidden="true">
        <span>FRESHLY MADE DAILY</span>
        <span className="ce-shelf-front-rule" />
        <span>DRAG TO YOUR BOX · OR TAP TO ADD</span>
      </div>
    </div>
  );
}

export default ChocolateShelf;
