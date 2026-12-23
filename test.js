import test from "node:test";
import assert from "node:assert/strict";
import {pluginPlandalf} from "./index.js";
import {element,settings} from "./markup.js";
import {connect} from "./loader.js";

test("site settings, MDX validation and source names",()=>{
  for (const host of ["plandalf.dev","x.plandalf.dev.evil","a/.plandalf.dev",'-a.plandalf.dev'])
    assert.throws(()=>pluginPlandalf({host}),/rspress.config.ts/);
  assert.equal(pluginPlandalf().globalUIComponents.length,0);
  assert.equal(pluginPlandalf({loadOnEveryPage:true}).globalUIComponents.length,1);
  const validate = pluginPlandalf({mode:"test"}).markdown.remarkPlugins[0]();
  function run(name,props) {
    const node = {type:"mdxJsxFlowElement",name,attributes:Object.entries(props).map(([name,value])=>({name,value}))};
    validate(node,{path:"docs/example.mdx"});
    return node.attributes;
  }
  for(const props of [{},{link:"https://shop/"},{link:"../x"},{link:"a",timer:"<bad>"},{link:"a",align:"bad"},{link:"a",siteHost:"evil"}])
    assert.throws(()=>run("BuyButton",props),/example.mdx/);
  assert.throws(()=>run("DeadlineTimer",{timer:"<img>"}),/example.mdx/);
  assert(run("InlineCheckout",{link:"course"}).some(a=>a.name==="siteMode" && a.value==="test"));
  const parts=element("BuyButton",{link:"https://shop.test/c/course/?a=b",timer:"early"},settings(),"page");
  assert.equal(parts[1]["data-plandalf-present"],"course");
  assert.equal(parts[1]["data-plandalf-apply-promo"],"early");
});
test("one async script across routes and cleanup on detach", async () => {
  const scripts = [];
  let count = 0;
  const doc = {
    querySelector: () => scripts[0],
    createElement: () => ({}),
    head: { appendChild: (s) => scripts.push(s) },
    defaultView: {
      plandalf: {
        from: () => ({
          unmount() {
            count++;
          },
        }),
      },
    },
  };
  connect(doc, "src", { isConnected: true })();
  connect(doc, "src", { isConnected: false })();
  await Promise.resolve();
  assert.deepEqual(scripts, [{ async: true, src: "src" }]);
  assert.equal(count, 1);
});
