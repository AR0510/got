export default function HouseSigil({ houseId, className = "h-10 w-10" }) {
  const strokeColor =
    {
      stark: "#cbd5e1",
      lannister: "#fbbf24",
      targaryen: "#f87171",
      baratheon: "#facc15",
      greyjoy: "#38bdf8",
      tyrell: "#4ade80",
      martell: "#fb923c",
      bolton: "#fb7185",
      "nights-watch": "#93c5fd",
      independent: "#c4b5fd",
    }[houseId] || "#fbbf24";

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M32 6L54 14V31C54 44.5 44.6 54.4 32 58C19.4 54.4 10 44.5 10 31V14L32 6Z"
        stroke={strokeColor}
        strokeWidth="2.2"
        fill="rgba(255,255,255,0.03)"
      />
      {houseId === "stark" && (
        <path
          d="M21 38L26 22L32 27L38 22L43 38L32 45L21 38Z"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {houseId === "lannister" && (
        <path
          d="M22 39L24 24L32 29L40 24L42 39H22ZM27 20L32 16L37 20"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {houseId === "targaryen" && (
        <path
          d="M32 18C25 22 22 29 24 37C27 33 30 33 32 44C34 33 37 33 40 37C42 29 39 22 32 18Z"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {houseId === "baratheon" && (
        <path
          d="M22 20L27 28M42 20L37 28M26 28H38L36 42H28L26 28Z"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {houseId === "greyjoy" && (
        <path
          d="M32 18C27 18 24 22 24 27C24 31 27 34 32 34C37 34 40 31 40 27C40 22 37 18 32 18ZM25 34L21 43M32 34V45M39 34L43 43"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
      {houseId === "tyrell" && (
        <path
          d="M32 19C26 19 22 23 22 29C22 35 26 39 32 39C38 39 42 35 42 29C42 23 38 19 32 19ZM32 39V46M27 29H37"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
      {houseId === "martell" && (
        <path
          d="M32 17V47M22 32C22 26.5 26.5 22 32 22C37.5 22 42 26.5 42 32C42 37.5 37.5 42 32 42C26.5 42 22 37.5 22 32Z"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
      {houseId === "bolton" && (
        <path
          d="M23 20L41 44M41 20L23 44M32 18V46"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
      {houseId === "nights-watch" && (
        <path
          d="M32 17C26 22 24 30 27 38L32 45L37 38C40 30 38 22 32 17ZM24 28L32 31L40 28"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {houseId === "independent" && (
        <path
          d="M32 18V45M26 24H38M28 45H36"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
