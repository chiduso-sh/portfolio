import { profile } from "@/content/profile";
import { HeroShape } from "./HeroShape";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto grid min-h-[90vh] max-w-5xl items-center gap-10 px-6 pt-24 md:grid-cols-[1.2fr_1fr]"
    >
      <div>
        <Reveal>
          <p className="font-mono text-sm text-muted">
            {profile.headline} · {profile.location}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-balance md:text-6xl">
            {profile.name}
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-lg text-lg text-pretty text-muted">{profile.intro}</p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-wrap gap-3 text-sm font-medium">
            <a
              href="#projects"
              className="rounded-full bg-accent px-5 py-2.5 text-accent-fg transition-opacity hover:opacity-85"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-line px-5 py-2.5 transition-colors hover:border-fg"
            >
              Get in touch
            </a>
          </div>
        </Reveal>
      </div>
      <div className="hidden h-[420px] md:block">
        <HeroShape />
      </div>
    </section>
  );
}
