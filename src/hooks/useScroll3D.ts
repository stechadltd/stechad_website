import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Applies smooth scroll-triggered 3D perspective entrance (.reveal-3d)
 * and scrubbed depth parallax (.parallax-3d) across any page container.
 */
export function useScroll3D(scopeRef: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !scopeRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-3d').forEach((el) => {
        gsap.fromTo(
          el,
          {
            opacity: 0,
            y: 32,
            rotateX: 7,
            scale: 0.97,
            transformPerspective: 1100,
            transformOrigin: 'center top',
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.78,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 87%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.parallax-3d').forEach((el) => {
        gsap.fromTo(
          el,
          {
            y: 18,
            rotateY: -4,
            rotateX: 3,
            transformPerspective: 1100,
          },
          {
            y: -18,
            rotateY: 4,
            rotateX: -2,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });
    }, scopeRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
