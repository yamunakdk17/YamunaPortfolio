'use client';

import { createElement, forwardRef, useEffect, useRef, useState, type ElementType, type HTMLAttributes, type ReactNode, type Ref } from 'react';

type RevealProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  children?: ReactNode;
  hidden?: boolean;
};

/** Fades up once, the first time the element scrolls into view. */
const Reveal = forwardRef<HTMLElement, RevealProps>(function Reveal(
  { as = 'div', className = '', children, ...rest },
  outerRef,
) {
  const innerRef = useRef<HTMLElement | null>(null);
  const [seen, setSeen] = useState(false);

  const setRefs: Ref<HTMLElement> = (node) => {
    innerRef.current = node;
    if (typeof outerRef === 'function') outerRef(node);
    else if (outerRef) outerRef.current = node;
  };

  useEffect(() => {
    const element = innerRef.current;
    if (!element || seen) return undefined;
    if (!('IntersectionObserver' in window)) {
      setSeen(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [seen]);

  return createElement(
    as,
    {
      ref: setRefs,
      className: ['transition-[opacity,transform] duration-[800ms]', className].filter(Boolean).join(' '),
      'data-revealed': seen,
      ...rest,
    },
    children,
  );
});

export default Reveal;
