const paths = {
  route: 'M5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4 M19 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4 M5 15v-2h14V9',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 7v5l3 2',
  document: 'M5 3h9l5 5v13H5z M14 3v6h5 M8 13h8 M8 17h6',
  truck: 'M2 6h12v11H2z M14 10h4l4 4v3h-8 M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4 M18 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4',
  box: 'M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4 M12 11v10',
  check: 'M12 2l8 4v6c0 5-5 8-8 10-3-2-8-5-8-10V6z M8 12l3 3 5-6',
};

export default function DetailList({ items }) {
  return <dl className="sx-detail-list">
    {items.map(([icon, title, description, anchor]) => <div key={title} id={anchor}>
      <dt><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[icon]} /></svg>{title}</dt>
      <dd>{description}</dd>
    </div>)}
  </dl>;
}
