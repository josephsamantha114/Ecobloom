import { useEffect, useRef, useState } from "react";
import "./RecyclingQuiz.css";
import { Link } from "react-router-dom";

interface Question {
  id: number;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    prompt: "What are the three R's of waste reduction?",
    options: [
      "Reduce, reuse, recycle",
      "Recycle, recycle, recycle",
      "Ready, rapid, recycle",
      "Rinse, repair, replace",
    ],
    answer: 0,
    explanation:
      "They work in order: use less first, reuse what you can, and recycle what is left.",
  },
  {
    id: 2,
    prompt: "Which of these is a benefit of recycling?",
    options: [
      "It conserves natural resources",
      "It keeps waste out of landfills",
      "It saves energy",
      "All of the above",
    ],
    answer: 3,
    explanation:
      "Recycling reduces the need to extract timber, water, and minerals, diverts waste from landfills and incinerators, and saves energy. Recycling 10 plastic bottles saves enough energy to power a laptop for more than 25 hours.",
  },
  {
    id: 3,
    prompt: "How much of an aluminum can can be recycled?",
    options: [
      "About 20%",
      "About half",
      "All of it",
      "None. Aluminum can't be recycled",
    ],
    answer: 2,
    explanation:
      "Aluminum can be recycled over and over, so an old can can become a new one.",
  },
  {
    id: 4,
    prompt: "Your clothes no longer fit. What is the best thing to do with them?",
    options: [
      "Throw them in the trash",
      "Put them in the plastic recycling bin",
      "Donate them or drop them at a clothing collection point",
      "Keep them at the back of the closet",
    ],
    answer: 2,
    explanation:
      "Donating gives clothes a second life. Loose clothes in a recycling bin can wrap around sorting machines and shut them down.",
  },
  {
    id: 5,
    prompt:
      "Putting your recyclables in a plastic bag keeps the bin tidy, so it is the right way to recycle.",
    options: ["True", "False"],
    answer: 1,
    explanation:
      "Sorting facilities don't open bags, so bagged recyclables can end up in the trash. Keep your items loose in the bin.",
  },
  {
    id: 6,
    prompt: "Where should plastic bags and plastic film go?",
    options: [
      "Loose in the recycling bin",
      "Rinsed and mixed in with the bottles",
      "To a store drop-off point if one is available, otherwise general waste",
      "In the food waste bin",
    ],
    answer: 2,
    explanation:
      "Bags and film can jam sorting equipment, so they stay out of the bin. Many grocery stores collect clean, dry bags and film.",
  },
  {
    id: 7,
    prompt:
      "If a plastic item has a recycling symbol and a number, you can always put it in your recycling bin.",
    options: ["True", "False"],
    answer: 1,
    explanation:
      "The number only tells you which type of plastic it is, and a recyclable label is not a guarantee. When in doubt, check your local rules.",
  },
  {
    id: 8,
    prompt: "Can you recycle a pizza box with grease stains?",
    options: [
      "No, grease ruins the whole box",
      "Yes, as long as there is no food left inside",
      "Only the clean lid",
      "Only after washing it",
    ],
    answer: 1,
    explanation:
      "Many programs accept the whole box once the leftover food is removed. Check your local rules to be sure.",
  },
  {
    id: 9,
    prompt: "Why is black plastic usually left out of recycling?",
    options: [
      "It always contains harmful chemicals",
      "Sorting machines can't detect it",
      "It is too heavy to move",
      "It is always dirty",
    ],
    answer: 1,
    explanation:
      "Optical sorters identify plastic using reflected light. The carbon in black plastic absorbs that light, so the machines can't see it and it ends up as waste.",
  },
  {
    id: 10,
    prompt: "Biodegradable and compostable plastics belong in the recycling bin.",
    options: ["True", "False"],
    answer: 1,
    explanation:
      "They are not designed to be recycled. Compostable plastics need an industrial composting facility, and if you don't have access to one, they go in general waste.",
  },
  {
    id: 11,
    prompt: "Why do frozen food boxes usually go in general waste?",
    options: [
      "They are too cold to process",
      "A plastic or wax coating keeps out moisture but interferes with paper recycling",
      "They are made of foam",
      "They are always greasy",
    ],
    answer: 1,
    explanation:
      "The coating makes the box stronger, but it gets in the way at paper mills. Wax boxes are on the general waste list in the guide.",
  },
  {
    id: 12,
    prompt: "Which common party items go in general waste?",
    options: [
      "Single-use plastic utensils",
      "Single-use plates and napkins",
      "Single-use tablecloths",
      "All of the above",
    ],
    answer: 3,
    explanation:
      "None of them are recyclable. Reusable plates, cloth napkins, and washable tablecloths avoid the waste altogether.",
  },
];

const TOTAL = QUESTIONS.length;

function verdict(score: number) {
  const share = score / TOTAL;
  if (share >= 0.85) return "You know your bins. Sorting comes naturally to you.";
  if (share >= 0.6) return "Nicely done. A few details are worth a second look.";
  return "A good start. Review the guide and try again.";
}

export default function RecyclingQuiz() {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const q = QUESTIONS[index];
  const isLast = index === TOTAL - 1;
  const isCorrect = choice === q.answer;

  useEffect(() => {
    if (index === 0 && !finished) return;
    headingRef.current?.focus();
  }, [index, finished]);

  const check = () => {
    if (choice === null) return;
    setChecked(true);
    if (choice === q.answer) {
      setScore((s) => s + 1);
    } else {
      setMissed((m) => [...m, q.id]);
    }
  };

  const next = () => {
    if (isLast) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setChoice(null);
    setChecked(false);
  };

  const restart = () => {
    setIndex(0);
    setChoice(null);
    setChecked(false);
    setScore(0);
    setMissed([]);
    setFinished(false);
  };

  return (
    <main className="quiz-page">
      <section className="qz-hero">
        <div className="qz-hero-inner">
          <h1>
            How well do you sort?
            <br />
            <em>Find out in {TOTAL} questions.</em>
          </h1>
          <p className="qz-lede">
            Pick an answer, check it, and see why. Recycling rules vary by
            area, so use this quiz to learn the habits and check your local
            guidelines for the details.
          </p>
        </div>
      </section>

      <section className="qz-stage" aria-label="Recycling quiz">
        {!finished ? (
          <div className="qz-card">
            <div className="qz-meta">
              <span>
                Question {index + 1} of {TOTAL}
              </span>
              <span>Score: {score}</span>
            </div>

            <div className="qz-progress" aria-hidden="true">
              <div
                className="qz-progress-fill"
                style={{ width: (index / TOTAL) * 100 + "%" }}
              />
            </div>

            <h2 id="qz-prompt" className="qz-prompt" ref={headingRef} tabIndex={-1}>
              {q.prompt}
            </h2>

            <fieldset className="qz-options" aria-labelledby="qz-prompt">
              {q.options.map((option, i) => {
                const state = checked
                  ? i === q.answer
                    ? " correct"
                    : i === choice
                    ? " wrong"
                    : ""
                  : "";
                return (
                  <label
                    key={q.id + "-" + i}
                    className={
                      "qz-option" + (choice === i ? " selected" : "") + state
                    }
                  >
                    <input
                      type="radio"
                      name={"question-" + q.id}
                      value={i}
                      checked={choice === i}
                      disabled={checked}
                      onChange={() => setChoice(i)}
                    />
                    <span className="qz-option-text">{option}</span>
                    {checked && i === q.answer && (
                      <span className="qz-flag">Correct answer</span>
                    )}
                    {checked && i === choice && i !== q.answer && (
                      <span className="qz-flag">Your answer</span>
                    )}
                  </label>
                );
              })}
            </fieldset>

            <div className="qz-feedback" aria-live="polite">
              {checked && (
                <div className={"qz-explain " + (isCorrect ? "right" : "wrong")}>
                  <strong>{isCorrect ? "Correct." : "Not quite."}</strong>{" "}
                  {q.explanation}
                </div>
              )}
            </div>

            <button
              type="button"
              className="qz-pill"
              disabled={!checked && choice === null}
              onClick={checked ? next : check}
            >
              {!checked ? "Check answer" : isLast ? "See my score" : "Next question"}
            </button>
          </div>
        ) : (
          <div className="qz-card qz-final">
            <h2 className="qz-score" ref={headingRef} tabIndex={-1}>
              You scored {score} out of {TOTAL}
            </h2>
            <p className="qz-verdict">{verdict(score)}</p>

            {missed.length > 0 && (
              <div className="qz-review">
                <h3>Worth another look</h3>
                <ul>
                  {missed.map((id) => {
                    const m = QUESTIONS.find((x) => x.id === id);
                    if (!m) return null;
                    return (
                      <li key={id}>
                        <span>{m.prompt}</span>
                        <strong>{m.options[m.answer]}</strong>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            <div className="qz-actions">
              <button type="button" className="qz-pill" onClick={restart}>
                Retake the quiz
              </button>
             <Link to="/recycling" className="qz-link">
               Review the recycling guide
             </Link>
              <Link to="/ideas" className="qz-link">
                Explore upcycling ideas
              </Link>
            </div>
          </div>
        )}
      </section>

    </main>
  );
}
