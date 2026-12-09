import SiteHeader from './SiteHeader.jsx';
import SiteFooter from './SiteFooter.jsx';
import { usePageBehaviors } from '../hooks/usePageBehaviors.js';

/** Shared shell for the internal public pages: same header, footer and theme as the homepage. */
export default function Layout({ children, variant }) {
  const className = variant === 'app' ? 'sx-legal' : '';
  usePageBehaviors();
  return (
    <div className={`sx sx-site ${className}`.trim()}>
      <a className="sx-skip" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}
