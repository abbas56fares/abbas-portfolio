import { gsap } from "gsap";

export function revealProject(element: Element) {
  return gsap.fromTo(element, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" });
}
