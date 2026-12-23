export function connect(doc, src, node) {
  if (!doc.querySelector('script[src="' + src + '"]')) {
    const script = doc.createElement("script");
    script.async = true;
    script.src = src;
    doc.head.appendChild(script);
  }
  return () =>
    queueMicrotask(() => {
      if (!node || node.isConnected) return;
      const handle = doc.defaultView?.plandalf?.from?.(node);
      if (handle?.unmount) handle.unmount();
      else if (handle?.destroy) handle.destroy();
      else handle?.close?.();
    });
}
