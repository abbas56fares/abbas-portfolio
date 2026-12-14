import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function createScrubbedScene(trigger: Element, target: Element) {
  return gsap.fromTo(target, { rotate: -4, y: 30 }, {
    rotate: 4, y: -30, ease: "none",
    scrollTrigger: { trigger, start: "top bottom", end: "bottom top", scrub: 1 }
  });
}
