import { useEffect, useRef } from 'react';

// Toggles the "in" class as an element enters/leaves the viewport.
export function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('in');
        } else {
          el.classList.remove('in');
        }
      },
      { rootMargin: '-8% 0px -12% 0px', threshold: 0.18 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}
