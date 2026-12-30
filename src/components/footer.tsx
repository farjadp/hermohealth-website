import Image from 'next/image';
import Link from 'next/link';

const groups = [
  { title: 'Product', links: [['Technology', '/technology'], ['Care program', '/care-program'], ['Evidence', '/evidence']] },
  { title: 'Audiences', links: [['For clinicians', '/clinicians'], ['For patients', '/patients'], ['Research', '/research']] },
  { title: 'Company', links: [['About', '/about'], ['Team', '/team'], ['Contact', '/contact']] },
  { title: 'Information', links: [['Privacy', '/privacy'], ['Legal notice', '/legal'], ['Accessibility', '/accessibility']] }
];

export function Footer() {
  return <footer className="site-footer">
    <div className="shell footer-grid">
      <div className="footer-intro">
        <Link href="/" aria-label="HermoHealth home"><Image src="/brand/HermoHealth_horizontal_reverse.svg" alt="HermoHealth" width={230} height={46} loading="eager" /></Link>
        <p>Clarity in tinnitus care.</p>
        <p>A developing clinician-led digital health platform.</p>
      </div>
      {groups.map(group => <div className="footer-group" key={group.title}><h2>{group.title}</h2><ul>{group.links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></div>)}
    </div>
    <div className="shell footer-bottom"><span>© {new Date().getFullYear()} HermoHealth</span><span>Information about a product in development</span></div>
  </footer>;
}
