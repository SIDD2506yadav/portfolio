import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ProductArt, products, StoreScreen, type Product } from "./StoreScreen";

/** Two sides of the Lumino app: what a shopper does, and what the owner sees. */
export function StoreDemo() {
  const [bag, setBag] = useState<Record<Product, number>>({
    "Clay vase": 1,
    "Desk lamp": 0,
  });
  const [hasBanner, setHasBanner] = useState(true);
  const inBag = products.filter(({ name }) => bag[name] > 0);
  const bagCount = products.reduce((total, { name }) => total + bag[name], 0);

  return (
    <div className="store-demo">
      <StoreScreen
        hasBanner={hasBanner}
        bagCount={bagCount}
        onAdd={(name) =>
          // Nine is plenty for a demo, and keeps the count to one digit.
          setBag((current) => ({
            ...current,
            [name]: Math.min(9, current[name] + 1),
          }))
        }
      />
      <div className="screen owner">
        <p className="text-[1.35em] font-semibold tracking-tight">
          What the owner sees
        </p>
        <label className="mt-[1em] flex cursor-pointer items-center justify-between gap-4 rounded-[0.9em] bg-canvas p-[1em] font-semibold">
          Offer banner
          <input
            type="checkbox"
            role="switch"
            checked={hasBanner}
            onChange={(event) => setHasBanner(event.target.checked)}
            className="sr-only"
          />
          <span aria-hidden="true" className="switch" />
        </label>
        <p className="mt-[1.4em] font-semibold">In a shopper's bag right now</p>
        <ul aria-live="polite" className="mt-[0.4em] min-h-[9.4em]">
          <AnimatePresence initial={false}>
            {inBag.map(({ name, price }) => (
              <motion.li
                key={name}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: [0.2, 0.9, 0.2, 1] }}
                className="owner-row"
              >
                <ProductArt product={name} />
                <span>
                  <span className="font-semibold">{name}</span>
                  <br />
                  <span className="text-muted">{price}</span>
                </span>
                <motion.span
                  key={bag[name]}
                  initial={{ scale: 1.5 }}
                  animate={{ scale: 1 }}
                  className="ml-auto text-[1.5em] font-semibold"
                >
                  <span className="sr-only">Quantity: </span>
                  {bag[name]}
                </motion.span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}
