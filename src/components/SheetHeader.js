import { useEffect, useState } from "react";

const format = { weekday: "long", day: "numeric", month: "long", year: "numeric" };

export default function SheetHeader() {
  // Set after loading, so the page built on the server never shows an old date.
  const [date, setDate] = useState("");
  useEffect(() => setDate(new Date().toLocaleDateString("en-IN", format)), []);

  return (
    <header className="top">
      <div>
        <h1>ClassRescue</h1>
        <p>Department of Computer Engineering</p>
      </div>
      <p className="top-date">{date}</p>
    </header>
  );
}
