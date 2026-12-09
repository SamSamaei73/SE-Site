import { useEffect, useState } from 'react';

/**
 * "On this page" navigation for long policy documents. Built from the document's
 * own headings after render, so the legal text itself is untouched; headings
 * without an id get a stable one from their text.
 */
export default function LegalToc() {
  const [items, setItems] = useState([]);
  const [active, setActive] = useState('');

  useEffect(() => {
    const heads = [...document.querySelectorAll('.legal-content h2, .legal-content h3')];
    const seen = new Set();
    const list = heads.map(h => {
      if (!h.id) {
        let id = h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'section';
        while (seen.has(id) || document.getElementById(id)) id += '-x';
        h.id = id;
      }
      seen.add(h.id);
      return { id: h.id, text: h.textContent.trim(), sub: h.tagName === 'H3' };
    });
    setItems(list);
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-90px 0px -70% 0px' }
    );
    heads.forEach(h => io.observe(h));
    return () => io.disconnect();
  }, []);

  if (items.length < 3) return null;
  return (
    <nav className="sx-toc" aria-label="On this page">
      <h2>On this page</h2>
      <ol>
        {items.map(i => (
          <li key={i.id} className={i.sub ? 'is-sub' : undefined}>
            <a href={`#${i.id}`} aria-current={active === i.id ? 'true' : undefined}>{i.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
