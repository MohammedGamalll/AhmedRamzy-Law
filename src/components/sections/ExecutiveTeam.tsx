"use client";

import { useRef } from "react";
import { team } from "@/data/team";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";
import { Diamond } from "@/components/ui/Diamond";
import type { TeamMember } from "@/types";

export function ExecutiveTeam() {
  const root = useRef<HTMLElement>(null);
  const featured = team.find((member) => member.featured);
  const rest = team.filter((member) => member !== featured);

  useGSAP(
    () => {
      if (prefersReducedMotion() || team.length === 0) return;
      const distance = window.matchMedia("(max-width: 767px)").matches ? 18 : 36;

      const timeline = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top 72%", once: true },
        defaults: { ease: "power3.out" },
      });

      timeline.from("[data-section-rule]", { scaleX: 0, transformOrigin: "right center", duration: 0.8 }, 0);
      timeline.from("[data-team='line']", { yPercent: 110, stagger: 0.1, duration: 0.75 }, 0.05);

      timeline.from(
        "[data-team-clip='featured']",
        { clipPath: "inset(0 0 100% 0)", duration: 1.05, ease: "power2.inOut" },
        0.1,
      );
      timeline.from("[data-team='member']", { y: distance, opacity: 0, stagger: 0.12, duration: 0.65 }, 0.2);
      timeline.from("[data-team-name]", { yPercent: 110, stagger: 0.08, duration: 0.55 }, 0.35);

      if (window.matchMedia("(min-width: 1024px)").matches) {
        gsap.utils.toArray<HTMLElement>("[data-team-parallax]").forEach((layer) => {
          gsap.fromTo(
            layer,
            { yPercent: -3 },
            {
              yPercent: 3,
              ease: "none",
              scrollTrigger: {
                trigger: layer,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            },
          );
        });
      }
    },
    { scope: root },
  );

  if (team.length === 0) return null;

  return (
    <section id="team" ref={root} className="relative bg-primary py-16 text-ivory lg:py-28">
      <div data-section-rule className="gold-rule absolute inset-x-0 top-0" />
      <Container>
        <div>
          <p className="flex items-center gap-3 text-sm text-accent">
            <Diamond />
            الهيكل التنفيذي
          </p>
          <h2 className="font-display mt-4 text-[clamp(2rem,1.2rem+1.6vw,3rem)] leading-[1.3]">
            <span className="line-mask">
              <span data-team="line" className="block">
                الهيكل التنفيذي للمكتب
              </span>
            </span>
          </h2>
        </div>
          <div className="mt-14">
            {featured ? <FeaturedMember member={featured} /> : null}
            <ul className={`grid gap-8 sm:grid-cols-2 lg:grid-cols-3 ${featured ? "mt-14" : "mt-12"}`}>
              {(featured ? rest : team).map((member) => (
                <li key={member.id}>
                  <MemberCard member={member} />
                </li>
              ))}
            </ul>
          </div>
      </Container>
    </section>
  );
}

function FeaturedMember({ member }: { member: TeamMember }) {
  return (
    <article data-team="member" className="portrait-card grid items-end gap-10 lg:grid-cols-[minmax(16rem,0.9fr)_minmax(0,1fr)]">
      <Portrait member={member} featured />
      <div>
        <h3 className="font-display text-5xl leading-snug">
          <span className="line-mask">
            <span data-team-name className="block">
              {member.name}
            </span>
          </span>
        </h3>
        <p className="mt-3 text-lg text-accent">{member.title}</p>
        {member.specialization ? <p className="mt-2 text-ivory/75">{member.specialization}</p> : null}
        {member.bio ? <p className="mt-5 max-w-xl leading-8 text-ivory/80">{member.bio}</p> : null}
      </div>
    </article>
  );
}

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <article data-team="member" className="portrait-card">
      <Portrait member={member} />
      <h3 className="font-display mt-5 text-[1.7rem]">
        <span className="line-mask">
          <span data-team-name className="block">
            {member.name}
          </span>
        </span>
      </h3>
      <p className="mt-2 text-accent">{member.title}</p>
      {member.specialization ? <p className="mt-1 text-sm text-ivory/70">{member.specialization}</p> : null}
      {member.bio ? <p className="mt-3 text-sm leading-7 text-ivory/75">{member.bio}</p> : null}
    </article>
  );
}

function Portrait({ member, featured = false }: { member: TeamMember; featured?: boolean }) {
  return (
    <div className={featured ? "relative" : ""}>
      {featured ? <span className="absolute -top-3 -right-3 bottom-6 left-6 border border-accent/70" /> : null}
      <div
        data-team-clip={featured ? "featured" : "card"}
        className="relative overflow-hidden border border-accent/40"
      >
      <div data-team-parallax>
        <img
          src={member.image}
          alt={member.imageAlt}
          width={900}
          height={1200}
          loading="lazy"
          style={{ objectPosition: member.objectPosition ?? "center 18%" }}
          className="portrait-zoom aspect-[4/5] w-full object-cover"
        />
        </div>
      </div>
    </div>
  );
}
