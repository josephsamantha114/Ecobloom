
import { useState, useRef } from "react";
import "./EcoBloom.css";

interface Props {
  style?: React.CSSProperties;
  title?: string;
  bottle?: string;
  planter?: string;
  materials?: string;
  forest?: string;
}

export default function EcoBloom({
  style,
  title = "EcoBloom",
  bottle = "https://framerusercontent.com/assets/wsFQiVgL13zn11S7C0Fnxukrc.png",
  planter = "https://framerusercontent.com/assets/y748SFtmZQEVn2BKGHhhE4FEUU.png",
  materials = "https://framerusercontent.com/assets/bdkgz0WVLQme0aImE0FjUkwHn44.png",
  forest = "https://framerusercontent.com/assets/XWtce8EF7vko2btBGUhCkxHn7k.png"
}: Props) {

  const container = useRef<HTMLDivElement>(null);
  const [choice, setChoice] = useState(0);
  const [ideas, setIdeas] = useState(false);

  const tips = [
    [
      "Plastic bottle",
      "A little room to grow.",
      "Rinse a bottle, cut the lower third, and smooth the edge. Add drainage holes, a layer of pebbles, soil, and a small plant. Keep away from heat."
    ],
    [
      "Tin can",
      "From pantry to windowsill.",
      "Wash the can and cover any sharp edges. Make drainage holes in the base, add soil, and plant basil. Set it on a saucer in a sunny spot."
    ],
    [
      "Fabric scraps",
      "Carry a different story.",
      "Join clean fabric scraps into two panels. Stitch the sides and bottom, hem the opening, and add sturdy handles. Reinforce every handle seam."
    ],
    [
      "Glass jar",
      "Keep the good things.",
      "Wash and thoroughly dry an intact jar. Use it to store dry grains, buttons, or pencils. Label it and keep it somewhere you’ll see and reuse it."
    ]
  ];

  const go = (index: number) => {
    const sections =
      container.current?.querySelectorAll(".bloom-scene");

    sections?.[index]?.scrollIntoView({
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ? "instant" : "smooth",
      block: "start"
    });
  };

  const footer = (index: number) => (
    <footer className="bloom-footer">
      <div className="bloom-credit">
        {index === 6
          ? "For a world that wastes less"
          : "Scroll to unfold the story"}
        <br />
        <span>SDG 12 · Responsible consumption</span>
      </div>

      <div className="bloom-dots">
        {Array.from({ length: 7 }, (_, i) => (
          <button
            key={i}
            className={i === index ? "active" : ""}
            aria-label={`Go to scene ${i + 1}`}
            aria-current={i === index ? "step" : undefined}
            onClick={() => go(i)}
          />
        ))}
      </div>

      <button
        className="bloom-next"
        onClick={() => go(index === 6 ? 0 : index + 1)}
      >
        {index === 6 ? "Back to the beginning ↑" : "Continue ↓"}
      </button>
    </footer>
  );

  const masthead = (
    <header className="bloom-masthead">
      <span>{title}</span>
      <small>
        The second life of things
        <br />
        An unfolding story
      </small>
    </header>
  );

  return (
    <div
      ref={container}
      className="bloom-scroll"
      style={style}
      tabIndex={0}
      aria-label="EcoBloom storytelling"
    >

      {/* SCENE 1 — THE OBJECT */}

      <section
        className="bloom-scene scene-one"
        style={{ backgroundImage: `url("${bottle}")` }}
      >
        <div className="bloom-overlay" />

        {masthead}

        <div className="bloom-content">
          <h1>
            Every object
            <br />
            has a <em>story.</em>
          </h1>

          <p>
            Nothing ends.
            <br />
            Everything becomes.
          </p>
        </div>

        {footer(0)}
      </section>


      {/* SCENE 2 — THE QUESTION */}

      <section className="bloom-scene scene-two">

        {masthead}

        <div className="bloom-split">

          <div className="bloom-text">
            <h2>
              What if this
              <br />
              <em>wasn’t the end?</em>
            </h2>

            <p>
              Not worthless.
              <br />
              Just waiting to be seen differently.
            </p>
          </div>

          <img
            className="bloom-bottle"
            src={bottle}
            alt="A discarded plastic bottle"
          />

        </div>

        {footer(1)}
      </section>


      {/* SCENE 3 — THE SECOND LIFE */}

      <section className="bloom-scene scene-three">

        {masthead}

        <div className="bloom-split">

          <div className="bloom-text">
            <h2>
              One object.
              <br />
              Another purpose.
              <br />
              <em>A second life.</em>
            </h2>

            <p>
              Same material. A different future.
            </p>
          </div>

          <img
            className="bloom-planter"
            src={planter}
            alt="Plastic bottle reused as a living planter"
          />

        </div>

        {footer(2)}
      </section>


      {/* SCENE 4 — THE POSSIBILITIES */}

      <section className="bloom-scene scene-four">

        {masthead}

        <div className="bloom-materials-content">

          <h2>
            Waste is not
            <br />
            <em>the end of the story.</em>
          </h2>

          <img
            className="bloom-materials"
            src={materials}
            alt="Tin can, fabric scraps and glass jar reused creatively"
          />

          <div className="bloom-material-labels">
            <span>Tin can → Herb garden</span>
            <span>Scraps → Daily companion</span>
            <span>Jar → Keeper of things</span>
          </div>

        </div>

        {footer(3)}
      </section>


      {/* SCENE 5 — CIRCULAR ECONOMY */}

      <section className="bloom-scene scene-five">

        {masthead}

        <div className="bloom-split">

          <div className="bloom-text">
            <h2>
              Less of a line.
              <br />
              <em>More of a circle.</em>
            </h2>

            <p>
              Use thoughtfully. Reuse creatively.
              <br />
              Repair with care. Recycle responsibly.
            </p>
          </div>

          <div className="bloom-ring">

            <svg viewBox="0 0 360 360">
              <circle
                cx="180"
                cy="180"
                r="145"
                fill="none"
                stroke="#C5F277"
                strokeWidth="1.5"
              />
            </svg>

            <span className="ring-use">Use</span>
            <span className="ring-reuse">Reuse</span>
            <span className="ring-repair">Repair</span>
            <span className="ring-recycle">Recycle</span>

          </div>

        </div>

        {footer(4)}
      </section>


      {/* SCENE 6 — YOUR ROLE */}

      <section className="bloom-scene scene-six">

        {masthead}

        <div className="bloom-role">

          <h2>
            The next chapter
            <br />
            <em>belongs to you.</em>
          </h2>

          <div className="bloom-chooser">

            <div>

              <p>
                Start with what’s already in your hands.
              </p>

              <div className="bloom-choices">

                {tips.map((tip, i) => (
                  <button
                    key={tip[0]}
                    className={choice === i ? "selected" : ""}
                    aria-pressed={choice === i}
                    onClick={() => setChoice(i)}
                  >
                    {tip[0]}
                  </button>
                ))}

              </div>

              <button
                className="bloom-text-button"
                aria-expanded={ideas}
                onClick={() => setIdeas(!ideas)}
              >
                {ideas
                  ? "Close field notes"
                  : "Explore upcycling ideas"}
              </button>

              {ideas && (
                <p className="bloom-notes">
                  Gather your materials. Work carefully.
                  Start small, and share the idea with
                  someone nearby.
                </p>
              )}

            </div>

            <div className="bloom-tip" aria-live="polite">
              <h3>{tips[choice][1]}</h3>
              <p>{tips[choice][2]}</p>
            </div>

          </div>

        </div>

        {footer(5)}
      </section>


      {/* SCENE 7 — FINAL MESSAGE */}

      <section
        className="bloom-scene scene-seven"
        style={{ backgroundImage: `url("${forest}")` }}
      >

        <div className="bloom-overlay" />

        {masthead}

        <div className="bloom-final">

          <h2>
            Small Actions.
            <br />
            <em>Big Impact.</em>
          </h2>

          <button
            className="bloom-pill"
            onClick={() => go(5)}
          >
            Begin Your Journey
          </button>

        </div>

        {footer(6)}
      </section>

    </div>
  );
}
