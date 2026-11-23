import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Code2 } from "lucide-react";
import { projects } from "@/app/data/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {};
  }

  return {
    title: `${project.title} | Khansa Ehsan`,
    description: `${project.description} Built by Khansa Ehsan using ${project.stack.join(", ")}.`,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      type: "website",
      url: `/projects/${project.slug}`,
      title: `${project.title} | Khansa Ehsan`,
      description: project.description,
      images: [{ url: project.image, alt: project.imageAlt }],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: project.title,
        description: project.description,
        url: `https://www.khansaehsan.cv/projects/${project.slug}`,
        image: `https://www.khansaehsan.cv${project.image}`,
        author: {
          "@type": "Person",
          name: "Khansa Ehsan",
          url: "https://www.khansaehsan.cv/",
        },
        keywords: project.stack.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.khansaehsan.cv/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: "https://www.khansaehsan.cv/#projects",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: `https://www.khansaehsan.cv/projects/${project.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen overflow-hidden bg-transparent text-[var(--foreground)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-10 lg:px-16 lg:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-[var(--muted)]">
          <ol className="flex items-center gap-2">
            <li><Link href="/" className="hover:text-[var(--gold)]">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/#projects" className="hover:text-[var(--gold)]">Projects</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-[var(--foreground)]">{project.title}</li>
          </ol>
        </nav>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--gold)]">
              Project {project.number} / {project.category}
            </p>
            <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[0.95] sm:text-7xl">
              {project.title}
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-[var(--muted)]">
              {project.description}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-px border border-[var(--line)] bg-[var(--line)]">
            <div className="bg-[var(--surface)] p-5">
              <dt className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">Role</dt>
              <dd className="mt-2 font-semibold">{project.role}</dd>
            </div>
            <div className="bg-[var(--surface)] p-5">
              <dt className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">Status</dt>
              <dd className="mt-2 font-semibold">{project.status}</dd>
            </div>
          </dl>
        </div>

        <div className="relative mt-12 aspect-video overflow-hidden border border-[var(--line)]">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 1120px, calc(100vw - 3rem)"
            className="object-cover object-top"
          />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_0.45fr]">
          <section>
            <h2 className="font-display text-4xl">Why it matters</h2>
            <p className="mt-5 leading-7 text-[var(--muted)]">{project.whyItMatters}</p>

            <h2 className="mt-12 font-display text-4xl">Key features</h2>
            <ul className="mt-5 space-y-3">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="border-l-2 border-[var(--gold)] pl-4 leading-7 text-[var(--muted)]">
                  {highlight}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 font-display text-4xl">System design</h2>
            <div className="mt-5 grid gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-3">
              {project.architecture.map((layer, index) => (
                <article key={layer.title} className="bg-[var(--surface)] p-5">
                  <p className="text-xs text-[var(--gold)]">0{index + 1}</p>
                  <h3 className="mt-2 font-display text-2xl">{layer.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{layer.detail}</p>
                </article>
              ))}
            </div>

            <h2 className="mt-10 font-display text-3xl">Implementation and outcome</h2>
            <div className="mt-px grid gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2">
              {project.systemDetails.map(([label, detail]) => (
                <article key={label} className="bg-[var(--surface)] p-5">
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--gold)]">{label}</h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{detail}</p>
                </article>
              ))}
            </div>
          </section>

          <aside>
            <h2 className="font-display text-3xl">Technology</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span key={item} className="border border-[var(--line)] px-3 py-2 text-xs text-[var(--gold)]">
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between border border-[var(--gold)] px-5 py-3 text-sm font-bold uppercase tracking-[0.1em]"
                >
                  Live application
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between border border-[var(--line)] px-5 py-3 text-sm font-bold uppercase tracking-[0.1em]"
              >
                {project.sourceLabel}
                <Code2 size={16} aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>

        <Link href="/#projects" className="mt-16 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-[var(--gold)]">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to projects
        </Link>
      </div>
    </main>
  );
}
