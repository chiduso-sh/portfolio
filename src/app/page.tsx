import { ContactForm } from "@/components/ContactForm";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { ProjectSlider } from "@/components/ProjectSlider";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { experience, profile, skills } from "@/content/profile";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />

        <Section id="about" title="About">
          <div className="grid max-w-2xl gap-5 text-lg text-pretty">
            {profile.about.map((paragraph, i) => (
              <Reveal key={paragraph} delay={i * 0.1}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Selected projects">
          <Reveal>
            <ProjectSlider />
          </Reveal>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="grid gap-12">
            {experience.map((role) => (
              <Reveal key={`${role.company}-${role.title}`}>
                <li className="grid gap-2 md:grid-cols-[12rem_1fr]">
                  <p className="font-mono text-sm text-muted">{role.period}</p>
                  <div>
                    <h3 className="text-lg font-semibold">
                      {role.title} · <span className="text-accent">{role.company}</span>
                    </h3>
                    <p className="text-sm text-muted">{role.location}</p>
                    <ul className="mt-4 grid list-disc gap-2 pl-5 text-pretty text-muted">
                      {role.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {Object.entries(skills).map(([group, items], i) => (
              <Reveal key={group} delay={i * 0.08}>
                <h3 className="mb-3 font-medium">{group}</h3>
                <ul className="grid gap-1.5 text-sm text-muted">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <div className="grid gap-12 md:grid-cols-2">
            <Reveal>
              <p className="text-3xl font-semibold tracking-tight text-balance">
                Have a role, a project or a question? Let&apos;s talk.
              </p>
              <p className="mt-4 text-muted">
                Send a message here or email{" "}
                <a
                  href={`mailto:${profile.email}`}
                  className="text-fg underline underline-offset-4"
                >
                  {profile.email}
                </a>
                .
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </Section>
      </main>

      <footer className="mx-auto flex max-w-5xl flex-wrap justify-between gap-4 border-t border-line px-6 py-10 text-sm text-muted">
        <p>© {profile.name}</p>
        <div className="flex gap-5">
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-fg">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-fg">
            LinkedIn
          </a>
        </div>
      </footer>
    </>
  );
}
