import { CircuitBoard } from './CircuitBoard';

export function SolutionsSection() {
  return (
    <section id="solutions" className="relative w-full bg-black py-24 md:py-32 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-8 text-center mb-12 md:mb-16">
        <p className="text-sm md:text-base uppercase tracking-[0.25em] text-indigo-400/80">
          Integrations wired together
        </p>
        <h3 className="mt-3 text-3xl md:text-4xl font-semibold text-white">
          Your stack routed through one intelligent circuit
        </h3>
        <p className="mt-3 max-w-2xl text-base md:text-lg text-neutral-400 mx-auto">
          See how code, cloud and collaboration tools plug into HEMAS like components on a board,
          with signals flowing where they need to go.
        </p>
      </div>
      <div className="relative h-[600px] w-full">
        <CircuitBoard />
      </div>
    </section>
  );
}
