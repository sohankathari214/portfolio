import {Pennant} from '@/components/Pennant';
import {Skidpad} from '@/components/Skidpad';
import Image from 'next/image';
import Link from 'next/link';
import {awards, moreProjects, profile, projects} from '@/lib/content';
import {demoStills} from '@/lib/demo-stills';

const [featured, speakSmart, racing, ...otherWork] = projects;

export default function Home() {
  return (
    <main id="main" className="container">
      <section id="intro" className="intro" aria-labelledby="intro-title">
        <div>
          <h1 id="intro-title">{profile.name}</h1>
          <p className="role">
            <Pennant/>
            <span>Carnegie Mellon University<small>B.S. in Computer Science <span className="class-year">Class of 2029 · 4.0 GPA</span></small></span>
          </p>
          <p>I’m a computer science student at Carnegie Mellon and a driverless software developer with Carnegie Mellon Racing. I’ve shipped a speech-feedback platform and an iOS food-label scanner. I&apos;ve also won a state title and mentored 40+ students in speech and debate.</p>
          <div className="intro-actions">
            <a className="button" href="#work">Explore my work ↓</a>
            <a className="text-link" href="#contact">Get in touch</a>
          </div>
        </div>
        <article className="feature">
          <div className="feature-label">Latest project · Nov 2026</div>
          <h2><Link href="/work/atlas">Atlas ↗</Link></h2>
          <div className="feature-award">{featured.metric} · 400+ participants</div>
          <div className="feature-summary">Find nearby health facilities in India and check the evidence behind their services.</div>
          <figure className="feature-figure">
            <Link href="/work/atlas">
              <Image {...demoStills.atlas} alt={demoStills.atlas.alt}
                sizes="(max-width: 780px) 90vw, 42vw" loading="eager" fetchPriority="high"/>
            </Link>
            <figcaption>
              <Link href="/work/atlas">Read the case study</Link>
              {featured.loomId && <a href={`https://www.loom.com/share/${featured.loomId}`}>Watch demo ↗</a>}
            </figcaption>
          </figure>
        </article>
      </section>

      <section id="work" aria-labelledby="featured-title">
        {profile.resume && (
          <a className="resume-bar" href={profile.resume}>
            See my resume <span aria-hidden="true">↗</span>
          </a>
        )}
        <div className="selected">
          <h2 id="featured-title">Selected work</h2>
          <div className="selected-grid">
            <article className="selected-project">
              <figure className="speech-preview">
                <Image
                  {...demoStills.speaksmart}
                  alt={demoStills.speaksmart.alt}
                  sizes="(max-width: 620px) 94vw, 50vw"
                />
                <figcaption>
                  {speakSmart.loomId && <a href={`https://www.loom.com/share/${speakSmart.loomId}`}>Watch the SpeakSmart demo ↗</a>}
                </figcaption>
              </figure>
              <h3><Link href="/work/speaksmart">{speakSmart.name}</Link></h3>
              <p>{speakSmart.summary}</p>
              <p className="proof">{speakSmart.metric}</p>
            </article>
            <article className="selected-project">
              <Skidpad/>
              <h3><Link href="/work/cmr-driverless">{racing.name}</Link></h3>
              <p>{racing.summary}</p>
              <p className="proof">{racing.metric}</p>
            </article>
          </div>
        </div>
      </section>

      <section id="more" className="section-split" aria-labelledby="more-heading">
        <h2 id="more-heading">More projects</h2>
        <div className="project-list">
          {otherWork.map(project => (
            <article key={project.slug}>
              <h3><Link href={`/work/${project.slug}`}>{project.name}</Link></h3>
              <p>{project.summary}</p>
              <p className="proof">{project.metric}</p>
            </article>
          ))}
          {moreProjects.map(project => (
            <article key={project.name} id={project.id}>
              <h3>{project.url ? <a href={project.url}>{project.name}</a> : project.name}</h3>
              <p>{project.description}</p>
              <p className="proof">{project.proof}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="awards" className="section-split" aria-labelledby="awards-heading">
        <h2 id="awards-heading">Awards</h2>
        <ul className="honors">
          {awards.map(award => (
            <li key={award.event}>
              <strong>{award.result}</strong>
              {award.href ? <Link href={award.href}>{award.event}</Link> : <span>{award.event}</span>}
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className="section-split" aria-labelledby="about-heading">
        <h2 id="about-heading">About</h2>
        <div>
          <p className="about-copy">Speech and debate taught me how much a specific piece of feedback can change the next practice round. I built <Link className="text-link" href="/work/speaksmart">SpeakSmart</Link> so speakers could practice on their own. It combines a transcript with selected video frames to give feedback on both words and delivery.</p>
          <p className="about-copy">I’m also interested in how software handles incomplete information. For <Link className="text-link" href="/work/atlas">Atlas</Link>, I helped build a Databricks SQL pipeline that screened 10,088 health facility records across India. We wanted people to see the evidence behind a hospital’s listing before deciding where to seek care.</p>
          <p className="about-copy">At Carnegie Mellon Racing, I work on a different kind of problem. I build map editors and use Bézier curves to help a driverless car move between turns without an abrupt change in direction.</p>
          <p className="education">Carnegie Mellon University · B.S. in Computer Science · Expected May 2029</p>
          <h3 className="skills-title">Technical skills</h3>
          <dl className="skills">
            <div><dt>Languages</dt><dd>Python, C++, C, Java, TypeScript, JavaScript, SQL</dd></div>
            <div><dt>Application development</dt><dd>Next.js, React Native, Expo, Firebase, Vercel</dd></div>
            <div><dt>Machine learning</dt><dd>Multimodal LLM APIs, computer vision, Isolation Forest</dd></div>
          </dl>
        </div>
      </section>
    </main>
  );
}
