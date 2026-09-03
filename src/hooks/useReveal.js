import { useEffect, useRef } from 'react';

export function useReveal(fromTransform = 'translateY(18px)', delayMs = 0) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    element.style.opacity = '0';
    element.style.transform = fromTransform;
    element.style.transition = `opacity .65s ease ${delayMs}ms,transform .65s ease ${delayMs}ms`;

    if (!('IntersectionObserver' in window)) {
      element.style.opacity = '1';
      element.style.transform = 'none';
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'none';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [fromTransform, delayMs]);

  return ref;
}

export function useIntegrationsReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            element.classList.add('animate-integrations');
            observer.unobserve(element);
          }
        });
      },
      { threshold: 0.28 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return ref;
}
