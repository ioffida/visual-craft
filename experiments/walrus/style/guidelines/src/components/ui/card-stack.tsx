"use client";
import { useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";

type Card = {
  id: number;
  name: string;
  designation: string;
  content: ReactNode;
};

export const CardStack = ({
  items,
  offset,
  scaleFactor,
  paused = false,
}: {
  items: Card[];
  offset?: number;
  scaleFactor?: number;
  paused?: boolean;
}) => {
  const CARD_OFFSET = offset || 10;
  const SCALE_FACTOR = scaleFactor || 0.06;
  const [cards, setCards] = useState<Card[]>(items);
  const [reduceMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (paused || reduceMotion) {
      return;
    }

    const id = window.setInterval(() => {
      setCards((prevCards: Card[]) => {
        const newArray = [...prevCards];
        newArray.unshift(newArray.pop()!);
        return newArray;
      });
    }, 5000);

    return () => window.clearInterval(id);
  }, [paused, reduceMotion]);

  return (
    <div className="relative  h-60 w-60 md:h-60 md:w-96">
      {cards.map((card, index) => {
        return (
          <motion.div
            key={card.id}
            className="absolute top-0 left-0 flex h-60 w-60 flex-col justify-between rounded-3xl border border-border bg-card p-4 text-card-foreground shadow-xl md:h-60 md:w-96"
            style={{
              transformOrigin: "top center",
            }}
            animate={{
              y: index * -CARD_OFFSET,
              scale: 1 - index * SCALE_FACTOR,
              zIndex: cards.length - index,
            }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.28, ease: "easeOut" }
            }
          >
            <div className="line-clamp-4 text-sm text-pretty text-card-foreground">
              {card.content}
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                {card.name}
              </p>
              <p className="text-sm text-muted-foreground">
                {card.designation}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
