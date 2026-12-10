import { useLayoutEffect, useRef, useState } from 'react';
import LinkedInLink from './LinkedInLink.jsx';
import './leadership-gallery.css';

const leaders = [
  {
    name: 'Kourosh Eshman', anchor: 'founder-kourosh',
    role: 'Founder & CEO',
    photo: '/assets/leadership/kourosh-eshman.webp',
    bio: 'Kourosh spent years hauling expedited freight as an independent carrier, where he saw how hidden markups and gaps in dispatch support affected both sides of a shipment. He founded Smart Expedite to connect shippers directly with vetted carriers and make pricing visible to both.',
    linkedin: 'https://www.linkedin.com/in/kourosh-eshman-522235b0/',
  },
  {
    name: 'Matt Ghiasi', anchor: 'founder-matt',
    role: 'Co-Founder & Managing Partner, Revenue & Growth',
    photo: '/assets/leadership/matt-ghiasi.webp',
    bio: 'Matt brings more than 30 years of business and operations experience, including managing drivers, fleets and daily routes. At Smart Expedite, he leads revenue and growth and builds relationships with shippers and carriers.',
    linkedin: 'https://www.linkedin.com/in/matt-ghiasi-bsce-msce-276b91a/',
  },
];

export default function LeadershipGallery() {
  const [profile, setProfile] = useState(null);
  const dialog = useRef(null);
  const opener = useRef(null);

  useLayoutEffect(() => {
    if (profile && !dialog.current.open) dialog.current.showModal();
  }, [profile]);

  function closeProfile() {
    dialog.current.close();
    setProfile(null);
    opener.current?.focus({ preventScroll: true });
  }

  return <section className="sx-leadership" aria-labelledby="leadership-heading">
    <div className="container">
      <h2 id="leadership-heading">Leadership</h2>
      <div className="sx-leadership-grid">
        {leaders.map(leader => <button key={leader.name} id={leader.anchor} type="button" className="sx-leader"
          aria-haspopup="dialog" aria-controls="leadership-profile" aria-label={'View profile for ' + leader.name + ', ' + leader.role}
          onClick={event => { opener.current = event.currentTarget; setProfile(leader); }}>
          <img src={leader.photo} width="1024" height="915" loading="lazy" alt="" />
          <span className="sx-leader-caption">
            <strong>{leader.name}</strong>
            <span>{leader.role}</span>
          </span>
        </button>)}
      </div>
    </div>
    <dialog id="leadership-profile" className="sx-leader-dialog" ref={dialog} aria-labelledby="leader-name"
      onCancel={event => { event.preventDefault(); closeProfile(); }}>
      {profile && <>
        <button className="sx-leader-close" type="button" aria-label="Close profile" onClick={closeProfile}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
        <h2 id="leader-name">{profile.name}</h2>
        <p className="sx-leader-role">{profile.role}</p>
        <p className="sx-leader-bio">{profile.bio}</p>
        <LinkedInLink name={profile.name} href={profile.linkedin}>Connect on LinkedIn</LinkedInLink>
      </>}
    </dialog>
  </section>;
}
