import { useMemo } from "react";
import FloatingLeaf from "./FlotaingLeaf";

const LeavesBackground = () => {
  const leaves = useMemo(
    () =>
      Array.from({ length: 80 }, (_, index) => {
        const row = Math.floor(index / 6);
        const col = index % 6;
        const baseTop = (row / Math.ceil(80 / 6)) * 100;
        const randomOffsetTop = (Math.random() - 0.5) * 15;
        const baseDelay = -(col * 15 + row * 10);
        const randomDelayOffset = Math.random() * 20;

        return {
          id: `leaf-${index}`,
          size: 40 + Math.random() * 60,
          top: `${Math.min(Math.max(baseTop + randomOffsetTop, 0), 95)}%`,
          delay: baseDelay + randomDelayOffset,
          duration: 60 + Math.random() * 60,
          opacity: 0.1 + Math.random() * 0.2,
          rotation: Math.random() * 180,
        };
      }),
    []
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {leaves.map((leaf) => (
        <FloatingLeaf key={leaf.id} {...leaf} />
      ))}
    </div>
  );
};

export default LeavesBackground;
