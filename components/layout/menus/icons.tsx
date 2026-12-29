const paths: Record<string, string> = {
  compass: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM15.5 8.5l-2 5-5 2 2-5z",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  flow: "M4 4h7v5H4zM13 15h7v5h-7zM7.500 9v8.500H13",
  store: "M4 10v10h16V10M3 9l2-5h14l2 5zM9 20v-6h6v6",
  refresh:
    "M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5",
  building: "M5 21V4h10v17M15 9h4v12M3 21h18M8 8h4M8 12h4M8 16h4",
  layers: "M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5",
  badge:
    "M12 3l2.500 2H18v3.500l2.500 3.500-2.500 3.500V19h-3.500L12 21l-2.500-2H6v-3.500L3.500 12 6 8.500V5h3.500zM8.500 12l2.500 2.500 4.500-5",
  search:
    "M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13ZM15.500 15.500L20 20",
  file: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
  flag: "M5 21V4h13l-2 4.500 2 4.500H5",
  chat: "M3 4h13v10H8l-5 4zM19 9h2v12l-4-3h-7v-1",
  download: "M6 3h8l4 4v14H6zM12 10v7M9 14l3 3 3-3",
  bank: "M3 9l9-5 9 5zM5 10v8M10 10v8M14 10v8M19 10v8M3 20h18",
  sliders: "M4 6h16M4 12h16M4 18h16M9 4v4M15 10v4M8 16v4",
  key: "M8 11a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM11 12l9-9M16 7l3 3",
  globe:
    "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  chart: "M4 4v16h16M9 16v-5M13 16V8M17 16v-3",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14",
  fileSearch:
    "M18 9V7l-4-4H6v18h12M14 3v4h4M14 12a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM16 17l3 3",
  template: "M4 4h16v5H4zM4 13h6v7H4zM14 13h6M14 17h6",
  clipboard: "M8 5H6v16h12V5h-2M9 3h6v4H9zM9 12h6M9 16h6",
  clipboardCheck: "M8 5H6v16h12V5h-2M9 3h6v4H9zM9 14l2 2 4-4",
  pen: "M4 20h16M5 16c4-12 8-12 6-4-2 7 3 1 4 2s1 3 4 1",
  edit: "M11 4H4v16h16v-7M9 15l1-4 8-8 3 3-8 8z",
  checks: "M3 6l2 2 3-3M3 13l2 2 3-3M12 7h9M12 14h9M3 20h18",
  userCheck:
    "M9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM2 21a7 7 0 0 1 13-3M15 17l2 2 4-4",
  userPlus:
    "M9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM2 21a7 7 0 0 1 14 0M19 8v6M16 11h6",
  userSearch:
    "M9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM2 21a7 7 0 0 1 10-6M17 13a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM19 18l3 3",
  users:
    "M9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M18 15a7 7 0 0 1 4 6",
  history: "M4 12a8 8 0 1 0 2.500-6L4 8.500M4 4v4.500h4.500M12 8v4l3 2",
  folder: "M3 6h6l2 3h10v11H3z",
  folderLock:
    "M11 19H3V5h6l2 3h10v3M15 16h6v5h-6zM16 16v-1.500a2 2 0 0 1 4 0V16",
  fileCheck: "M6 3h8l4 4v14H6zM14 3v4h4M9 15l2 2 4-4",
  help: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-1 .5-1 1-1 2M12 17h.01",
  wallet: "M4 6h14v3M4 6v13h16V9H4M16 14h.01",
  shield: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5",
  cash: "M3 7h18v10H3zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z",
  activity: "M3 12h4l3-7 4 14 3-7h4",
  pause: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM10 9v6M14 9v6",
  undo: "M9 6l-5 5 5 5M4 11h11a5 5 0 0 1 0 10h-3",
  scale: "M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z",
  dollar: "M5 3h14v18H5zM15 9c-1-2-6-2-6 .5s6 2 6 4.500-5 2.500-6 .5M12 6v12",
  card: "M3 6h18v13H3zM3 10h18M6 15h4",
  receipt: "M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2zM9 8h6M9 12h6",
  coins: "M9 4a6 6 0 1 0 0 12A6 6 0 0 0 9 4ZM14 9a6 6 0 1 1-5 9",
  headset: "M4 16v-4a8 8 0 0 1 16 0v4M4 13h4v6H4zM16 13h4v6h-4z",
  rocket:
    "M14 4c4-1 6-1 6-1s0 2-1 6l-7 7-5-5zM7 11H4l4-4h3M13 17v3l4-4v-3M5 16l-2 5 5-2",
  briefcase: "M3 8h18v12H3zM8 8V4h8v4M8 8v12M16 8v12",
  target:
    "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z",
  chip: "M6 6h12v12H6zM10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4",
  calculator:
    "M5 3h14v18H5zM8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01",
  megaphone: "M3 10v4h4l11 5V5L7 10zM7 14l2 6h3l-2-5",
  palette:
    "M12 3a9 9 0 1 0 0 18c3 0 0-4 3-5s6 1 6-4-4-9-9-9ZM8 9h.01M13 7h.01M7 14h.01",
  ruler:
    "M12 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM11 7L5 21M13 7l6 14M7.500 15c3 2 6 2 9 0",
  columns: "M4 4h16v16H4zM12 4v16",
  idCard:
    "M3 5h18v14H3zM8 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM5.500 16h5M14 10h4M14 14h4",
  calendar: "M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4",
  trend: "M3 17l6-6 4 4 8-8M15 7h6v6",
  star: "M12 3l2.800 5.700 6.200.9-4.500 4.400 1 6.200-5.500-2.900-5.500 2.900 1-6.200L3 9.600l6.200-.9z",
  lifebuoy:
    "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3",
  chevronDown: "M6 9l6 6 6-6",
  chevronRight: "M9 6l6 6-6 6",
  brand: "M4 4h4l12 12v4h-4L4 8zM20 4v4L8 20H4v-4L16 4z",
};

export function Icon({
  name,
  className = "h-4 w-4",
}: {
  name: string;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <path d={paths[name]} />
    </svg>
  );
}
