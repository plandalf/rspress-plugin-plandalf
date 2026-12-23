import {fileURLToPath} from "node:url";
import {element, settings} from "./markup.js";

const names = ["BuyButton","InlineCheckout","DeadlineTimer"];
const component = name => fileURLToPath(new URL("./components/"+name+".js",import.meta.url));

export function pluginPlandalf(options = {}) {
  const config = settings(options,"rspress.config.ts");
  const host = new URL(config.src).hostname;
  function validate() {
    return (tree,file) => {
      const path = (file.path || file.history?.[0] || "page.mdx").split(/[\\/]/).pop();
      function visit(node) {
        if (/^mdxJsx/.test(node.type) && names.includes(node.name)) {
          const props = Object.create(null);
          for (const {name,value} of node.attributes) {
            if (!name || typeof value !== "string" || Object.hasOwn(props,name))
              throw Error(path+" requires unique, quoted Plandalf attributes");
            props[name] = value;
          }
          element(node.name,props,config,path);
          for (const [name,value] of Object.entries({siteHost:host,siteMode:config.mode,sourceFile:path}))
            node.attributes.push({type:"mdxJsxAttribute",name,value});
        }
        node.children?.forEach(visit);
      }
      visit(tree);
    };
  }
  return {
    name:"rspress-plugin-plandalf",
    markdown:{globalComponents:names.map(component),remarkPlugins:[validate]},
    globalUIComponents:config.loadOnEveryPage ? [[component("SiteScript"),{host}]] : []
  };
}
