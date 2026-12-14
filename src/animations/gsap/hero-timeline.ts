import { gsap } from "gsap";

export function createHeroTimeline(scope: Element) {
  const timeline = gsap.timeline();
  timeline.fromTo(scope.querySelectorAll(".hero-title-line"), { yPercent: 110 }, { yPercent: 0, stagger: 0.12, duration: 1, ease: "power4.out" });
  return timeline;
}
