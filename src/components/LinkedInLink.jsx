import './linkedin-link.css';

export default function LinkedInLink({
  href = 'https://www.linkedin.com/company/smart-expedite-inc/',
  name = 'Smart Expedite Inc.',
  iconClassName,
  children,
}) {
  return <a className="sx-linkedin-link" href={href} target="_blank" rel="noopener noreferrer"
    aria-label={name + ' on LinkedIn (opens in a new tab)'}>
    <img className={iconClassName} src="/assets/linkedin.svg" width="22" height="22" alt="" />
    {children}
  </a>;
}
