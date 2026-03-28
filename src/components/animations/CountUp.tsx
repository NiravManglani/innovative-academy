'use client';

import { useEffect, useRef } from 'react';
import {
  useInView,
  useMotionValue,
  useTransform,
  animate,
  motion,
} from 'framer-motion';

interface CountUpProps {
  target: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

function formatNumber(value: number): string {
  return Math.round(value).toLocaleString('en-IN');
}

export default function CountUp({
  target,
  suffix = '',
  duration = 2,
  className = '',
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (v) => formatNumber(v));

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(motionValue, target, {
      duration,
      ease: [0.25, 0.4, 0.25, 1],
    });

    return () => controls.stop();
  }, [isInView, target, duration, motionValue]);

  return (
    <motion.span ref={ref} className={className}>
      {isInView ? (
        <>
          <motion.span>{rounded}</motion.span>
          {suffix}
        </>
      ) : (
        <>0{suffix}</>
      )}
    </motion.span>
  );
}
