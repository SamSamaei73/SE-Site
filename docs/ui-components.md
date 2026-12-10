# Shared UI components

Reusable TypeScript components live in `src/components/ui`. Both Vite and TypeScript resolve `@/` to `src/`. The `ui` alias in `components.json` gives the shadcn CLI the same destination, so generated components and example imports agree. The existing page components remain in `src/components` and `src/pages`.

Run `npm ci` in this checkout to install the configured dependencies. Run `npm run dev` for the preview, `npm run typecheck` for TypeScript, and `npm run build` to build and prerender the marketing site.

Tailwind utilities are generated from the UI directory through `@tailwindcss/vite` and `src/styles/ui.css`. Component-specific visual styles sit next to their TSX files. The website’s existing styles in `src/styles` supply the shared theme and reset. For additional registry components use `npx shadcn@latest add <component>` from the repository root. For an unconfigured Vite project, follow the existing-project steps and run `npx shadcn@latest init`. [shadcn Vite setup](https://ui.shadcn.com/docs/installation/vite)

The shared header passes its existing sign-in URL to `LiquidMetalButton`. A native anchor handles navigation, and the CSS rim renders immediately. The Paper Design shader loads for a visible control when motion is enabled.

Carriers passes its existing per-load payout data and registration URL to `VitraPricing`. The subscription example and button example live in `src/components/ui/demos`. The locally served container-terminal photograph is from [Unsplash](https://images.unsplash.com/photo-1494412519320-aa613dfb7738).
