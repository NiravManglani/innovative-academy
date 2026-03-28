'use client';

import { useEffect, useState } from 'react';

/**
 * 3D rotating cube preloader
 * - CSS 3D cube using preserve-3d + perspective
 * - 6 faces, each showing a letter: I N N O V A
 * - Cube rotates smoothly on Y and X axes
 * - After 2s: cube scales down + fades, overlay slides away
 * - Only on first visit (sessionStorage check)
 * - Locks body scroll during animation
 * - Uses pure CSS animations (no GSAP needed)
 * - Teal color scheme: cube faces have teal borders, dark bg
 */

const CUBE_LETTERS = ['I', 'N', 'N', 'O', 'V', 'A'];

export default function PageLoader() {
  const [shouldShow, setShouldShow] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (sessionStorage.getItem('ia-loaded')) {
      setShouldShow(false);
      return;
    }
    setShouldShow(true);
    document.body.style.overflow = 'hidden';

    const exitTimer = setTimeout(() => {
      setExiting(true);
    }, 2000);

    const removeTimer = setTimeout(() => {
      sessionStorage.setItem('ia-loaded', '1');
      document.body.style.overflow = '';
      setShouldShow(false);
    }, 2800);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(removeTimer);
      document.body.style.overflow = '';
    };
  }, []);

  if (!shouldShow) return null;

  return (
    <>
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-700 ${
          exiting ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
        }`}
        style={{
          backgroundColor: '#1A1A2E',
          transitionProperty: 'opacity, transform',
          transitionDuration: '700ms',
          transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
        }}
        aria-hidden="true"
      >
        {/* 3D Cube */}
        <div
          className="cube-wrapper"
          style={{ perspective: '600px' }}
        >
          <div className="cube">
            {/* Front */}
            <div className="cube-face cube-front">
              <span>{CUBE_LETTERS[0]}</span>
            </div>
            {/* Back */}
            <div className="cube-face cube-back">
              <span>{CUBE_LETTERS[1]}</span>
            </div>
            {/* Right */}
            <div className="cube-face cube-right">
              <span>{CUBE_LETTERS[2]}</span>
            </div>
            {/* Left */}
            <div className="cube-face cube-left">
              <span>{CUBE_LETTERS[3]}</span>
            </div>
            {/* Top */}
            <div className="cube-face cube-top">
              <span>{CUBE_LETTERS[4]}</span>
            </div>
            {/* Bottom */}
            <div className="cube-face cube-bottom">
              <span>{CUBE_LETTERS[5]}</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .cube-wrapper {
          width: 120px;
          height: 120px;
        }

        .cube {
          width: 120px;
          height: 120px;
          position: relative;
          transform-style: preserve-3d;
          animation: cubeRotate 2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        .cube-face {
          position: absolute;
          width: 120px;
          height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1.5px solid rgba(8, 145, 178, 0.4);
          background: rgba(8, 145, 178, 0.06);
          backface-visibility: visible;
        }

        .cube-face span {
          font-family: var(--font-heading, Georgia, serif);
          font-size: 2.5rem;
          color: rgba(253, 251, 247, 0.85);
          user-select: none;
        }

        .cube-front  { transform: translateZ(60px); }
        .cube-back   { transform: rotateY(180deg) translateZ(60px); }
        .cube-right  { transform: rotateY(90deg) translateZ(60px); }
        .cube-left   { transform: rotateY(-90deg) translateZ(60px); }
        .cube-top    { transform: rotateX(90deg) translateZ(60px); }
        .cube-bottom { transform: rotateX(-90deg) translateZ(60px); }

        @keyframes cubeRotate {
          0% {
            transform: rotateX(0deg) rotateY(0deg);
          }
          25% {
            transform: rotateX(90deg) rotateY(90deg);
          }
          50% {
            transform: rotateX(180deg) rotateY(180deg);
          }
          75% {
            transform: rotateX(270deg) rotateY(270deg);
          }
          100% {
            transform: rotateX(360deg) rotateY(360deg);
          }
        }
      `}</style>
    </>
  );
}
