import { useEffect, useRef, useState } from "react";

export const useScrollReveal = <T extends HTMLElement = HTMLDivElement>(
  options: IntersectionObserverInit = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
) => {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.unobserve(node);
      }
    }, options);
    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { ref, visible };
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "scale" | "left" | "right";
}

export const Reveal = ({ children, className = "", delay = 0, variant = "up" }: RevealProps) => {
  const { ref, visible } = useScrollReveal();
  const base = "transition-all duration-700 ease-out will-change-transform";
  const hidden = {
    up: "opacity-0 translate-y-10",
    scale: "opacity-0 scale-95",
    left: "opacity-0 -translate-x-10",
    right: "opacity-0 translate-x-10",
  }[variant];
  const shown = "opacity-100 translate-x-0 translate-y-0 scale-100";
  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
      className={`${base} ${visible ? shown : hidden} ${className}`}
    >
      {children}
    </div>
  );
};
