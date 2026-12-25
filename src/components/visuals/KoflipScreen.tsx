import { motion } from "framer-motion";
import "./visuals.css";

export function KoflipScreen({ alt }: { alt: string }) {
  return (
    <div className="screen">
      <img
        src="/koflip-home.webp"
        srcSet="/koflip-home-1000.webp 1000w, /koflip-home.webp 2360w"
        sizes="(min-width: 768px) 75vw, 100vw"
        alt={alt}
        width={2360}
        height={1480}
        className="block h-auto w-full"
      />
    </div>
  );
}

const bars = [
  { label: "Worth today", value: "$400k", size: 0.62 },
  { label: "Renovation", value: "$90k", size: 0.16 },
  { label: "Worth after", value: "$580k", size: 0.92 },
];

/** A made-up property, showing the kind of comparison Koflip's dashboards make. */
export function DealCard() {
  return (
    <div className="screen deal">
      <svg viewBox="0 0 320 170" aria-hidden="true">
        <path fill="#bfe3ee" d="M0 0h320v170H0z" />
        <circle cx="262" cy="40" r="20" fill="#ffd45c" />
        <path fill="#8cc9a0" d="M0 138h320v32H0z" />
        <path
          d="M44 140c4-34 2-62-4-88"
          fill="none"
          stroke="#8a5a3c"
          strokeWidth="7"
        />
        <g fill="#2f7d55">
          <path d="M40 54C22 38 8 44 0 58c14-6 26-6 40-4zM40 54C44 30 62 28 76 36c-14 2-26 8-36 18zM40 54c-12-20-6-34 4-42 0 16 2 28-4 42zM40 54c18-2 30 8 34 24-10-12-20-20-34-24zM40 54c-18 4-26 14-26 30 8-12 14-22 26-30z" />
        </g>
        <path fill="#fff6ee" d="M96 78h176v66H96z" />
        <path fill="#e9825c" d="M84 66h200v14H84zM150 40h122v26H150z" />
        <path fill="#fff6ee" d="M160 48h102v18H160z" />
        <path
          fill="#5da3bd"
          d="M108 92h52v34h-52zM206 92h52v34h-52zM172 52h34v14h-34zM216 52h34v14h-34z"
        />
        <path fill="#3a2a1c" d="M172 94h22v50h-22z" />
        <path fill="#d9ccb8" d="M166 144h34l16 26h-66z" />
      </svg>
      <motion.ul
        className="space-y-[0.7em] p-[1.2em]"
        initial="short"
        whileInView="full"
        viewport={{ once: true, amount: 0.6 }}
      >
        {bars.map(({ label, value, size }, index) => (
          <li key={label}>
            <span className="flex justify-between">
              <span>{label}</span>{" "}
              <span className="font-semibold">{value}</span>
            </span>
            <motion.div
              aria-hidden="true"
              className="deal-bar mt-[0.3em]"
              style={{ width: `${size * 100}%` }}
              variants={{ short: { scaleX: 0.15 }, full: { scaleX: 1 } }}
              transition={{
                duration: 0.9,
                delay: 0.15 * index,
                ease: [0.2, 0.9, 0.2, 1],
              }}
            />
          </li>
        ))}
      </motion.ul>
    </div>
  );
}
