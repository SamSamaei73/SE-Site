import { indicativeEstimateCents } from './indicativePricing.js';

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export default function QuoteEstimate({ values, routing, headingRef }) {
  const { pickup, delivery, route } = routing;
  const total = indicativeEstimateCents(route.value?.miles, values.equipment, Number(values.weight));
  let result;
  if (values.equipment === 'help') result = 'Equipment review needed';
  else if (pickup.error || delivery.error || route.error) result = 'Driving route unavailable';
  else if (pickup.loading || delivery.loading || route.loading) result = 'Calculating route…';
  else if (!route.value?.miles) result = 'A driving route is required';
  else if (total === null) result = 'Load requires review';
  else result = usd.format(total / 100);

  return <>
    <h2 className="sx-result-label" tabIndex={-1} ref={headingRef}>
      <span>Average estimate</span>{total !== null && <small> (modeled)</small>}
    </h2>
    <div className="sx-result-price" role="status" title="Modeled using road miles and the selected equipment">{result}</div>
    {total !== null && <p className="sx-fine">Indicative price — get your final quote in your account</p>}
  </>;
}
