import { useState, useEffect } from 'react';

/**
 * Custom hook for infinite looping typewriter effect.
 * @param {string[]} words - Array of words to cycle through
 * @param {Object} options - Timing configuration
 * @param {number} [options.typeSpeed=90] - Typing speed per character (ms)
 * @param {number} [options.deleteSpeed=50] - Deleting speed per character (ms)
 * @param {number} [options.pauseAfter=1500] - Pause after word is fully typed (ms)
 * @param {number} [options.pauseBefore=400] - Pause before next word starts (ms)
 * @returns {{ currentText: string, isDeleting: boolean, wordIndex: number }}
 */
export function useTypewriter(
  words = ['HIMAFORTIC'],
  {
    typeSpeed = 90,
    deleteSpeed = 50,
    pauseAfter = 1500,
    pauseBefore = 400,
  } = {}
) {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

  const [currentText, setCurrentText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || !words || words.length === 0) return;

    const currentWord = words[wordIndex % words.length];
    let timerId;

    if (!isDeleting) {
      if (currentText.length < currentWord.length) {
        timerId = setTimeout(() => {
          setCurrentText(currentWord.slice(0, currentText.length + 1));
        }, typeSpeed);
      } else {
        timerId = setTimeout(() => {
          setIsDeleting(true);
        }, pauseAfter);
      }
    } else if (currentText.length > 0) {
      timerId = setTimeout(() => {
        setCurrentText(currentWord.slice(0, currentText.length - 1));
      }, deleteSpeed);
    } else {
      timerId = setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }, pauseBefore);
    }

    return () => {
      clearTimeout(timerId);
    };
  }, [
    prefersReducedMotion,
    currentText,
    isDeleting,
    wordIndex,
    words,
    typeSpeed,
    deleteSpeed,
    pauseAfter,
    pauseBefore,
  ]);

  return {
    currentText: prefersReducedMotion ? words[0] || 'HIMAFORTIC' : currentText,
    isDeleting,
    wordIndex,
  };
}
