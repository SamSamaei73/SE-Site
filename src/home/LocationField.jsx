import { useEffect, useRef, useState } from 'react';
import { highlight, localCities, mergeSuggestions, searchPhoton } from './locationSearch.js';

const KIND_ICON = { city: 'city', address: 'pin', street: 'road', zip: 'pin' };

function Icon({ kind }) {
  const name = KIND_ICON[kind] || 'pin';
  return <svg className={'sx-loc-icon is-' + name} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
    {name === 'city' && <path d="M4 20V9l5-3v14M9 20V4l6 3v13M15 20v-8l5 2v6M3 20h18M12 10h0M12 14h0" />}
    {name === 'road' && <path d="M8 3 4 21M16 3l4 18M12 5v3M12 11v3M12 17v3" />}
    {name === 'pin' && <><path d="M12 21s7-6.6 7-11.5A7 7 0 0 0 5 9.5C5 14.4 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.4" /></>}
  </svg>;
}

// ZIP, city, "city, ST" or street address. Instant city matches from the first
// keystroke, remote results after a short pause; older searches are cancelled.
export default function LocationField({ id, label, kind, text, place, onText, onPlace, error, status, describedBy }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [remote, setRemote] = useState({ query: '', items: [], failed: false });
  const blurTimer = useRef(null);
  const query = text.trim();
  const isNumeric = /^\d/.test(query) && !/^\d+\s+\D/.test(query);

  useEffect(() => {
    if (place || query.length < 3 || isNumeric) return;
    const controller = new AbortController();
    const timer = setTimeout(() => {
      searchPhoton(query, controller.signal).then(
        items => setRemote({ query, items, failed: false }),
        err => { if (err.name !== 'AbortError') setRemote({ query, items: [], failed: true }); },
      );
    }, 220);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [query, place, isNumeric]);

  const local = !place && query && !isNumeric ? localCities(query) : [];
  const fresh = remote.query === query ? remote.items : [];
  const items = place || !query ? [] : isNumeric ? [] : mergeSuggestions(query, local, fresh);
  const searching = !place && query.length >= 3 && !isNumeric && remote.query !== query;
  const listId = id + '-list';
  const fullZip = isNumeric && /^\d{5}/.test(query);
  const showList = open && !place && query && !fullZip && (items.length > 0 || isNumeric || (!searching && query.length >= 3));
  const current = active >= 0 && active < items.length ? active : -1;

  function choose(item) {
    onPlace(item);
    onText(item.label);
    setOpen(false);
    setActive(-1);
  }

  function onKeyDown(event) {
    if (event.key === 'ArrowDown') { event.preventDefault(); setOpen(true); setActive(i => Math.min(items.length - 1, i + 1)); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); setActive(i => Math.max(-1, i - 1)); }
    else if (event.key === 'Enter' && showList && current >= 0) { event.preventDefault(); choose(items[current]); }
    else if (event.key === 'Escape' && showList) { event.preventDefault(); setOpen(false); }
  }

  return <div className={'sx-field sx-loc' + (error ? ' has-error' : '') + (place ? ' is-chosen' : '')}>
    <label htmlFor={id}>{label}</label>
    <span className={'sx-loc-box is-' + kind}>
      <input id={id} type="text" role="combobox" autoComplete="off" spellCheck="false"
        placeholder="ZIP, city or street address" value={text}
        aria-autocomplete="list" aria-expanded={Boolean(showList)} aria-controls={listId}
        aria-activedescendant={current >= 0 ? listId + '-' + current : undefined}
        aria-invalid={error ? 'true' : undefined} aria-describedby={describedBy}
        onChange={event => { onText(event.target.value); if (place) onPlace(null); setOpen(true); setActive(-1); }}
        onFocus={() => { clearTimeout(blurTimer.current); setOpen(true); }}
        onBlur={() => { blurTimer.current = setTimeout(() => setOpen(false), 120); }}
        onKeyDown={onKeyDown} />
      {status && <span className="sx-loc-status" aria-hidden="true">{status}</span>}
    </span>
    <ul id={listId} role="listbox" aria-label={label + ' suggestions'} className="sx-loc-list" hidden={!showList}>
      {items.map((item, index) => <li key={item.id} id={listId + '-' + index} role="option" aria-selected={index === current}
        className={index === current ? 'is-active' : undefined}
        onMouseDown={event => event.preventDefault()} onMouseEnter={() => setActive(index)} onClick={() => choose(item)}>
        <Icon kind={item.kind} />
        <span className="sx-loc-text">
          <span className="sx-loc-primary">{highlight(item.primary, query).map((part, i) => part.mark ? <mark key={i}>{part.text}</mark> : part.text)}</span>
          {item.secondary && <span className="sx-loc-secondary">{item.secondary}</span>}
        </span>
      </li>)}
      {isNumeric && <li className="sx-loc-note" role="presentation">Keep typing the five-digit ZIP Code</li>}
      {!isNumeric && searching && <li className="sx-loc-note" role="presentation"><span className="sx-loc-dots" />Searching streets and places…</li>}
      {!isNumeric && !searching && remote.failed && <li className="sx-loc-note" role="presentation">Address search is unavailable. Pick a city or enter a ZIP Code.</li>}
      {!isNumeric && !searching && !remote.failed && !items.length && <li className="sx-loc-note" role="presentation">No US match. Check the spelling or enter a ZIP Code.</li>}
    </ul>
  </div>;
}
