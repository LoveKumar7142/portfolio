"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function PageMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".name-mask > span", {yPercent: 105, duration: .9, stagger: .11, ease: "power4.out", clearProps:"transform"});
      const opening = document.querySelector(".hero-sequence");
      if (opening) {
        gsap.to(opening, {"--story": 1, ease: "none", scrollTrigger: {trigger: opening, start: "top 76px", end: "bottom bottom", scrub: true}});
      }
      for (const event of document.querySelectorAll<HTMLElement>(".career-list > li")) {
        gsap.fromTo(event, { "--progress": 0 }, {
          "--progress": 1,
          ease: "none",
          scrollTrigger: { trigger: event, start: "top 90%", end: "bottom 55%", scrub: true },
        });
      }
      for (const element of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
        gsap.from(element, { y: 16, duration: .55, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 92%" } });
      }
      for (const section of document.querySelectorAll<HTMLElement>("[data-story]")) {
        const depth = section.querySelector("[data-depth]");
        if (!depth) continue;
        const isLayerDeck = depth.classList.contains("layer-deck");
        gsap.fromTo(depth,
          { "--turn": isLayerDeck ? "-30deg" : "-9deg", "--tilt": isLayerDeck ? "30deg" : "8deg", "--push": "-24px" },
          {
            "--turn": isLayerDeck ? "16deg" : "0deg",
            "--tilt": isLayerDeck ? "12deg" : "0deg",
            "--push": "0px",
            ease: "none",
            scrollTrigger: { trigger: section, start: "top bottom", end: "center 48%", scrub: .6 },
          },
        );
      }
    });
    media.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
      const lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      return () => { gsap.ticker.remove(tick); lenis.destroy(); };
    });
    const header = document.querySelector(".nav-shell");
    const links = Array.from(header?.querySelectorAll<HTMLAnchorElement>("nav a") ?? []);
    const sections = links.flatMap(link => {
      const section = document.querySelector(link.hash);
      return section ? [section] : [];
    });
    const navigation = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const link of links) {
          if (link.hash === "#" + entry.target.id) link.setAttribute("aria-current","location");
          else link.removeAttribute("aria-current");
        }
      }
    }, {rootMargin:"-15% 0px -65% 0px"});
    sections.forEach(section => navigation.observe(section));
    return () => {navigation.disconnect();media.revert();};
  }, []);
  return null;
}

