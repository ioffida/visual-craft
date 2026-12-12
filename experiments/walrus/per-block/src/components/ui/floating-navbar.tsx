"use client";
import React, { useState } from "react";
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
    icon?: React.ReactNode;
    onClick?: () => void;
    current?: boolean;
  }[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion() === true;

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
          reduceMotion
            ? { opacity: 1 }
            : {
                opacity: 1,
                y: -100,
              }
        }
        animate={
          reduceMotion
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
          "motion-reduce:transform-none flex max-w-fit fixed top-10 inset-x-0 mx-auto z-[5000] items-center justify-center",
          visible ? "pointer-events-auto" : "pointer-events-none",
          className
        )}
      >
        <div className="flex items-center justify-center gap-2 rounded-full border border-border bg-background/80 px-2 py-1.5 shadow-lg backdrop-blur-md">
          <div className="flex items-center gap-1">
            {navItems.map((navItem, idx: number) => (
              <a
                key={`link-${idx}`}
                href={navItem.link}
                onClick={navItem.onClick}
                aria-current={navItem.current ? "true" : undefined}
                className={cn(
                  "relative flex min-h-11 cursor-pointer items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-transform duration-200 ease-out hover:bg-muted hover:text-foreground active:scale-[0.97] motion-reduce:transform-none",
                  navItem.current
                    ? "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
                    : "text-foreground/70"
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
