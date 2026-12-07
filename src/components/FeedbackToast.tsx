import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { FontEntry } from "@/lib/fontsCatalog";
import "./FeedbackToast.css";

interface FeedbackToastProps {
  visible: boolean;
  correct: boolean;
  font: FontEntry;
  onSkip: () => void;
}

const specimenCues = {
  serif: "Compare how the strokes thicken and thin in “a” and “g”, then look at how the serifs join the stems of “H”.",
  "sans-serif": "Look at the opening in “e” and whether the lowercase “a” is single- or double-storey.",
  display: "Compare the terminals of “a” and “r” and the silhouette of the capital “R”.",
  handwriting: "Look at how “r” ends and whether “n” and “o” join or stand alone.",
  monospace: "“i” and “M” have equal advance widths. Look at the strokes around the narrow “i” that fill that space.",
} satisfies Record<FontEntry["category"], string>;

export function FeedbackToast({ visible, correct, font, onSkip }: FeedbackToastProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reveal = visible && !correct;

  useEffect(() => {
    const element = dialog.current;
    if (reveal && element && !element.open) element.showModal();
    if (!reveal && element?.open) element.close();
  }, [reveal]);

  return (
    <>
      <AnimatePresence>
        {visible && correct && (
          <motion.button
            type="button"
            className="feedback feedback--correct"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onSkip}
          >
            <span className="feedback__label">Correct</span>
          </motion.button>
        )}
      </AnimatePresence>

      <dialog
        ref={dialog}
        className="answer-reveal"
        aria-labelledby="answer-family"
        onCancel={(event) => {
          event.preventDefault();
          onSkip();
        }}
      >
        {reveal && (
          <>
            <p>The answer was</p>
            <h2 id="answer-family" tabIndex={-1} autoFocus>{font.family}</h2>
            <p>{specimenCues[font.category]}</p>
            <a href="#answer-specimen">Jump to the type specimen</a>
            <figure id="answer-specimen" tabIndex={-1} aria-label={font.family + " type specimen"}>
              <div style={{ fontFamily: font.family }}>Haeg Rrno iM<br />The quick brown fox</div>
            </figure>
            <button type="button" className="answer-reveal__next" onClick={onSkip}>Next round ↗</button>
          </>
        )}
      </dialog>
    </>
  );
}
