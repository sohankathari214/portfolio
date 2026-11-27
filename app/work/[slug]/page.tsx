import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {projects} from '@/lib/content';
import {Visual} from '@/components/Visual';

export function generateStaticParams() {
  return projects.map(project => ({slug: project.slug}));
}

export async function generateMetadata({params}: {params: Promise<{slug: string}>}): Promise<Metadata> {
  const {slug} = await params;
  const project = projects.find(project => project.slug === slug);

  return {
    title: project?.name,
    description: project?.summary,
    openGraph: {title: `${project?.name} | Sohan Kathari`, description: project?.summary},
    twitter: {card: 'summary_large_image', title: project?.name, description: project?.summary},
  };
}

export default async function Case({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const project = projects.find(project => project.slug === slug);
  if (!project) notFound();

  return (
    <main id="main" className="container case">
      <Link className="back" href="/#work">← Selected work</Link>
      <div className="case-intro">
        <p className="eyebrow">ENGINEERING CASE STUDY</p>
        <h1>{project.name}</h1>
        <p className="summary">{project.summary}</p>
        <div className="case-meta">
          <span>{project.role}</span>
          <span>{project.dates}</span>
        </div>
      </div>
      {project.loomId ? (
        <figure className="case-demo">
          <iframe
            src={`https://www.loom.com/embed/${project.loomId}`}
            title={`${project.name} demo`}
            loading="lazy"
            allowFullScreen
          />
          <figcaption>
            <a href={`https://www.loom.com/share/${project.loomId}`}>
              Watch the {project.name} demo on Loom ↗
            </a>
          </figcaption>
        </figure>
      ) : <Visual project={project}/>}
      <div className="case-body">
        <aside>
          <strong className="metric">{project.metric}</strong>
          {project.links?.map(link => (
            <p key={link.url}><a href={link.url}>{link.label} ↗</a></p>
          ))}
          <p className="eyebrow">TOOLS &amp; CONCEPTS</p>
          {project.technologies.map(technology => <p key={technology}>{technology}</p>)}
        </aside>
        <div>
          <section><h2>Problem</h2><p>{project.problem}</p></section>
          <section>
            <h2>Implementation</h2>
            {project.built.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </section>
          <section><h2>Result</h2><p>{project.result}</p></section>
          <Link className="back" href="/#work">← Back to selected work</Link>
        </div>
      </div>
    </main>
  );
}
