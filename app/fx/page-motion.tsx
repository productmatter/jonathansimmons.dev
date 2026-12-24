"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const ease = "expo.out";

/**
 * The page's motion, wired by data attributes so the page itself stays a server component:
 * data-split (letters rise on load), data-load (fades up on load), data-expand (media opens out on
 * scroll), data-scrub (words brighten as they're read), data-count (numbers count up),
 * data-reveal (rows rise once), data-rule (rules draw), data-open (bands open to full width).
 * Elements start hidden only while html[data-motion] is set, which the layout's inline script
 * clears if this never runs.
 */
export function PageMotion() {
  useGSAP(() => {
    (window as unknown as { __jsMotion?: boolean }).__jsMotion = true;
    const all = <T extends Element = HTMLElement>(s: string) => gsap.utils.toArray<T>(s);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const splits: SplitText[] = [];

      for (const el of all("[data-split]")) {
        gsap.set(el, { autoAlpha: 1 });
        splits.push(
          SplitText.create(el, {
            type: "lines,chars",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) => gsap.from(self.chars, { yPercent: 105, duration: 1.3, ease, stagger: 0.018, delay: 0.15 }),
          }),
        );
      }

      gsap.fromTo(all("[data-load]"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1.2, ease, stagger: 0.1, delay: 0.5 });

      for (const el of all("[data-expand]")) {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 92%", end: "top 18%", scrub: 1 } });
        tl.fromTo(el, { clipPath: "inset(0% 7% 0% 7% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power2.out" }, 0);
        const media = el.querySelector("img");
        if (media) tl.fromTo(media, { scale: 1.16 }, { scale: 1, ease: "power2.out" }, 0);
      }

      for (const el of all("[data-scrub]")) {
        splits.push(
          SplitText.create(el, {
            type: "words",
            autoSplit: true,
            onSplit: (self) =>
              gsap.fromTo(
                self.words,
                { opacity: 0.2 },
                { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 55%", scrub: true } },
              ),
          }),
        );
      }

      for (const el of all("[data-count]")) {
        const m = el.textContent?.match(/^(\D*?)(\d+(?:\.\d+)?)(.*)$/);
        if (!m) continue;
        const [, before, num, after] = m;
        const places = num.split(".")[1]?.length ?? 0;
        const n = { v: 0 };
        gsap.to(n, {
          v: Number(num),
          duration: 1.8,
          ease,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onStart: () => void (el.textContent = `${before}${(0).toFixed(places)}${after}`),
          onUpdate: () => void (el.textContent = `${before}${n.v.toFixed(places)}${after}`),
        });
      }

      const rows = all("[data-reveal]");
      gsap.set(rows, { autoAlpha: 0, y: 36 });
      ScrollTrigger.batch(rows, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1.2, ease, stagger: 0.08 }),
      });

      for (const el of all("[data-rule]")) {
        gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease, scrollTrigger: { trigger: el, start: "top 92%", once: true } });
      }

      for (const el of all("[data-open]")) {
        gsap.fromTo(
          el,
          { clipPath: "inset(0% 3% 0% 3% round 28px)" },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 30%", scrub: true } },
        );
      }

      // Fonts and the hero image change line breaks and heights; measure again once they've settled.
      const refresh = () => ScrollTrigger.refresh();
      addEventListener("load", refresh);
      return () => {
        removeEventListener("load", refresh);
        splits.forEach((s) => s.revert());
      };
    });

    return () => mm.revert();
  });

  return null;
}
