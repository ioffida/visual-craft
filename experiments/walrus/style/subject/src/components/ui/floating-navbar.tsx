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
        initial={
          reduce
            ? { opacity: 1 }
            : {
                opacity: 1,
                y: -100,
              }
        }
        animate={
          reduce
            ? { opacity: visible ? 1 : 0 }
            : {
                y: visible ? 0 : -100,
                opacity: visible ? 1 : 0,
              }
        }
        transition={{
          duration: 0.2,
          ease: "easeOut",
        }}
        className={cn(
          "flex max-w-fit fixed top-10 inset-x-0 mx-auto z-[5000] items-center justify-center",
          visible ? "pointer-events-auto" : "pointer-events-none",
          className
        )}
      >
        <div className="flex items-center justify-center gap-2 rounded-full border border-border bg-background/80 px-2 py-1.5 shadow-lg backdrop-blur-md">
          <div className="flex items-center gap-1">
            {navItems.map((navItem, idx: number) => (
              <motion.a
                key={`link-${idx}`}
                href={navItem.link}
                whileTap={reduce ? undefined : { scale: 0.97 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={cn(
                  "relative flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors duration-200 ease-out hover:bg-muted hover:text-foreground motion-reduce:transition-none sm:px-4"
                )}
              >
                <span className="block">{navItem.name}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
