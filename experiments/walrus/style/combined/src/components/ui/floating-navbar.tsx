"use client";
import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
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
    active?: boolean;
    onClick?: () => void;
  }[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);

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
          opacity: 1,
          y: -100,
        }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: 0.2,
          ease: "easeOut",
        }}
        aria-hidden={visible ? undefined : true}
        inert={visible ? undefined : true}
        style={{ pointerEvents: visible ? "auto" : "none" }}
        className={cn(
          "flex max-w-fit fixed top-[max(1.25rem,env(safe-area-inset-top))] inset-x-0 mx-auto z-[5000] items-center justify-center px-3",
          className
        )}
      >
        <div className="flex max-w-[calc(100vw-1.5rem)] flex-wrap items-center justify-center gap-2 rounded-full border border-border bg-background/85 px-2 py-1.5 shadow-lg backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-center gap-1">
            {navItems.map((navItem, idx: number) => (
              <a
                key={`link-${idx}`}
                href={navItem.link}
                aria-current={navItem.active ? "true" : undefined}
                onClick={(event) => {
                  if (!navItem.onClick) return
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                  event.preventDefault()
                  navItem.onClick()
                  const hashIndex = navItem.link.indexOf("#")
                  if (hashIndex >= 0) {
                    document.getElementById(navItem.link.slice(hashIndex + 1))?.scrollIntoView()
                  }
                }}
                className={cn(
                  "relative flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-foreground/80 transition-colors duration-200 ease-out hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:active:scale-[0.97] motion-reduce:transform-none",
                  navItem.active && "bg-primary text-primary-foreground hover:bg-primary/80 hover:text-primary-foreground"
                )}
              >
                <span className="flex items-center gap-1">
                  {navItem.icon}
                  <span>{navItem.name}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
