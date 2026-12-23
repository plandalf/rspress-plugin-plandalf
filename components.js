import {createElement as h} from "react";
import {element, settings} from "./markup.js";
import {Widget} from "./client.js";

function component(kind) {
  return ({siteHost, siteMode, sourceFile = kind, ...props}) => {
    const config = settings({host:siteHost, ...(siteMode && {mode:siteMode})},sourceFile);
    const parts = element(kind,props,config,sourceFile);
    return h(Widget,{key:JSON.stringify([config.src,parts]),src:config.src,parts});
  };
}

export const BuyButton = component("BuyButton");
export const InlineCheckout = component("InlineCheckout");
export const DeadlineTimer = component("DeadlineTimer");
export function SiteScript({host}) {
  return h(Widget,{src:settings({host},"rspress.config").src});
}
