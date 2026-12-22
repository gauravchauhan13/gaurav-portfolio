const paths = {
  external: "M5 19 19 5M6 5h13v13",
  right: "M3 12h18M13 4l8 8-8 8",
  left: "M21 12H3m8-8-8 8 8 8",
  down: "M12 3v18m-8-8 8 8 8-8",
  up: "M12 21V3m-8 8 8-8 8 8",
  download: "M12 3v12m-6-6 6 6 6-6M3 16v5h18v-5",
  reset: "M3 4v6h6M3 10a9 9 0 1 1 3 9",
  star: "M12 2v20M2 12h20M5 5l14 14M5 19 19 5",
  check: "M4 12l5 5L20 6",
  plus: "M4 12h16M12 4v16",
  pause: "M8 5v14M16 5v14",
  play: "M6 4v16l14-8Z",
};
export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      className={"icon icon-" + name}
      aria-hidden="true"
      focusable="false"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
