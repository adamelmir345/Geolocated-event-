import { useState, useEffect } from 'react';

interface Card {
  id: number;
  [key: string]: any;
}

export const useCardRotation = (cards: Card[], intervalTime: number = 3000) => {
  const [rotatedCards, setRotatedCards] = useState<Card[]>(cards);
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(2);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setRotatedCards((prevCards) => {
        const newCards = [...prevCards];
        const lastCard = newCards.pop();
        if (lastCard) {
          newCards.unshift(lastCard);
        }
        return newCards;
      });
      setActiveIndex((prev) => (prev === 0 ? cards.length - 1 : prev - 1));
    }, intervalTime);

    return () => clearInterval(interval);
  }, [isPaused, intervalTime, cards]);

  return {
    cards: rotatedCards,
    isPaused,
    setIsPaused,
    activeIndex
  };
};
