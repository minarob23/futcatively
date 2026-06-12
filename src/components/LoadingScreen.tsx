'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WORDS = ['Design', 'Create', 'Inspire'];
const EASE = [0.4, 0, 0.2, 1] as const;

interface Props {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: Props) {
  const [wordIndex, setWordIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const calledRef = useRef(false);

  // Cycle words every 900ms, stop at last
  useEffect(() => {
    if (wordIndex >= WORDS.length - 1) return;
    const timer = setTimeout(() => {
      setWordIndex((i) => Math.min(i + 1, WORDS.length - 1));
    }, 900);
    return () => clearTimeout(timer);
  }, [wordIndex]);

  // Progress bar: 0→100 over 2.7s
  useEffect(() => {
    const duration = 2700;
    let start: number | null = null;
    let rafId: number;

    function step(timestamp: number) {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const val = Math.min((elapsed / duration) * 100, 100);
      setProgress(val);

      if (val < 100) {
        rafId = requestAnimationFrame(step);
      } else {
        if (!calledRef.current) {
          calledRef.current = true;
          setTimeout(() => {
            onCompleteRef.current();
          }, 400);
        }
      }
    }

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <motion.div
      className="loading-screen"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      {/* Brand name — Top Left */}
      <motion.div
        className="loading-label"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
      >
        Futcatively
      </motion.div>

      {/* Rotating Words — Center */}
      <div className="loading-words-center">
        <AnimatePresence mode="wait">
          <motion.span
            key={wordIndex}
            className="loading-word"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            {WORDS[wordIndex]}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Progress Bar — Bottom Edge */}
      <div className="loading-progress-track">
        <motion.div
          className="loading-progress-fill"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: progress / 100 }}
          transition={{ duration: 0.1, ease: 'linear' }}
        />
      </div>
    </motion.div>
  );
}
