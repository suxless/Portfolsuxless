import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { socials } from "./socials";

type FadeProps = {
  children: ReactNode;
  as?: "div" | "nav" | "article" | "p";
  className?: string;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
};
export function FadeIn({
  children,
  as = "div",
  className,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
}: FadeProps) {
  const Element = useMemo(() => motion.create(as), [as]);
  return (
    <Element
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </Element>
  );
}

export function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = "transform 0.3s ease-out",
  inactiveTransition = "transform 0.6s ease-in-out",
}: {
  children: ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = box.current!,
      image = node.firstElementChild as HTMLElement;
    const reset = () => {
      image.style.transition = inactiveTransition;
      image.style.transform = "translate3d(0,0,0)";
    };
    function move(e: MouseEvent) {
      const r = node.getBoundingClientRect(),
        x = e.clientX - r.left - r.width / 2,
        y = e.clientY - r.top - r.height / 2;
      if (
        Math.abs(x) > r.width / 2 + padding ||
        Math.abs(y) > r.height / 2 + padding
      )
        return reset();
      image.style.transition = activeTransition;
      image.style.transform = `translate3d(${x / strength}px,${y / strength}px,0)`;
    }
    if (
      !matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)")
        .matches
    )
      return;
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", reset);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", reset);
    };
  }, [padding, strength, activeTransition, inactiveTransition]);
  return (
    <div ref={box}>
      <div className="will-change-transform">{children}</div>
    </div>
  );
}

function Character({
  letter,
  i,
  total,
  progress,
}: {
  letter: string;
  i: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(
    progress,
    [i / total, (i + 1) / total],
    [0.2, 1],
  );
  return (
    <span className="relative">
      <span className="invisible">{letter}</span>
      <motion.span className="absolute inset-0" style={{ opacity }}>
        {letter}
      </motion.span>
    </span>
  );
}
export function AnimatedText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"],
  });
  const total = text.replace(/ /g, "").length;
  let index = 0;
  return (
    <p
      ref={ref}
      aria-label={text}
      className="max-w-[560px] text-center text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed"
    >
      {text.split(" ").map((word, i) => (
        <span key={i} aria-hidden="true">
          <span className="inline-block">
            {Array.from(word).map((letter, j) => (
              <Character
                key={j}
                letter={letter}
                i={index++}
                total={total}
                progress={scrollYProgress}
              />
            ))}
          </span>{" "}
        </span>
      ))}
    </p>
  );
}

export function SocialMenu({ close }: { close: () => void }) {
  const mobile = matchMedia("(max-width:639px)").matches;
  return (
    <motion.div
      initial={{ opacity: 0, y: mobile ? 80 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: mobile ? 80 : 12 }}
      transition={{ duration: 0.22 }}
      className="rounded-3xl border-2 border-[#D7E2EA] bg-[#0C0C0C] p-2 text-base font-medium uppercase tracking-wider shadow-xl"
    >
      {socials.map(({ url, name, icon: Icon }) => (
        <a
          key={url}
          onClick={close}
          className="flex items-center gap-4 rounded-2xl px-5 py-4 transition-colors hover:bg-[#D7E2EA]/10"
          href={url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon size={21} />
          {name}
        </a>
      ))}
    </motion.div>
  );
}

export function ContactButton({
  position = "center",
}: {
  position?: "nav" | "right" | "center";
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    const close = () => setOpen(false);
    window.addEventListener("scroll", close, { once: true });
    return () => {
      window.removeEventListener("scroll", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  const nav = position === "nav";
  return (
    <div ref={ref} className="relative">
      <button
        ref={trigger}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={
          nav
            ? "uppercase transition-opacity duration-200 hover:opacity-70"
            : "contact rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-white sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base"
        }
      >
        {nav ? "Контакты" : "Связаться"}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            key="social"
            className={`fixed inset-x-3 bottom-3 z-50 sm:absolute sm:left-auto sm:w-60 ${nav ? "sm:top-full sm:right-0 sm:bottom-auto sm:mt-4" : "sm:bottom-full sm:mb-4 " + (position === "center" ? "sm:left-1/2 sm:-translate-x-1/2" : "sm:right-0")}`}
          >
            <SocialMenu close={() => setOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function LiveProjectButton({ url }: { url: string }) {
  const style =
    "rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-widest sm:px-10 sm:py-3.5 sm:text-base";
  return url ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${style} hover:bg-[#D7E2EA]/10`}
    >
      Смотреть проект
    </a>
  ) : (
    <button disabled className={`${style} opacity-50`}>
      Смотреть проект
    </button>
  );
}
