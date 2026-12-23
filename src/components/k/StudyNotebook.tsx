import { useId } from "react";
export default function StudyNotebook() {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 620 508"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      className="setup-notebook"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={uid + "-rules"}
          width="11"
          height="29"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 28H11" stroke="#a8b9be" strokeWidth="1" />
        </pattern>
        <filter
          id={uid + "-shade"}
          x="-50%"
          y="-50%"
          width="200%"
          height="212%"
        >
          <feDropShadow dx="3" dy="15" stdDeviation="14" floodOpacity=".32" />
        </filter>
      </defs>
      <g transform="rotate(8 320 230)" filter={"url(#" + uid + "-shade)"}>
        <rect x="146" y="53" width="347" height="417" rx="14" fill="#1ab985" />
        <rect x="144" y="46" width="339" height="411" rx="10" fill="#bebead" />
        <rect x="141" y="40" width="338" height="412" rx="10" fill="#fff3cf" />
        <rect
          x="142"
          y="98"
          width="336"
          height="349"
          fill={"url(#" + uid + "-rules)"}
        />
        <path d="M186 40V452" stroke="#e58175" opacity=".7" />
        <circle cx="160" cy="68" r="6" fill="#433e34" />
        <path
          stroke="#142b39"
          strokeWidth="9"
          strokeLinecap="round"
          d="M160 68h-27"
        />
        <path
          stroke="#909b9d"
          strokeWidth="3"
          strokeLinecap="round"
          d="M159 66h-26"
        />
        <circle cx="160" cy="100" r="6" fill="#433e34" />
        <path
          stroke="#142b39"
          strokeWidth="9"
          strokeLinecap="round"
          d="M160 100h-27"
        />
        <path
          stroke="#909b9d"
          strokeWidth="3"
          strokeLinecap="round"
          d="M159 98h-26"
        />
        <circle cx="160" cy="132" r="6" fill="#433e34" />
        <path
          stroke="#142b39"
          strokeWidth="9"
          strokeLinecap="round"
          d="M160 132h-27"
        />
        <path
          stroke="#909b9d"
          strokeWidth="3"
          strokeLinecap="round"
          d="M159 130h-26"
        />
        <circle cx="160" cy="164" r="6" fill="#433e34" />
        <path
          stroke="#142b39"
          strokeWidth="9"
          strokeLinecap="round"
          d="M160 164h-27"
        />
        <path
          stroke="#909b9d"
          strokeWidth="3"
          strokeLinecap="round"
          d="M159 162h-26"
        />
        <circle cx="160" cy="196" r="6" fill="#433e34" />
        <path
          stroke="#142b39"
          strokeWidth="9"
          strokeLinecap="round"
          d="M160 196h-27"
        />
        <path
          stroke="#909b9d"
          strokeWidth="3"
          strokeLinecap="round"
          d="M159 194h-26"
        />
        <circle cx="160" cy="228" r="6" fill="#433e34" />
        <path
          stroke="#142b39"
          strokeWidth="9"
          strokeLinecap="round"
          d="M160 228h-27"
        />
        <path
          stroke="#909b9d"
          strokeWidth="3"
          strokeLinecap="round"
          d="M159 226h-26"
        />
        <circle cx="160" cy="260" r="6" fill="#433e34" />
        <path
          stroke="#142b39"
          strokeWidth="9"
          strokeLinecap="round"
          d="M160 260h-27"
        />
        <path
          stroke="#909b9d"
          strokeWidth="3"
          strokeLinecap="round"
          d="M159 258h-26"
        />
        <circle cx="160" cy="292" r="6" fill="#433e34" />
        <path
          stroke="#142b39"
          strokeWidth="9"
          strokeLinecap="round"
          d="M160 292h-27"
        />
        <path
          stroke="#909b9d"
          strokeWidth="3"
          strokeLinecap="round"
          d="M159 290h-26"
        />
        <circle cx="160" cy="324" r="6" fill="#433e34" />
        <path
          stroke="#142b39"
          strokeWidth="9"
          strokeLinecap="round"
          d="M160 324h-27"
        />
        <path
          stroke="#909b9d"
          strokeWidth="3"
          strokeLinecap="round"
          d="M159 322h-26"
        />
        <circle cx="160" cy="356" r="6" fill="#433e34" />
        <path
          stroke="#142b39"
          strokeWidth="9"
          strokeLinecap="round"
          d="M160 356h-27"
        />
        <path
          stroke="#909b9d"
          strokeWidth="3"
          strokeLinecap="round"
          d="M159 354h-26"
        />
        <circle cx="160" cy="388" r="6" fill="#433e34" />
        <path
          stroke="#142b39"
          strokeWidth="9"
          strokeLinecap="round"
          d="M160 388h-27"
        />
        <path
          stroke="#909b9d"
          strokeWidth="3"
          strokeLinecap="round"
          d="M159 386h-26"
        />
        <circle cx="160" cy="420" r="6" fill="#433e34" />
        <path
          stroke="#142b39"
          strokeWidth="9"
          strokeLinecap="round"
          d="M160 420h-27"
        />
        <path
          stroke="#909b9d"
          strokeWidth="3"
          strokeLinecap="round"
          d="M159 418h-26"
        />
        <g fill="#13334a" fontFamily="inherit" fontWeight="700" fontSize="24">
          <text x="193" y="93">
            Equivalent fractions
          </text>
          <text x="226" y="180" fontSize="48">
            1
          </text>
          <text x="219" y="237" fontSize="48">
            2
          </text>
          <text x="365" y="181" fontSize="48">
            2
          </text>
          <text x="362" y="237" fontSize="48">
            4
          </text>
        </g>
        <path
          d="M213 193l51 -3m24 -7h41m-40 17h39m28 -7l53 -4"
          stroke="#23335f"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M203 110Q314 94 453 103"
          stroke="#f8c643"
          strokeWidth="9"
          opacity=".72"
          className="scratch"
        />
        <g stroke="#203556" strokeWidth="3.8">
          <circle cx="246" cy="312" r="48" />
          <path d="M246 264a48 48 0 0 1 0 96Z" fill="#14BF96" />
          <circle cx="382" cy="312" r="48" />
          <path d="M382 264a48 48 0 0 1 0 96Z" fill="#14BF96" />
          <path d="M334 312h96" />
        </g>
        <path
          className="scratch"
          d="M253 399q56 22 118 -2m-13 -9l15 9 -11 16"
          stroke="#178f67"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
      <g className="buddy">
        <g
          transform="translate(51 251) rotate(-13 70 80)"
          strokeLinejoin="round"
        >
          <path
            d="M19 0h90l40 36v145q0 12 -11 5l-63 -44 -60 44q-15 9 -15 -5V18Q0 0 19 0Z"
            fill="#14BF96"
            stroke="#fbffed"
            strokeWidth="9"
          />
          <path d="M108 1v38h40" fill="#94ffe1" stroke="#fff" strokeWidth="6" />
          <g className="blink" fill="#12374b">
            <ellipse cx="47" cy="75" rx="10" ry="13" />
            <ellipse cx="103" cy="75" rx="10" ry="13" />
          </g>
          <path
            d="M49 106Q74 137 101 106"
            stroke="#12374b"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M23 99h14m79 0h13"
            stroke="#ffa98b"
            strokeWidth="9"
            strokeLinecap="round"
          />
        </g>
      </g>
      <g
        transform="translate(535 185) rotate(27)"
        stroke="#552f10"
        strokeWidth="2"
      >
        <path fill="#ffbe32" d="M0 0h36v211l-18 43L0 211Z" />
        <path d="M0 211l18 43 18-43Z" fill="#ffe0af" />
        <path d="M13 241l5 13 5-13Z" fill="#142b39" />
        <path d="M11 0v211" stroke="#fff199" strokeWidth="7" />
        <path d="M31 0v211" stroke="#f18b12" strokeWidth="6" />
        <rect width="36" height="33" y="-14" rx="6" fill="#fc8877" />
        <rect width="38" x="-1" y="12" height="21" fill="#b6d5d4" />
      </g>
      <g
        stroke="#c3ffed"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M23 176Q8 71 110 67m-21 -12 22 12 -21 13"
          strokeDasharray="7 11"
          className="dash"
        />
        <path d="M520 405l51 -35 24 73Z" />
        <path d="M555 392q8 10 0 26M103 213l-16 -16M80 226l-25 -9M443 481l11 19" />
      </g>
      <g className="twirl" fill="#ffd160">
        <path d="M68 93l8 27 26 7-26 7 -8 27 -8-27 -26-7 26-7ZM536 59l7 19 19 6-19 5-7 20-6-20-20-5 20-6Z" />
        <circle cx="592" cy="120" r="6" />
        <circle cx="435" cy="25" r="5" />
      </g>
    </svg>
  );
}
