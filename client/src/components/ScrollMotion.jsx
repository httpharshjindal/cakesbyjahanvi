import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollMotion() {
  const { pathname } = useLocation();

  useEffect(() => {
    const targets = [...document.querySelectorAll("[data-reveal]")];
    document.documentElement.classList.add("has-scroll-motion");

    const showAll = () => targets.forEach((target) => target.classList.add("is-in-view"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      showAll();
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });

    targets.forEach((target) => {
      const siblingIndex = [...target.parentElement.children].indexOf(target);
      target.style.setProperty("--reveal-delay", `${Math.min(siblingIndex, 4) * 75}ms`);
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

export default ScrollMotion;
