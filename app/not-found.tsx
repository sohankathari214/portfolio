import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="container case">
      <h1>Page not found</h1>
      <p className="case-summary">This link may be out of date.</p>
      <Link href="/#work" className="button case-return">Browse projects</Link>
    </main>
  );
}
