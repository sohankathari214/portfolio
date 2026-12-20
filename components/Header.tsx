import {profile} from '@/lib/content';
export {Header} from './SectionRail';

export function Footer() {
  return (
    <footer id="contact" className="container site-footer">
      <div>
        <h2>Get in touch</h2>
        <a className="email" href={`mailto:${profile.email}`}>{profile.email}</a>
      </div>
      <div className="footer-links">
        <a href={profile.linkedin}>LinkedIn</a>
        {profile.github && <a href={profile.github}>GitHub</a>}
        {profile.resume && <a href={profile.resume}>Résumé</a>}
      </div>
    </footer>
  );
}
