<svelte:head>
  <title>Widget Builder — KleenChat</title>
  <meta name="description" content="Build and preview your KleenChat widget. Copy the embed snippet." />
</svelte:head>

<script lang="ts">
  const CHANNELS = [
    { id: "whatsapp", label: "WhatsApp", placeholder: "https://wa.me/1234567890" },
    { id: "slack", label: "Slack", placeholder: "https://join.slack.com/..." },
    { id: "linkedin", label: "LinkedIn", placeholder: "https://linkedin.com/in/you" },
    { id: "telegram", label: "Telegram", placeholder: "https://t.me/username" },
    { id: "email", label: "Email", placeholder: "mailto:hello@example.com" },
    { id: "messenger", label: "Messenger", placeholder: "https://m.me/pagename" },
    { id: "x", label: "X", placeholder: "https://x.com/handle" },
    { id: "discord", label: "Discord", placeholder: "https://discord.gg/invite" },
    { id: "calendly", label: "Calendly", placeholder: "https://calendly.com/you" },
  ] as const;

  let channelUrls: Record<string, string> = $state({});
  let heading = $state("");
  let subtitle = $state("");
  let fabHeading = $state("");
  let fabSubtitle = $state("");
  let ctaLabel = $state("");
  let ctaUrl = $state("");
  let primaryColor = $state("#6366f1");
  let copied = $state(false);
  let iframeEl: HTMLIFrameElement | undefined = $state();

  const snippet = $derived(generateSnippet());
  const previewHtml = $derived(generatePreviewHtml());

  $effect(() => {
    if (!iframeEl || !previewHtml) return;
    const doc = iframeEl.contentDocument;
    if (!doc) return;
    doc.open();
    doc.write(previewHtml);
    doc.close();
  });

  function generatePreviewHtml(): string {
    const dataAttrs = CHANNELS.map((ch) => {
      const url = channelUrls[ch.id];
      return url ? ` data-${ch.id}="${url}"` : "";
    })
      .filter(Boolean)
      .join("");

    if (!dataAttrs)
      return `<html><body style="display:flex;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;color:#9ca3af;font-size:14px;text-align:center"><p>Add a channel URL<br/>to see the preview</p></body></html>`;

    const config: Record<string, unknown> = {};
    if (heading) config.heading = heading;
    if (subtitle) config.subtitle = subtitle;
    if (fabHeading) config.fabHeading = fabHeading;
    if (fabSubtitle) config.fabSubtitle = fabSubtitle;
    if (ctaLabel) config.ctaLabel = ctaLabel;
    if (ctaUrl) config.ctaUrl = ctaUrl;
    if (primaryColor !== "#6366f1") config.theme = { primaryColor };

    return `<!DOCTYPE html>
<html><head><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;height:100vh">
<script>window.kleenchat = ${JSON.stringify(config)};<\/script>
<script src="/widget.js"${dataAttrs} defer><\/script>
</body></html>`;
  }

  function generateSnippet(): string {
    const hasAdvanced =
      heading || subtitle || fabHeading || fabSubtitle || ctaLabel || primaryColor !== "#6366f1";

    const dataAttrs = CHANNELS.map((ch) => {
      const url = channelUrls[ch.id];
      return url ? `\n  data-${ch.id}="${url}"` : "";
    })
      .filter(Boolean)
      .join("");

    if (!dataAttrs) return "<!-- Add at least one channel URL -->";

    let result = "";

    if (hasAdvanced) {
      const config: Record<string, unknown> = {};
      if (heading) config.heading = heading;
      if (subtitle) config.subtitle = subtitle;
      if (fabHeading) config.fabHeading = fabHeading;
      if (fabSubtitle) config.fabSubtitle = fabSubtitle;
      if (ctaLabel) config.ctaLabel = ctaLabel;
      if (ctaUrl) config.ctaUrl = ctaUrl;
      if (primaryColor !== "#6366f1") config.theme = { primaryColor };

      result += `<script>\n  window.kleenchat = ${JSON.stringify(config, null, 2).replace(/\n/g, "\n  ")};\n<\/script>\n`;
    }

    result += `<script\n  src="https://unpkg.com/kleenchat/widget.js"${dataAttrs}\n  defer>\n<\/script>`;
    return result;
  }

  async function copySnippet() {
    await navigator.clipboard.writeText(snippet);
    copied = true;
    setTimeout(() => (copied = false), 2000);
  }
</script>

<main class="builder">
  <div class="builder-header">
    <h1>Widget Builder</h1>
    <p>Configure your widget visually, then copy the embed snippet.</p>
  </div>

  <div class="builder-layout">
    <div class="builder-form">
      <fieldset>
        <legend>Channels</legend>
        {#each CHANNELS as channel}
          <label class="field">
            <span class="field-label">{channel.label}</span>
            <input
              type="url"
              placeholder={channel.placeholder}
              bind:value={channelUrls[channel.id]}
            />
          </label>
        {/each}
      </fieldset>

      <fieldset>
        <legend>Appearance</legend>
        <label class="field">
          <span class="field-label">Modal heading</span>
          <input type="text" placeholder="Chat with us" bind:value={heading} />
        </label>
        <label class="field">
          <span class="field-label">Modal subtitle</span>
          <input type="text" placeholder="Pick your preferred channel" bind:value={subtitle} />
        </label>
        <label class="field">
          <span class="field-label">Fab heading</span>
          <input type="text" placeholder="Need help?" bind:value={fabHeading} />
        </label>
        <label class="field">
          <span class="field-label">Fab subtitle</span>
          <input type="text" placeholder="We typically reply in minutes" bind:value={fabSubtitle} />
        </label>
        <label class="field">
          <span class="field-label">Primary color</span>
          <div class="color-input">
            <input type="color" bind:value={primaryColor} />
            <input type="text" bind:value={primaryColor} class="color-text" />
          </div>
        </label>
      </fieldset>

      <fieldset>
        <legend>CTA Button (optional)</legend>
        <label class="field">
          <span class="field-label">Label</span>
          <input type="text" placeholder="Book a demo" bind:value={ctaLabel} />
        </label>
        <label class="field">
          <span class="field-label">URL</span>
          <input type="url" placeholder="https://cal.com/you" bind:value={ctaUrl} />
        </label>
      </fieldset>
    </div>

    <div class="builder-output">
      <div class="preview-card">
        <div class="preview-header">
          <h3>Live preview</h3>
        </div>
        <div class="preview-frame">
          <iframe bind:this={iframeEl} title="Widget preview"></iframe>
        </div>
      </div>

      <div class="output-card">
        <div class="output-header">
          <h3>Embed snippet</h3>
          <button class="copy-btn" onclick={copySnippet}>
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
        <pre><code>{snippet}</code></pre>
      </div>

      <p class="output-hint">
        Paste this into your HTML, right before the closing <code>&lt;/body&gt;</code> tag.
      </p>
    </div>
  </div>
</main>

<style>
  .builder {
    max-width: 1000px;
    margin: 0 auto;
    padding: 48px 24px;
  }

  .builder-header {
    margin-bottom: 32px;
  }

  .builder-header h1 {
    font-size: 2rem;
    font-weight: 800;
  }

  .builder-header p {
    color: #6b7280;
    margin-top: 4px;
  }

  .builder-layout {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 32px;
    align-items: start;
  }

  fieldset {
    border: 1px solid #e5e7eb;
    border-radius: 14px;
    padding: 20px;
    margin-bottom: 16px;
    background: white;
  }

  legend {
    font-weight: 600;
    font-size: 14px;
    padding: 0 8px;
    color: #374151;
  }

  .field {
    display: block;
    margin-bottom: 12px;
  }

  .field:last-child {
    margin-bottom: 0;
  }

  .field-label {
    display: block;
    font-size: 13px;
    font-weight: 500;
    color: #6b7280;
    margin-bottom: 4px;
  }

  input[type="text"],
  input[type="url"] {
    width: 100%;
    padding: 8px 12px;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    font-size: 13px;
    font-family: inherit;
    transition: border-color 0.15s;
    outline: none;
  }

  input[type="text"]:focus,
  input[type="url"]:focus {
    border-color: #a5b4fc;
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  }

  .color-input {
    display: flex;
    gap: 8px;
    align-items: center;
  }

  input[type="color"] {
    width: 36px;
    height: 36px;
    padding: 2px;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    cursor: pointer;
  }

  .color-text {
    flex: 1;
  }

  .preview-card {
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 14px;
    overflow: hidden;
    margin-bottom: 16px;
  }

  .preview-header {
    display: flex;
    align-items: center;
    padding: 14px 20px;
    border-bottom: 1px solid #f3f4f6;
  }

  .preview-header h3 {
    font-size: 14px;
    font-weight: 600;
  }

  .preview-frame {
    background: #f9fafb;
    height: 400px;
    position: relative;
  }

  .preview-frame iframe {
    width: 100%;
    height: 100%;
    border: none;
  }

  .output-card {
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 14px;
    overflow: hidden;
    position: sticky;
    top: 20px;
  }

  .output-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 20px;
    border-bottom: 1px solid #f3f4f6;
  }

  .output-header h3 {
    font-size: 14px;
    font-weight: 600;
  }

  .copy-btn {
    all: unset;
    font-size: 13px;
    font-weight: 500;
    color: #6366f1;
    cursor: pointer;
    padding: 4px 12px;
    border-radius: 6px;
    transition: background 0.15s;
  }

  .copy-btn:hover {
    background: #f5f3ff;
  }

  .output-card pre {
    padding: 16px 20px;
    overflow-x: auto;
    background: #1e1e2e;
    margin: 0;
  }

  .output-card code {
    font-family: "SF Mono", "Fira Code", monospace;
    font-size: 12px;
    line-height: 1.6;
    color: #cdd6f4;
    white-space: pre-wrap;
    word-break: break-all;
  }

  .output-hint {
    margin-top: 12px;
    font-size: 13px;
    color: #9ca3af;
  }

  .output-hint code {
    background: #f3f4f6;
    padding: 1px 4px;
    border-radius: 3px;
    font-size: 12px;
    color: #7c3aed;
  }

  @media (max-width: 768px) {
    .builder-layout {
      grid-template-columns: 1fr;
    }

    .output-card {
      position: static;
    }
  }
</style>
