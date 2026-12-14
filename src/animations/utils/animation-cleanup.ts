import type { gsap } from "gsap";

export function revertGsapContext(context: ReturnType<typeof gsap.context>) {
  context.revert();
}
