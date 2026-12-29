type Direction = "up-right" | "right";

const paths: Record<Direction, string> = {
  "up-right": "M4.5 15.5 15.5 4.5M5.5 4.5h10v10",
  right: "M2 10h16m-6-6 6 6-6 6",
};

export default function LinkArrow({ direction = "up-right" }: { direction?: Direction }) {
  return (
    <svg
      className={direction === "up-right" ? "cs-out" : "cs-forward"}
      aria-hidden="true" focusable="false"
      width="1em" height="1em" viewBox="0 0 20 20"
      fill="none" stroke="currentColor" strokeWidth="2.1"
      strokeLinecap="round" strokeLinejoin="round"
    >
      <path d={paths[direction]} />
    </svg>
  );
}
