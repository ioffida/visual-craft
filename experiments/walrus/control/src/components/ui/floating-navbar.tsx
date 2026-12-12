"use client";
import { useState, type ReactNode } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
} from "motion/react";
import { cn } from "@/lib/utils";

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: ReactNode;
  }[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion() === true;

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current === "number") {
      const direction = current - scrollYProgress.getPrevious()!;

      if (scrollYProgress.get() < 0.05) {
        setVisible(false);
      } else {
        if (direction < 0) {
          setVisible(true);
        } else {
          setVisible(false);
        }
      }
    }
  });

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{
          opacity: reduce ? 0 : 1,
          y: reduce ? 0 : -100,
        }}
        animate={{
          y: reduce ? 0 : visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: 0.2,
          ease: "easeOut",
        }}
        className={cn(
          "fixed inset-x-0 top-10 z-[5000] mx-auto flex max-w-[calc(100%-1.5rem)] items-center justify-center",
          visible ? "pointer-events-auto" : "pointer-events-none",
          className
        )}
      >
        <div className="flex max-w-full items-center justify-center gap-1 rounded-full border border-border bg-background/80 px-2 py-1.5 shadow-lg backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-center gap-1">
            {navItems.map((navItem, idx: number) => (
              <a
                key={`link-${idx}`}
                href={navItem.link}
                className={cn(
                  "focus-visible:ring-ring/50 relative flex min-h-11 items-center rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors duration-200 ease-out hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:outline-none active:scale-[0.97] motion-reduce:transform-none"
                )}
              >
                <span>{navItem.name}</span>
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
