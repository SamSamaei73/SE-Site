import { usePageBehaviors } from '../hooks/usePageBehaviors.js';

export default function Layout({ children, variant }) {
  usePageBehaviors();
  return <main id="main" tabIndex={-1} className={variant === 'app' ? 'sx-legal' : undefined}>{children}</main>;
}
