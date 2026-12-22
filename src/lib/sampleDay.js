// The timetable and free periods given in the problem statement.
// Hours use the 24-hour clock, so 12–1 is 12 to 13.

export const periods = [
  { id: "10-11", start: 10, end: 11, label: "10–11" },
  { id: "11-12", start: 11, end: 12, label: "11–12" },
  { id: "12-1", start: 12, end: 13, label: "12–1" },
];

export const classes = ["SY-A", "SY-B"];

export const teachers = ["Patil", "Kulkarni", "Joshi", "Deshmukh"];

export const rooms = [
  { id: "301", name: "Room 301", isLab: false },
  { id: "302", name: "Room 302", isLab: false },
  { id: "303", name: "Room 303", isLab: false },
  { id: "Lab 1", name: "Lab 1", isLab: true },
  { id: "Lab 2", name: "Lab 2", isLab: true },
];

export const lectures = [
  { id: "a-dsa", className: "SY-A", subject: "DSA", needsLab: false, period: "10-11", teacher: "Patil", room: "301" },
  { id: "a-dbms", className: "SY-A", subject: "DBMS Lab", needsLab: true, period: "11-12", teacher: "Kulkarni", room: "Lab 2" },
  { id: "b-dsa", className: "SY-B", subject: "DSA", needsLab: false, period: "11-12", teacher: "Patil", room: "302" },
  { id: "b-maths", className: "SY-B", subject: "Maths", needsLab: false, period: "12-1", teacher: "Joshi", room: "302" },
];

// A teacher or room can take extra work only inside these hours.
export const freeHours = {
  Joshi: [10, 12],
  Deshmukh: [11, 13],
  Kulkarni: [12, 13],
  303: [10, 13],
  "Lab 1": [12, 13],
};
