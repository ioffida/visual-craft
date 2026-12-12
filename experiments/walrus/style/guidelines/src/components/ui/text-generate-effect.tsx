"use client";
import { useEffect, useState } from "react";
import { motion, stagger, useAnimate } from "motion/react";
import { cn } from "@/lib/utils";

export const TextGenerateEffect = ({
  words,
  className,
  filter = true,
  duration = 0.5,
}: {
  words: string;
  className?: string;
  filter?: boolean;
  duration?: number;
}) => {
  const [scope, animate] = useAnimate();
  const wordsArray = words.split(" ");
  const [reduceMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    animate(
      "span",
      {
        opacity: 1,
        filter: "none",
      },
      {
        duration: reduceMotion ? 0 : duration ? duration : 1,
        delay: reduceMotion ? 0 : stagger(0.2),
      }
    );
  }, [animate, duration, reduceMotion]);

  const renderWords = () => {
    return (
      <motion.div ref={scope}>
        {wordsArray.map((word, idx) => {
          return (
            <motion.span
              key={word + idx}
              className={
                reduceMotion
                  ? "text-foreground opacity-100"
                  : "text-foreground opacity-0"
              }
              style={{
                filter: filter && !reduceMotion ? "blur(10px)" : "none",
              }}
            >
              {word}{" "}
            </motion.span>
          );
        })}
      </motion.div>
    );
  };

  return (
    <div className={cn("font-bold", className)}>
      <div className="mt-4">
        <div className="text-2xl leading-snug tracking-wide text-foreground">
          {renderWords()}
        </div>
      </div>
    </div>
  );
};
