/** Renders content text, highlighting phrases marked with **double asterisks**. */
export function Emphasis({ text }: { text: string }) {
  return text.split("**").map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-semibold text-content">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}
