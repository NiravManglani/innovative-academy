import type { ReactNode } from 'react';

interface SectionWrapperProps {
  theme: 'light' | 'dark';
  cursorStyle?: string;
  id?: string;
  className?: string;
  children: ReactNode;
}

export default function SectionWrapper({
  theme,
  cursorStyle,
  id,
  className = '',
  children,
}: SectionWrapperProps) {
  return (
    <section
      data-theme={theme}
      data-cursor={cursorStyle}
      id={id}
      className={`relative ${
        theme === 'dark'
          ? 'bg-dark text-text-light'
          : 'bg-light text-text-dark'
      } ${className}`}
      style={{
        backgroundColor: theme === 'dark' ? 'var(--color-dark)' : 'var(--color-light)',
        color: theme === 'dark' ? 'var(--color-text-light)' : 'var(--color-text-dark)',
      }}
    >
      {children}
    </section>
  );
}
