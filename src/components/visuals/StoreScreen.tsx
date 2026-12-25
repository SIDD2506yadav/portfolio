import { ShoppingBag } from "lucide-react";
import "./visuals.css";

export type Product = "Clay vase" | "Desk lamp";

export const products: { name: Product; price: string }[] = [
  { name: "Clay vase", price: "$38" },
  { name: "Desk lamp", price: "$64" },
];

export function ProductArt({ product }: { product: Product }) {
  return product === "Clay vase" ? (
    <svg
      className="art"
      viewBox="-20 -8 200 118"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <path fill="#f3c9b5" d="M-40-40h240v180H-40z" />
      <path fill="#e5a98d" d="M-40 86h240v54H-40z" />
      <path
        d="M80 44C78 26 66 20 58 12M80 44c2-16 10-24 22-30M80 44c0-14-2-24-1-36"
        fill="none"
        stroke="#3c5a3f"
        strokeWidth="2.5"
      />
      <g fill="#4f7a55">
        <ellipse cx="57" cy="13" rx="9" ry="5" transform="rotate(35 57 13)" />
        <ellipse
          cx="102"
          cy="15"
          rx="10"
          ry="5"
          transform="rotate(-38 102 15)"
        />
        <ellipse cx="79" cy="8" rx="5" ry="9" />
        <ellipse cx="69" cy="27" rx="8" ry="4" transform="rotate(30 69 27)" />
      </g>
      <path
        fill="#b7522d"
        d="M70 42h20c0 9 17 15 17 33 0 13-10 21-27 21s-27-8-27-21c0-18 17-24 17-33z"
      />
      <path
        fill="#d2704a"
        d="M70 42h9c-3 10-17 17-17 33 0 9 4 17 10 20-12-2-19-10-19-20 0-18 17-24 17-33z"
      />
    </svg>
  ) : (
    <svg
      className="art"
      viewBox="-20 -8 200 118"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <path fill="#b9d3e4" d="M-40-40h240v180H-40z" />
      <path fill="#8fb2c8" d="M-40 88h240v52H-40z" />
      <path fill="#ffe9a8" d="M88 42l44 46H70z" opacity=".85" />
      <path
        d="M54 90l-8-40 42-26"
        fill="none"
        stroke="#1f3a4d"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path fill="#1f3a4d" d="M36 88h36v6H36z" />
      <path fill="#ff7a3c" d="M84 14l24 18-22 15c-9-7-10-22-2-33z" />
      <circle cx="46" cy="50" r="4" fill="#ff7a3c" />
    </svg>
  );
}

type StoreScreenProps = {
  hasBanner: boolean;
  bagCount: number;
  onAdd?: (product: Product) => void;
};

/** A sample shop, as a shopper sees it on their phone. */
export function StoreScreen({ hasBanner, bagCount, onAdd }: StoreScreenProps) {
  return (
    <div className="screen phone">
      <div
        className={`shop-banner ${hasBanner ? "" : "is-off"}`}
        aria-hidden={!hasBanner}
      >
        <span>
          <span>Free delivery today</span>
        </span>
      </div>
      <div className="shop-top">
        Sample shop
        <span className="shop-bag">
          <ShoppingBag aria-hidden="true" />
          <span className="sr-only">Items in bag: </span>
          {bagCount}
        </span>
      </div>
      {products.map(({ name, price }) => (
        <div key={name} className="shop-item">
          <ProductArt product={name} />
          <div className="shop-buy">
            <span>
              {name}
              <br />
              {price}
            </span>
            <button
              type="button"
              className="pill"
              aria-label={`Add ${name} to bag`}
              onClick={() => onAdd?.(name)}
            >
              Add
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
