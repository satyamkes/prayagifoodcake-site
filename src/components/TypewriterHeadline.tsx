"use client";

import { useEffect, useState } from "react";

interface TypewriterHeadlineProps {
  phrases: readonly string[];
}

export function TypewriterHeadline({ phrases }: TypewriterHeadlineProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(() => phrases[0]?.length || 0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Reset cleanly when language changes the phrases array
  useEffect(() => {
    setPhraseIndex(0);
    setCharCount(phrases[0]?.length || 0);
    setIsDeleting(false);
  }, [phrases]);

  useEffect(() => {
    if (reducedMotion || phrases.length === 0) return;

    const currentPhrase = phrases[phraseIndex % phrases.length] || "";
    let delay = isDeleting ? 34 : 68;

    if (!isDeleting && charCount === currentPhrase.length) {
      delay = 1800;
    } else if (isDeleting && charCount === 0) {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charCount < currentPhrase.length) {
          setCharCount((c) => c + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (charCount > 0) {
          setCharCount((c) => c - 1);
        } else {
          setIsDeleting(false);
          setPhraseIndex((idx) => (idx + 1) % phrases.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, phraseIndex, phrases, reducedMotion]);

  if (phrases.length === 0) return null;

  const activePhrase = phrases[phraseIndex % phrases.length] || "";
  const visibleText = reducedMotion
    ? phrases[0]
    : activePhrase.slice(0, charCount);

  return (
    <span className="inline-block min-h-[2.6em] sm:min-h-[2.5em]">
      <span>{visibleText}</span>
      {!reducedMotion && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-[0.9em] w-[3px] animate-pulse bg-terracotta align-middle dark:bg-gold"
        />
      )}
    </span>
  );
}
