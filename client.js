"use client";
import {connect} from "./loader.js";
import { createElement as h, useEffect, useRef } from "react";
export function Widget({ src, parts }) {
  const ref = useRef(null);
  useEffect(() => connect(document, src, ref.current), [src]);
  if (!parts) return null;
  const [tag, props, label, align] = parts;
  if (tag === "div") return h(tag, { ...props, ref });
  return h(
    "div",
    { style: { margin: "1em 0", textAlign: align } },
    h(
      tag,
      {
        ...props,
        ref,
        style: {
          float: "none",
          width: "auto",
          height: "auto",
          lineHeight: 1.4,
          background: "#12645d",
          color: "white",
          padding: ".7em 1.3em",
          border: 0,
          borderRadius: 4,
          cursor: "pointer",
        },
      },
      label,
    ),
  );
}
