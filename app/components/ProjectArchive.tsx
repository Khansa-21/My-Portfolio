"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code2 } from "lucide-react";
import { projects } from "@/app/data/projects";

const practiceProjects = [
  {
    name: "YouTube-inspired interface",
    description:
      "A responsive video-platform interface built while learning layout, navigation, and JavaScript interactions.",
    stack: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://khansa-21.github.io/Youtube-like-clone/",
    sourceUrl: "https://github.com/Khansa-21/Youtube-like-clone",
  },
  {
    name: "Spotify-inspired interface",
    description:
      "A music-platform interface focused on page structure, visual hierarchy, and responsive CSS layout practice.",
    stack: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://khansa-21.github.io/spotify-clone/",
    sourceUrl: "https://github.com/Khansa-21/spotify-clone",
  },
];


const archiveItems = [
  ...projects,
  {
    number: "07",
    title: "Interface studies",
    status: "Earlier UI practice",
  },
];

function PracticeDetail() {
  return (
    <article className="project-detail">
      <div className="project-detail-top">
        <div>
          <p className="project-status">Earlier UI practice</p>
          <h3>Interface studies</h3>
          <p className="project-category">
            HTML, CSS, and JavaScript foundations
          </p>
        </div>

        <p className="project-role">
          <span>Focus</span>
          Responsive interface work
        </p>
      </div>

      <div className="grid gap-4 py-6 md:grid-cols-2">
        {practiceProjects.map((item) => (
          <article
            key={item.name}
            className="border border-[var(--line)] bg-[var(--surface)] p-5"
          >
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[var(--gold)]">
              UI practice
            </p>

            <h4 className="mt-3 font-serif text-2xl text-[var(--foreground)]">
              {item.name}
            </h4>

            <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
              {item.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {item.stack.map((skill) => (
                <span
                  key={skill}
                  className="border border-[var(--line)] px-2 py-1 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-[var(--gold)]"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="mt-6 flex gap-4">
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[var(--foreground)] hover:text-[var(--gold)]"
              >
                Live demo
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>

              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[var(--muted)] hover:text-[var(--gold)]"
              >
                Source
                <Code2 size={14} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </article>
  );
}

export default function ProjectArchive() {
  const [activeIndex, setActiveIndex] = useState(0);

  const isPractice = activeIndex === projects.length;
  const project = projects[activeIndex] ?? projects[0];

  function selectProject(index: number) {
    setActiveIndex(index);
  }

  return (
    <section id="projects" className="project-archive scroll-mt-32">
      <div className="project-archive-inner">
        <div className="project-archive-heading">
          <div className="project-kicker">
            <span>02 / Selected work</span>
            <i />
          </div>

          <h2>
            Projects built to solve
            <em> real problems.</em>
          </h2>

          <p>
            From campus bookings to AI-assisted workflows, each project turns a
            clear need into usable software.
          </p>
        </div>

        <div className="project-shell">
          <aside className="project-index">
            <p className="project-index-label">Project index</p>

            <div>
              {archiveItems.map((item, index) => {
                const active = activeIndex === index;

                return (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() => selectProject(index)}
                    aria-pressed={active}
                    className={`project-index-button ${
                      active ? "is-active" : ""
                    }`}
                  >
                    <span className="project-index-number">{item.number}</span>

                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.status}</small>
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {isPractice ? (
            <PracticeDetail />
          ) : (
            <article className="project-detail">
              <div className="project-detail-top">
                <div>
                  <p className="project-status">{project.status}</p>
                  <h3>{project.title}</h3>
                  <p className="project-category">{project.category}</p>
                </div>

                <p className="project-role">
                  <span>Role</span>
                  {project.role}
                </p>
              </div>

              <div className="project-overview">
                <div className="relative aspect-video overflow-hidden border border-[var(--line)] bg-[#0e0a10]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    loading="eager"
                    sizes="(min-width: 700px) 34vw, 100vw"
                    className="h-full w-full object-cover object-top transition duration-500 hover:scale-[1.03]"
                  />

                  <span className="absolute bottom-3 left-3 border border-white/20 bg-black/70 px-3 py-2 text-[0.58rem] font-bold uppercase tracking-[0.13em] text-[#FFF8EA] backdrop-blur-md">
                    {project.status}
                  </span>
                </div>

                <div className="project-overview-copy">
                  <p className="project-description">{project.description}</p>

                  <div className="project-stack">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="project-why-glass">
                <div className="project-why-glass-inner">
                  <div className="relative border-l-2 border-[var(--gold)] pl-4">
                    <p className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-[var(--gold)]">
                      Why it matters
                    </p>

                    <p className="mt-1.5 text-sm leading-6 text-[var(--muted)]">
                      {project.whyItMatters}
                    </p>
                  </div>
                </div>
              </div>

              <div className="project-detail-footer">
                <div className="project-notes">
                  {project.notes.map((note) => (
                    <span key={note}>{note}</span>
                  ))}
                </div>

                <div className="project-links">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="project-source-link"
                  >
                    <span>Project details</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-live-link"
                    >
                      Live application
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}

                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-source-link"
                  >
                    <span>{project.sourceLabel ?? "Source code"}</span>
                    <Code2 size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
