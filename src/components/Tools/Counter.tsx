import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';

interface CounterProps {
    targetNumber: number;
    duration: number;
}

function Counter ({ targetNumber, duration }: CounterProps) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true });

  useEffect(() => {
    if (inView && !hasAnimated) {
      setHasAnimated(true);
      //performance.now() : fonction JavaScript qui donne le temps écoulé depuis un point de départ
      const startTime = performance.now();

      const step = (currentTime: number) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const currentValue = Math.floor(progress * targetNumber);
        setCount(currentValue);

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          setCount(targetNumber);
        }
      };

      requestAnimationFrame(step);
    }
  }, [inView, targetNumber, duration, hasAnimated]);

  return (
    <em ref={ref}>
      {count.toLocaleString('fr-FR')}
    </em>
  );
};

export default Counter;