import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {projects} from '@/lib/content';
import {Visual} from '@/components/Visual';
import {ProjectDemo} from '@/components/ProjectDemo';
import {getDemoStill} from '@/lib/demo-stills';

export function generateStaticParams() {
  return projects.map(project => ({slug: project.slug}));
}

export async function generateMetadata({params}: {params: Promise<{slug: string}>}): Promise<Metadata> {
  const {slug} = await params;
  const project = projects.find(project => project.slug === slug);

  if (!project) notFound();
  const images = ['/opengraph-image'];
  return {
    title: project.name,
    description: project.summary,
    openGraph: {title: `${project.name} | Sohan Kathari`, description: project.summary, images},
    twitter: {card: 'summary_large_image', title: project.name, description: project.summary, images},
  };
}

export default async function CaseStudy({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const project = projects.find(project => project.slug === slug);
  if (!project) notFound();

  const destination = ['allergyshield', 'glucopilot'].includes(slug) ? '/#more' : '/#work';
  const demoUrl = project.loomId && `https://www.loom.com/share/${project.loomId}`;

  return (
    <main id="main" tabIndex={-1} className="container case">
      <Link className="back text-link" href={destination}>Back to work</Link>
      <header className="case-intro">
        <h1>{project.name}</h1>
        <p className="case-summary">{project.summary}</p>
        <p className="case-meta">{project.role} · {project.dates}</p>
      </header>

      <div className="case-overview">
        <div>
          <strong className="proof">{project.metric}</strong>
          {project.contribution && <p>{project.contribution}</p>}
        </div>
        {(demoUrl || project.links?.length) ? (
          <div className="case-actions">
            {demoUrl && <a className="button" href="#demo">Watch demo</a>}
            {project.links?.map(link => (
              <a className="text-link" key={link.url} href={link.url}>{link.label}</a>
            ))}
          </div>
        ) : null}
      </div>

      <div className="case-body">
        <div className="case-story">
          <section><h2>Problem</h2><p>{project.problem}</p></section>
          <section>
            <h2>Implementation</h2>
            {project.built.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </section>
          <section><h2>Result</h2><p>{project.result}</p></section>
        </div>
        <aside className="case-tools">
          <h2>Tools &amp; concepts</h2>
          <ul>{project.technologies.map(technology => <li key={technology}>{technology}</li>)}</ul>
        </aside>
      </div>

      {demoUrl && project.loomId ? (
        <section id="demo" className="case-media" aria-labelledby="demo-title">
          <div className="media-heading">
            <h2 id="demo-title">Project demo</h2>
            <a className="text-link" href={demoUrl}>Open in Loom</a>
          </div>
          <ProjectDemo loomId={project.loomId} name={project.name} poster={getDemoStill(project.slug)}/>
        </section>
      ) : <div className="case-media"><Visual project={project}/></div>}
      <Link className="back text-link case-return" href={destination}>Back to work</Link>
    </main>
  );
}
