// Server entry used only at build time to prerender the homepage to HTML.
import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import App from './App.jsx';
import * as routes from './seo/routes.js';

export { routes };

export async function render(url) {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return html;
}
