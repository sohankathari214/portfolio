import {Pennant} from '@/components/Pennant';
import {Skidpad} from '@/components/Skidpad';
import Image from 'next/image';
import Link from 'next/link';
import {awards, moreProjects, profile, projects} from '@/lib/content';
import {demoStills} from '@/lib/demo-stills';

const [featured, speakSmart, racing, ...otherWork] = projects;

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="home">
      <section id="intro" className="intro" aria-labelledby="intro-title">
        <Image className="skyline" src="/images/pittsburgh.webp" alt="" fill unoptimized fetchPriority="high" loading="eager"/>
        <div className="hero-copy">
          <p className="campus"><Pennant/> Carnegie Mellon University</p>
          <h1 id="intro-title">{profile.name}</h1>
          <p className="degree">B.S. in Computer Science <span>Class of 2029 · 4.0 GPA</span></p>
          <p className="mission">I’m interested in AI and machine learning. I’m always happy to connect with people who are into tech and startups.</p>
          {profile.resume && (
            <a className="button" href={profile.resume} target="_blank" rel="noopener noreferrer">
              See my resume&nbsp; <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </section>
      <section id="work" aria-labelledby="atlas-heading">
        <article className="spotlight container">
          <div>
            <div className="feature-label">Latest project · Nov 2026</div>
            <h2 id="atlas-heading"><Link href="/work/atlas">Atlas</Link></h2>
            <p className="feature-award">{featured.metric} · 400+ participants</p>
            <p className="feature-summary">Our team screened 10,088 health facility records across India so people could check the evidence behind each hospital’s services.</p>
            <Link className="text-link" href="/work/atlas">Read the case study ↗</Link>
          </div>
          <figure className="feature-figure">
            <Link href="/work/atlas">
              <Image {...demoStills.atlas} alt={demoStills.atlas.alt}
                sizes="(max-width: 780px) 90vw, 42vw" loading="eager" fetchPriority="high"/>
            </Link>
            <figcaption>
              <span>Atlas · Facility search</span>
              {featured.loomId && <a href={`https://www.loom.com/share/${featured.loomId}`}>Watch demo ↗</a>}
            </figcaption>
          </figure>
        </article>
        <div className="paper">
        <div className="selected container">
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
        </div>
      </section>

      <section id="more" className="section-split container" aria-labelledby="more-heading">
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

      <section id="awards" className="section-split container" aria-labelledby="awards-heading">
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

      <section id="about" className="biography" aria-labelledby="about-heading">
        <div className="bio-grid container">
        <h2 id="about-heading">About</h2>
        <div className="bio-story">
          <p className="about-copy">I’m a computer science student at Carnegie Mellon and a driverless software developer with Carnegie Mellon Racing. I’ve shipped a speech-feedback platform and an iOS food-label scanner. I&apos;ve also won a state title and mentored 40+ students in speech and debate.</p>
          <p className="about-copy">Speech and debate taught me how much a specific piece of feedback can change the next practice round. I built <Link className="text-link" href="/work/speaksmart">SpeakSmart</Link> so speakers could practice on their own. It combines a transcript with selected video frames to give feedback on both words and delivery.</p>
          <p className="about-copy">I’m also interested in how software handles incomplete information. For <Link className="text-link" href="/work/atlas">Atlas</Link>, I helped build a Databricks SQL pipeline that screened 10,088 health facility records across India. We wanted people to see the evidence behind a hospital’s listing before deciding where to seek care.</p>
          <p className="about-copy">At Carnegie Mellon Racing, I work on a different kind of problem. I build map editors and use Bézier curves to help a driverless car move between turns without an abrupt change in direction.</p>
        </div>
        <div className="bio-tools">
          <p className="education">Carnegie Mellon University · B.S. in Computer Science · Expected May 2029</p>
          <h3 className="skills-title">Technical skills</h3>
          <dl className="skills">
            <div><dt>Languages</dt><dd>Python, C++, C, Java, TypeScript, JavaScript, SQL</dd></div>
            <div><dt>Application development</dt><dd>Next.js, React Native, Expo, Firebase, Vercel</dd></div>
            <div><dt>Machine learning</dt><dd>Multimodal LLM APIs, computer vision, Isolation Forest</dd></div>
          </dl>
        </div>
        </div>
      </section>
      <p className="credit container">Photograph · <a href="https://commons.wikimedia.org/wiki/File:Pittsburgh_dawn_city_pano_2015.jpg">Pittsburgh at dawn by Dllu</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and shaded</p>
    </main>
  );
}
