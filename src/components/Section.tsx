import { Reveal } from "./Reveal";

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-16 px-6 py-24">
      <Reveal>
        <h2 className="mb-10 font-mono text-sm tracking-wide text-accent">{title}</h2>
      </Reveal>
      {children}
    </section>
  );
}
