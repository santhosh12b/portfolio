import { Reveal, SheetHeader } from './Profile';
import { SkyMailGame } from './Game';

export function ArcadeSheet() {
  return (
    <section className="paper-linen px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SheetHeader chapter="Arcade" />
        <Reveal>
          <p className="mx-auto mb-10 max-w-2xl text-center font-serif text-[clamp(24px,3.4vw,40px)] leading-tight text-ink">
            Designed, coded and sound-tracked from scratch — take a quick <span className="script text-[1.4em] text-ink-soft">flight break.</span>
          </p>
        </Reveal>
        <Reveal>
          <SkyMailGame />
        </Reveal>
        <p className="mt-4 text-center text-[11px] font-medium text-ink-soft">
          An original mini-game built with HTML canvas and the Web Audio API — no libraries, no audio files.
        </p>
      </div>
    </section>
  );
}
