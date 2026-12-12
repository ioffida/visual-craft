"use client";
import { useState, type ReactNode } from "react";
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
    icon?: ReactNode;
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
        }}
        inert={!visible}
        aria-hidden={!visible}
        className={cn(
          "fixed inset-x-0 top-[max(2.5rem,env(safe-area-inset-top))] z-[5000] mx-auto flex max-w-fit items-center justify-center",
          !visible && "pointer-events-none",
          className
        )}
      >
        <div className="flex items-center justify-center gap-2 rounded-full border border-border bg-background/80 px-2 py-1.5 shadow-lg backdrop-blur-md">
          <nav aria-label="Разделы страницы" className="flex items-center gap-1">
            {navItems.map((navItem) => (
              <a
                key={navItem.link}
                href={navItem.link}
                className={cn(
                  "relative flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                )}
              >
                <span className="sm:hidden" aria-hidden="true">
                  {navItem.icon}
                </span>
                <span className="hidden sm:inline">{navItem.name}</span>
                <span className="sr-only sm:hidden">{navItem.name}</span>
              </a>
            ))}
          </nav>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
