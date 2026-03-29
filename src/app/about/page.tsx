import Container from "@/components/layout/container";
import SocialLinks from "@/components/shared/social-links";

export default function AboutPage() {
  return (
    <Container>
      <div className="space-y-8 sm:space-y-10">
        <section className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-display-2">About Me</h1>
            <span className="h-[3px] w-10 rounded-full bg-[var(--accent-blue)]" />
          </div>

          <div className="max-w-[40rem] space-y-6 text-body text-[var(--foreground)]">
            <p>
              I’m Paulina, a front-end developer in training with a love for
              building thoughtful interfaces and documenting the journey as I
              grow.
            </p>

            <div></div>

            <p>
              This blog is where I share what I’m learning, what I’m building,
              and a few things from life outside the screen too.
            </p>
          </div>
        </section>

        <section className="space-y-6">
          <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
            <picture>
              <source
                media="(min-width: 640px)"
                srcSet="/assets/images/image-workspace-large.jpg"
              />
              <img
                src="/assets/images/image-workspace-small.jpg"
                alt="Paulina smiling outdoors"
                className="h-auto w-full object-cover"
              />
            </picture>
          </div>

          <div className="max-w-[42rem] space-y-6 text-body text-[var(--foreground)]">
            <p>
              I started learning front-end development because I loved the mix
              of creativity and problem-solving. The more I explored HTML, CSS,
              and JavaScript, the more I realized how much I enjoyed shaping
              ideas into something real on the screen.
            </p>

            <div></div>

            <p>
              Over time, coding became more than just a skill I wanted to pick
              up. It became a way to challenge myself, stay curious, and build
              confidence through consistent practice.
            </p>

            <div></div>

            <p>
              Outside of coding, I enjoy reading, hiking, and finding small
              ways to stay inspired. I’m especially drawn to projects that feel
              thoughtful, useful, and visually clear.
            </p>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-display-2">Follow Me</h2>
            <span className="h-[3px] w-10 rounded-full bg-[var(--accent-blue)]" />
          </div>

          <SocialLinks />
        </section>
      </div>
    </Container>
  );
}