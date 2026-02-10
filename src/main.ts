import { mount } from "svelte";
import Widget from "./Widget.svelte";
import { parseConfig } from "./config.js";

function init() {
  const scriptEl =
    document.currentScript ??
    document.querySelector<HTMLScriptElement>(
      'script[data-whatsapp], script[data-slack], script[data-linkedin], script[data-telegram], script[data-email], script[data-messenger], script[data-x], script[data-discord], script[data-calendly]',
    );

  if (!scriptEl) return;

  const config = parseConfig(scriptEl as HTMLScriptElement);
  if (config.channels.length === 0) return;

  const container = document.createElement("div");
  container.id = "kleenchat-root";
  document.body.appendChild(container);

  mount(Widget, {
    target: container,
    props: { config },
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
