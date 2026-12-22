import { useEffect, useState } from "react";

const format = { weekday: "long", day: "numeric", month: "long", year: "numeric" };

export default function Today() {
  // The server leaves this empty, so it never shows an old date. startWhenNeeded.js fills it first.
  const [date, setDate] = useState("");
  useEffect(() => setDate(new Date().toLocaleDateString("en-IN", format)), []);
  return <span className="today" suppressHydrationWarning>{date}</span>;
}
