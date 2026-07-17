"use client";

import { useEffect, useMemo, useState } from "react";

const CODING_TIPS = [
  "Validate data on both the client and server.",
  "Never trust values coming from the browser.",
  "Use meaningful variable names.",
  "Keep controllers thin and business logic inside services.",
  "Use parameterized queries to prevent SQL injection.",
  "Handle loading, success, and error states separately.",
  "Small reusable components are easier to test.",
  "Avoid storing sensitive information in localStorage.",
  "Always add a unique key when rendering a list.",
  "Test failure cases, not only successful cases.",
];

const TERMINAL_MESSAGES = [
  "deploying...",
  "npm run dev",
  "fixing bugs",
  "git push",
  "tests passed",
];

type MascotDirection = "left" | "right";

interface MascotPosition {
  x: number;
  y: number;
  rotation: number;
}

export default function Mascot() {
  const [position, setPosition] = useState<MascotPosition>({
    x: 78,
    y: 10,
    rotation: -4,
  });

  const [direction, setDirection] =
    useState<MascotDirection>("left");

  const [isCaught, setIsCaught] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  const [terminalMessage, setTerminalMessage] = useState(
    TERMINAL_MESSAGES[0]
  );

  const [nudge, setNudge] = useState({ x: 0, y: 0 });

  const initialTipIndex = useMemo(
    () => Math.floor(Math.random() * CODING_TIPS.length),
    []
  );

  const [tip, setTip] = useState(
    CODING_TIPS[initialTipIndex]
  );

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    let messageIndex = 0;

    const interval = window.setInterval(() => {
      messageIndex =
        (messageIndex + 1) % TERMINAL_MESSAGES.length;

      setTerminalMessage(
        TERMINAL_MESSAGES[messageIndex]
      );
    }, 2200);

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    function handlePointerNudge(event: PointerEvent) {
      const nudgeRangeX = 16;
      const nudgeRangeY = 10;

      const xRatio = event.clientX / window.innerWidth - 0.5;
      const yRatio = event.clientY / window.innerHeight - 0.5;

      setNudge({
        x: xRatio * nudgeRangeX * 2,
        y: yRatio * nudgeRangeY * 2,
      });
    }

    window.addEventListener("pointermove", handlePointerNudge, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", handlePointerNudge);
    };
  }, []);

  useEffect(() => {
    function updateMascotPosition() {
      const scrollableHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const scrollProgress =
        scrollableHeight > 0
          ? window.scrollY / scrollableHeight
          : 0;

      const movementCycle = scrollProgress * 4;
      const cyclePosition = movementCycle % 2;

      let horizontalPosition: number;

      if (cyclePosition <= 1) {
        horizontalPosition =
          82 - cyclePosition * 68;

        setDirection("left");
      } else {
        horizontalPosition =
          14 + (cyclePosition - 1) * 68;

        setDirection("right");
      }

      const verticalPosition =
        53 +
        Math.sin(
          scrollProgress * Math.PI * 8
        ) *
          15;

      const rotation =
        Math.sin(
          scrollProgress * Math.PI * 10
        ) *
        8;

      setPosition({
        x: horizontalPosition,
        y: verticalPosition,
        rotation,
      });

      const currentSection = Math.floor(
        scrollProgress * 10
      );

      setIsHidden(
        currentSection === 2 ||
          currentSection === 6
      );
    }

    updateMascotPosition();

    window.addEventListener(
      "scroll",
      updateMascotPosition,
      {
        passive: true,
      }
    );

    window.addEventListener(
      "resize",
      updateMascotPosition
    );

    return () => {
      window.removeEventListener(
        "scroll",
        updateMascotPosition
      );

      window.removeEventListener(
        "resize",
        updateMascotPosition
      );
    };
  }, []);

  useEffect(() => {
    if (!showTip) return;

    const timer = window.setTimeout(() => {
      setShowTip(false);
    }, 5000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [showTip, tip]);

  function showRandomTip() {
    let nextTip = tip;

    while (
      nextTip === tip &&
      CODING_TIPS.length > 1
    ) {
      const randomIndex = Math.floor(
        Math.random() * CODING_TIPS.length
      );

      nextTip = CODING_TIPS[randomIndex];
    }

    setTip(nextTip);
    setShowTip(true);
  }

  if (!hasMounted) {
    return null;
  }

  return (
    <div
      className={[
        "bug-mascot-container",
        isCaught ? "bug-is-caught" : "",
        isHidden ? "bug-is-hiding" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: `
          translate(calc(-50% + ${nudge.x}px), calc(-50% + ${nudge.y}px))
          rotate(${position.rotation}deg)
        `,
        transition:
          "left 0.2s linear, top 0.2s linear, transform 0.4s ease-out, opacity 0.3s ease",
      }}
    >
      {showTip && (
        <div
          className="bug-tip"
          role="status"
          aria-live="polite"
        >
          <button
            type="button"
            className="bug-tip-close"
            onClick={(event) => {
              event.stopPropagation();
              setShowTip(false);
            }}
            aria-label="Close coding tip"
          >
            ×
          </button>

          <span className="bug-tip-label">
            CODING TIP
          </span>

          <p>{tip}</p>

          <span
            className="bug-tip-arrow"
            aria-hidden="true"
          />
        </div>
      )}

      {isCaught && (
        <div
          className="bug-caught-message"
          aria-hidden="true"
        >
          Bug caught!
        </div>
      )}

      {isHidden && (
        <div
          className="bug-hiding-message"
          aria-hidden="true"
        >
          shhh...
        </div>
      )}

      <button
        type="button"
        className="bug-mascot-button"
        onClick={showRandomTip}
        onMouseEnter={() => setIsCaught(true)}
        onMouseLeave={() => setIsCaught(false)}
        onFocus={() => setIsCaught(true)}
        onBlur={() => setIsCaught(false)}
        aria-label="Click the laptop mascot for a coding tip"
        title="Catch me or click for a coding tip!"
      >
        <svg
          className={`
            bug-mascot-svg
            bug-facing-${direction}
          `}
          viewBox="0 0 260 210"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Ground shadow */}

          <ellipse
            className="laptop-shadow"
            cx="130"
            cy="192"
            rx="75"
            ry="11"
            fill="rgba(22, 36, 29, 0.16)"
          />

          {/* Walking legs */}

          <g
            fill="none"
            stroke="#16241D"
            strokeWidth="7"
            strokeLinecap="round"
          >
            <path
              className="bug-leg bug-leg-one"
              d="M90 166 C75 175 67 184 58 194"
            />

            <path
              className="bug-leg bug-leg-two"
              d="M109 169 C99 181 97 190 96 199"
            />

            <path
              className="bug-leg bug-leg-three"
              d="M151 169 C161 181 163 190 164 199"
            />

            <path
              className="bug-leg bug-leg-four"
              d="M170 166 C185 175 193 184 202 194"
            />
          </g>

          {/* Laptop screen body */}

          <rect
            x="51"
            y="31"
            width="158"
            height="126"
            rx="15"
            fill="#FFC93C"
            stroke="#16241D"
            strokeWidth="7"
          />

          {/* Terminal screen */}

          <rect
            x="65"
            y="47"
            width="130"
            height="94"
            rx="8"
            fill="#15231C"
            stroke="#16241D"
            strokeWidth="4"
          />

          {/* Webcam */}

          <circle
            cx="130"
            cy="39"
            r="3.5"
            fill="#16241D"
          />

          {/* Terminal header */}

          <path
            d="
              M73 47
              H187
              Q195 47 195 55
              V64
              H65
              V55
              Q65 47 73 47
              Z
            "
            fill="#4EA8DE"
          />

          <circle
            cx="76"
            cy="55.5"
            r="3.3"
            fill="#FF6B4A"
          />

          <circle
            cx="87"
            cy="55.5"
            r="3.3"
            fill="#FFC93C"
          />

          <circle
            cx="98"
            cy="55.5"
            r="3.3"
            fill="#7FD8A6"
          />

          {/* Terminal content */}

          <g
            className="laptop-terminal-text"
            fill="#7FD8A6"
            fontFamily="monospace"
            fontWeight="700"
          >
            <text
              x="75"
              y="84"
              fontSize="10"
            >
              {`> ${terminalMessage}`}
            </text>

            <text
              x="75"
              y="103"
              fontSize="9"
            >
              scanning code...
            </text>

            <text
              x="75"
              y="120"
              fontSize="9"
            >
              bugs found: 3
            </text>

            <rect
              className="terminal-cursor"
              x="75"
              y="128"
              width="7"
              height="3"
              rx="1"
              fill="#7FD8A6"
            />
          </g>

          {/* Laptop eyes */}

          <g className="laptop-face">
            <circle
              cx="118"
              cy="76"
              r="5"
              fill="#FFF9F0"
            />

            <circle
              cx="141"
              cy="76"
              r="5"
              fill="#FFF9F0"
            />

            <circle
              className="bug-pupil"
              cx="119.5"
              cy="77"
              r="2"
              fill="#16241D"
            />

            <circle
              className="bug-pupil"
              cx="142.5"
              cy="77"
              r="2"
              fill="#16241D"
            />
          </g>

          {/* Laptop base */}

          <path
            d="
              M42 154
              H218
              L205 178
              H55
              Z
            "
            fill="#4EA8DE"
            stroke="#16241D"
            strokeWidth="7"
            strokeLinejoin="round"
          />

          {/* Keyboard */}

          <rect
            x="91"
            y="160"
            width="78"
            height="8"
            rx="3"
            fill="#FFF9F0"
            stroke="#16241D"
            strokeWidth="3"
          />

          {/* Keyboard lines */}

          <g
            stroke="#16241D"
            strokeWidth="1.5"
            opacity="0.65"
          >
            <path d="M100 162 V167" />
            <path d="M110 162 V167" />
            <path d="M120 162 V167" />
            <path d="M130 162 V167" />
            <path d="M140 162 V167" />
            <path d="M150 162 V167" />
            <path d="M160 162 V167" />
          </g>

          {/* Trackpad */}

          <rect
            x="115"
            y="171"
            width="30"
            height="5"
            rx="2"
            fill="#7FD8A6"
            stroke="#16241D"
            strokeWidth="2"
          />

          {/* Left bug */}

          <g className="tiny-bug tiny-bug-left">
            <ellipse
              cx="48"
              cy="94"
              rx="12"
              ry="10"
              fill="#FF6B4A"
              stroke="#16241D"
              strokeWidth="4"
            />

            <circle
              cx="42"
              cy="89"
              r="3"
              fill="#FFF9F0"
            />

            <circle
              cx="50"
              cy="89"
              r="3"
              fill="#FFF9F0"
            />

            <circle
              cx="43"
              cy="89"
              r="1.2"
              fill="#16241D"
            />

            <circle
              cx="51"
              cy="89"
              r="1.2"
              fill="#16241D"
            />

            <path
              d="
                M37 96 L27 102
                M39 101 L31 110
                M57 96 L67 102
                M55 101 L63 110
              "
              stroke="#16241D"
              strokeWidth="3"
              strokeLinecap="round"
            />

            <path
              d="
                M42 82 L37 75
                M51 82 L57 75
              "
              stroke="#16241D"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>

          {/* Right bug */}

          <g className="tiny-bug tiny-bug-right">
            <ellipse
              cx="211"
              cy="126"
              rx="11"
              ry="9"
              fill="#FF8FB1"
              stroke="#16241D"
              strokeWidth="4"
            />

            <circle
              cx="207"
              cy="122"
              r="2.8"
              fill="#FFF9F0"
            />

            <circle
              cx="214"
              cy="122"
              r="2.8"
              fill="#FFF9F0"
            />

            <circle
              cx="208"
              cy="122"
              r="1.1"
              fill="#16241D"
            />

            <circle
              cx="215"
              cy="122"
              r="1.1"
              fill="#16241D"
            />

            <path
              d="
                M202 128 L193 134
                M204 133 L197 141
                M220 128 L229 134
                M218 133 L225 141
              "
              stroke="#16241D"
              strokeWidth="3"
              strokeLinecap="round"
            />

            <path
              d="
                M207 116 L202 109
                M215 116 L220 109
              "
              stroke="#16241D"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>

          {/* Top bug */}

          <g className="tiny-bug tiny-bug-top">
            <ellipse
              cx="167"
              cy="31"
              rx="10"
              ry="8"
              fill="#7FD8A6"
              stroke="#16241D"
              strokeWidth="3"
            />

            <circle
              cx="164"
              cy="28"
              r="2.2"
              fill="#FFF9F0"
            />

            <circle
              cx="170"
              cy="28"
              r="2.2"
              fill="#FFF9F0"
            />

            <circle
              cx="164.5"
              cy="28"
              r="0.9"
              fill="#16241D"
            />

            <circle
              cx="170.5"
              cy="28"
              r="0.9"
              fill="#16241D"
            />

            <path
              d="
                M159 32 L152 37
                M161 36 L156 42
                M175 32 L182 37
                M173 36 L178 42
              "
              stroke="#16241D"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            <path
              d="
                M163 23 L159 18
                M171 23 L175 18
              "
              stroke="#16241D"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </button>
    </div>
  );
}