import { createElement, useRef, type MouseEvent, type ReactNode, type RefObject } from 'react';

/** Pointer tilt written onto the same element that owns the transform. No React state on move. */
export function useCardTilt(cardRef: RefObject<HTMLElement | null>, gain = 1) {
  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const card = cardRef.current;

    if (!card) return;

    const rect = card.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 5 * gain;
    const rotateX = (0.5 - y) * 5 * gain;

    card.style.setProperty('--rotate-x', `${rotateX}deg`);
    card.style.setProperty('--rotate-y', `${rotateY}deg`);

    card.style.setProperty('--mouse-x', `${x * 100}%`);
    card.style.setProperty('--mouse-y', `${y * 100}%`);
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;

    if (!card) return;

    card.style.setProperty('--rotate-x', '0deg');
    card.style.setProperty('--rotate-y', '0deg');

    card.style.setProperty('--mouse-x', '50%');
    card.style.setProperty('--mouse-y', '50%');
  };

  return { handleMouseMove, handleMouseLeave };
}

type TiltTag = 'div' | 'li' | 'ul';

/** Existing card markup, with cursor-follow tilt on the card element itself. */
export function Tilt({
  as = 'div',
  className,
  gain = 1,
  children,
}: {
  as?: TiltTag;
  className?: string;
  /** 1 matches the tile tilt. Lower values keep the same motion at a softer angle. */
  gain?: number;
  max?: number;
  depth?: number;
  children: ReactNode;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const { handleMouseMove, handleMouseLeave } = useCardTilt(cardRef, gain);

  return createElement(
    as,
    {
      ref: cardRef,
      className: className ? `tilt-card ${className}` : 'tilt-card',
      onMouseMove: handleMouseMove,
      onMouseLeave: handleMouseLeave,
    },
    children,
  );
}
