# Plandalf for Rspress

Add a Buy button to open a Checkout, an inline Checkout to take payment on the page or a Deadline timer to show time remaining. Sellers need a Plandalf account. Free for your first $2k in sales.

Setup guide with screenshots: https://plandalf.com/docs/frameworks/rspress

Visitors load https://<host>/js/plandalf-sdk.js asynchronously once when an element appears, or throughout the site with Load on every page. The script can fetch Checkout and timer data. No API key or server calls to Plandalf. Remove other SDK tags. For restrictive policies see https://plandalf.com/docs/help/troubleshooting#csp.

## Options

Enter a Checkout link (last path segment) or slug in `link`. Enter a Timer slug in `timer` for a Deadline timer or to apply one to a button. Deadline timers need your shop's own Plandalf host. Use admin.plandalf.dev (default) or a subdomain of plandalf.dev.

- Button text (label) defaults to Buy now. CSS class (className) defaults to plandalf-buy.
- Opens as (frame) modal Centred box, slideout Panel from the side, bottom Sheet from the bottom, fullscreen Full screen.
- Shows as (timer frame) inline In the page, bar Floating bar, banner Strip at the top of the page.
- Checkout size (size) standard, compact, wide, fullscreen.
- Alignment (align) left, center, right.
- Mode (mode) leave out for the site default (initially live), live or test. Add your site's address in Plandalf under Settings > Advanced > Test domains and connect a Stripe test account. Without both the checkout is live even when you choose Test.

## Install

In an Rspress project run

```sh
npm install https://github.com/plandalf/rspress-plugin-plandalf/releases/download/v1.0.0/rspress-plugin-plandalf-1.0.0.tgz
```

Add the plugin to rspress.config.ts alongside existing plugins.

```ts
import { defineConfig } from '@rspress/core';
import { pluginPlandalf } from 'rspress-plugin-plandalf';

export default defineConfig({
  plugins: [pluginPlandalf({
    host: 'admin.plandalf.dev',
    mode: 'live',
    loadOnEveryPage: false
  })]
});
```

Use the registered components in .mdx without imports. Reserve these names for Plandalf and use quoted literal attributes.

```mdx
<BuyButton link="course" label="Join now" frame="slideout" size="wide" align="center" />

<InlineCheckout link="course" />

<DeadlineTimer timer="spring" frame="bar" />
```

Build with rspress build. Server output contains the elements. The browser loads the script after hydration and retains it across page changes. Remove the component calls and plugin configuration before npm uninstall rspress-plugin-plandalf. Rebuild your site.

Tested Node 24.15.0, Rspress 2.2.0 and React 19.3.1 with npm test, npm run lint, static builds, and a built site in Chrome at 1280 and 390 pixels, including moving between pages. No test payment was made. MIT licence.
