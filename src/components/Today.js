import { useEffect, useState } from "react";

const format = { weekday: "long", day: "numeric", month: "long", year: "numeric" };

export default function Today() {
  // Set after loading, so the page built on the server never shows an old date.
  const [date, setDate] = useState("");
  useEffect(() => setDate(new Date().toLocaleDateString("en-IN", format)), []);
  return <span className="today">{date}</span>;
}
