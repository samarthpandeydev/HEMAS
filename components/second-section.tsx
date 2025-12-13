import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const GRID_WIDTH = 24;
const GRID_HEIGHT = 12;
const TOTAL_DOTS = GRID_WIDTH * GRID_HEIGHT;

// Dot states: 0 = off, 1 = highlighting, 2 = on
type DotState = 0 | 1 | 2;

export function SecondSection() {
  const [grid, setGrid] = useState<DotState[]>(Array(TOTAL_DOTS).fill(0));

  useEffect(() => {
    const interval = setInterval(() => {
      setGrid(prevGrid => {
        const newGrid = [...prevGrid];
        const chunkWidth = Math.floor(Math.random() * 4) + 2; // 2 to 5
        const chunkHeight = Math.floor(Math.random() * 3) + 2; // 2 to 4
        const startX = Math.floor(Math.random() * (GRID_WIDTH - chunkWidth));
        const startY = Math.floor(Math.random() * (GRID_HEIGHT - chunkHeight));

        for (let y = 0; y < chunkHeight; y++) {
          for (let x = 0; x < chunkWidth; x++) {
            const index = (startY + y) * GRID_WIDTH + (startX + x);
            if (index < TOTAL_DOTS) {
              newGrid[index] = 1; // Set to highlighting state
            }
          }
        }
        return newGrid;
      });

      // Transition highlighting dots to 'on' state after a delay
      setTimeout(() => {
        setGrid(prevGrid => 
          prevGrid.map(dot => (dot === 1 ? 2 : dot))
        );
      }, 500); // This delay should be longer than the dot animation duration

    }, 2000); // Create a new chunk every 2 seconds

    return () => clearInterval(interval);
  }, []);

  const getDotColor = (state: DotState) => {
    switch (state) {
      case 1: return '#06b6d4'; // Highlighting (cyan)
      case 2: return 'rgba(255, 255, 255, 0.4)'; // On (dim white)
      default: return 'rgba(255, 255, 255, 0.1)'; // Off
    }
  };

  return (
    <section className="relative w-full bg-black py-32 md:py-40 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-8 text-center mb-12 md:mb-16">
        <h2 className="text-3xl md:text-4xl font-semibold text-white">
          The Living Web: Where Digital Minds Persist
        </h2>
        <p className="mt-4 max-w-3xl mx-auto text-base md:text-lg text-neutral-400">
          Today's internet is stateless. AI agents and digital twins are summoned, perform a task, and vanish, forgetting everything. We're building the missing layer: a persistent, memory-rich environment where digital entities have a continuous existence, allowing them to learn, evolve, and build relationships over time.
        </p>
        <p className="mt-4 max-w-3xl mx-auto text-base md:text-lg text-neutral-400">
          This isn't just storage; it's a true cognitive space. Here, your AI can learn from every interaction, digital twins can model complex systems with fidelity, and sovereign agents can collaborate securely, building collective intelligence. It's the foundation for a web that remembers, reasons, and grows alongside us.
        </p>
      </div>
      <div className="mx-auto flex items-center justify-center px-4">
        <div className="relative w-full max-w-4xl">
          <div
            className="absolute -inset-x-12 -inset-y-20 -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(60,80,150,0.15)_0%,rgba(60,80,150,0.0)_70%)]"
            style={{ clipPath: 'inset(0 0 0 0 round 40px)' }}
          />
          <div className="grid grid-cols-12 md:grid-cols-24 gap-1 md:gap-1.5">
            {grid.map((state, i) => (
              <motion.div
                key={i}
                className="aspect-square rounded-full"
                animate={{ backgroundColor: getDotColor(state) }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
