import type { RspressPlugin } from '@rspress/core';
export declare function pluginPlandalf(options?: {
  /** Deadline timers need your shop's own Plandalf host. */
  host?: string;
  /** Add your site's address in Plandalf under Settings > Advanced > Test domains and connect a Stripe test account. Without both the checkout is live even when you choose Test. */
  mode?: 'live' | 'test';
  loadOnEveryPage?: boolean;
}): RspressPlugin;
