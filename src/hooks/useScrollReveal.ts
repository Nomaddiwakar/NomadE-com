import { useEffect, useRef } from "react";

export function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    const children = el.querySelectorAll(".scroll-reveal-item");
    children.forEach((child, i) => {
      (child as HTMLElement).style.opacity = "0";
      (child as HTMLElement).style.transform = "translateY(16px)";
      (child as HTMLElement).style.filter = "blur(4px)";
      (child as HTMLElement).style.transition = `opacity 600ms cubic-bezier(0.16,1,0.3,1) ${i * 80}ms, transform 600ms cubic-bezier(0.16,1,0.3,1) ${i * 80}ms, filter 600ms cubic-bezier(0.16,1,0.3,1) ${i * 80}ms`;
      observer.observe(child);
    });

    return () => observer.disconnect();
  }, []);

  return ref;
}

// Add .visible class handler
const style = document.createElement("style");
style.textContent = `.visible { opacity: 1 !important; transform: translateY(0) !important; filter: blur(0) !important; }`;
document.head.appendChild(style);
