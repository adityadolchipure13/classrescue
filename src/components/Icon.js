// Simple line icons drawn on a 24 by 24 grid.
const paths = {
  home: "M4 11l8-7 8 7M6 10v10h12V10M10 20v-6h4v6",
  timetable: "M4 6h16v14H4zM4 11h16M9 11v9M8 3v4M16 3v4",
  people: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 20c0-3.5 2.5-6 6-6s6 2.5 6 6M16 4.5a3.5 3.5 0 0 1 0 6.5M17.5 14.5c2.2.7 3.5 2.8 3.5 5.5",
  notice: "M5 4h14v12H9l-4 4zM9 8h6M9 12h4",
  route: "M6 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 8v4a4 4 0 0 0 4 4h6",
  type: "M4 5h16v10H12l-5 4v-4H4zM8 9h8M8 12h5",
  read: "M12 4l1.8 4.7L18.5 10.500l-4.700 1.800L12 17l-1.800-4.700L5.500 10.500l4.700-1.800zM19 16v4M17 18h4",
  search: "M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM15.500 15.500L20 20",
  check: "M5 12.500l4.500 4.500L19 7.500",
  send: "M4 12l16-8-5 16-3.500-6.500zM11.500 13.500L20 4",
  print: "M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7z",
  door: "M6 20V4h12v16M3 20h18M14.500 12v.500",
  lab: "M4 5h16v11H4zM9 20h6M12 16v4",
  arrow: "M4 12h15M13 6l6 6-6 6",
};

export default function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
