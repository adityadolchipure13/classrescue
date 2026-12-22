/** Shows the old value struck out with the new one written next to it. */
export default function Correction({ before, after }) {
  if (before === after) return after;
  return (
    <>
      <s><span className="only-read">Earlier </span>{before}</s>{" "}
      <span className="pen"><span className="only-read">now </span>{after}</span>
    </>
  );
}
