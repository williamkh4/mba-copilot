'use client';

import { useEffect, useState } from 'react';

const PHRASES = [
  'Thinking it over…',
  'Weighing the evidence…',
  'Connecting the dots…',
  'Consulting the frameworks…',
  'Running the numbers…',
  'Preparing for the cold call…',
  'Drafting an answer…',
];

/** The bouncing dots with a changing line of text, shown while an answer is on its way. */
export default function ThinkingIndicator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % PHRASES.length), 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div role="status" className="flex items-center gap-3">
      {/* The dots keep their own wrapper: their delays count from its first child. */}
      <div className="flex gap-1.5" aria-hidden="true">
        <div className="w-2 h-2 bg-columbia-500 rounded-full loading-dot" />
        <div className="w-2 h-2 bg-columbia-500 rounded-full loading-dot" />
        <div className="w-2 h-2 bg-columbia-500 rounded-full loading-dot" />
      </div>
      <span className="text-sm italic text-slate-500">{PHRASES[index]}</span>
    </div>
  );
}
