<svelte:head>
  <title>Docs — KleenChat</title>
  <meta name="description" content="KleenChat documentation. Learn how to add the chat widget to your site." />
</svelte:head>

<main class="docs">
  <h1>Documentation</h1>

  <section>
    <h2 id="quick-start">Quick Start</h2>
    <p>Add one script tag to your HTML. That's it.</p>
    <pre><code>&lt;script
  src="https://unpkg.com/kleenchat/widget.js"
  data-whatsapp="https://wa.me/1234567890"
  data-slack="https://join.slack.com/..."
  defer&gt;
&lt;/script&gt;</code></pre>
    <p>The widget auto-detects channels from <code>data-*</code> attributes and shows the correct icons.</p>
  </section>

  <section>
    <h2 id="channels">Supported Channels</h2>
    <p>Add any combination of these as <code>data-&#123;channel&#125;="&#123;url&#125;"</code> attributes:</p>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Channel</th>
            <th>Attribute</th>
            <th>Example URL</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>WhatsApp</td><td><code>data-whatsapp</code></td><td><code>https://wa.me/1234567890</code></td></tr>
          <tr><td>Slack</td><td><code>data-slack</code></td><td><code>https://join.slack.com/...</code></td></tr>
          <tr><td>LinkedIn</td><td><code>data-linkedin</code></td><td><code>https://linkedin.com/in/you</code></td></tr>
          <tr><td>Telegram</td><td><code>data-telegram</code></td><td><code>https://t.me/username</code></td></tr>
          <tr><td>Email</td><td><code>data-email</code></td><td><code>mailto:hello@example.com</code></td></tr>
          <tr><td>Messenger</td><td><code>data-messenger</code></td><td><code>https://m.me/pagename</code></td></tr>
          <tr><td>X</td><td><code>data-x</code></td><td><code>https://x.com/handle</code></td></tr>
          <tr><td>Discord</td><td><code>data-discord</code></td><td><code>https://discord.gg/invite</code></td></tr>
          <tr><td>Calendly</td><td><code>data-calendly</code></td><td><code>https://calendly.com/you</code></td></tr>
        </tbody>
      </table>
    </div>
  </section>

  <section>
    <h2 id="customization">Customization</h2>
    <p>For advanced configuration, set <code>window.kleenchat</code> <strong>before</strong> loading the script:</p>
    <pre><code>&lt;script&gt;
  window.kleenchat = &#123;
    heading: "Chat with us ✌️",
    subtitle: "Pick your platform",
    fabHeading: "Need help?",
    fabSubtitle: "Real person here 👋",
    avatars: ["avatar1.jpg", "avatar2.jpg"],
    ctaLabel: "Book a demo",
    ctaUrl: "https://cal.com/you",
    theme: &#123; primaryColor: "#6366f1" &#125;,
  &#125;;
&lt;/script&gt;
&lt;script src="https://unpkg.com/kleenchat/widget.js"
  data-whatsapp="https://wa.me/123" defer&gt;&lt;/script&gt;</code></pre>
  </section>

  <section>
    <h2 id="config-options">Config Options</h2>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Type</th>
            <th>Default</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><code>heading</code></td><td>string</td><td>"Chat with us"</td><td>Modal heading text</td></tr>
          <tr><td><code>subtitle</code></td><td>string</td><td>"Pick your preferred channel"</td><td>Modal subtitle</td></tr>
          <tr><td><code>fabHeading</code></td><td>string</td><td>"Need help?"</td><td>Floating button heading</td></tr>
          <tr><td><code>fabSubtitle</code></td><td>string</td><td>"We typically reply in minutes"</td><td>Floating button subtitle</td></tr>
          <tr><td><code>avatars</code></td><td>string[]</td><td>[]</td><td>URLs of avatar images to display</td></tr>
          <tr><td><code>ctaLabel</code></td><td>string</td><td>—</td><td>CTA button text (optional)</td></tr>
          <tr><td><code>ctaUrl</code></td><td>string</td><td>—</td><td>CTA button link (optional)</td></tr>
          <tr><td><code>theme.primaryColor</code></td><td>string</td><td>"#6366f1"</td><td>Primary accent color</td></tr>
        </tbody>
      </table>
    </div>
  </section>

  <section>
    <h2 id="self-hosting">Self-hosting</h2>
    <p>You can self-host the widget instead of using unpkg:</p>
    <pre><code>npm install kleenchat</code></pre>
    <p>Then copy <code>node_modules/kleenchat/dist/widget.js</code> to your static files and reference it directly.</p>
  </section>
</main>

<style>
  .docs {
    max-width: 720px;
    margin: 0 auto;
    padding: 48px 24px;
  }

  h1 {
    font-size: 2rem;
    font-weight: 800;
    margin-bottom: 32px;
  }

  section {
    margin-bottom: 40px;
  }

  h2 {
    font-size: 1.3rem;
    font-weight: 700;
    margin-bottom: 12px;
    padding-top: 8px;
  }

  p {
    color: #4b5563;
    margin-bottom: 12px;
    line-height: 1.6;
  }

  pre {
    background: #1e1e2e;
    border-radius: 10px;
    padding: 16px 20px;
    overflow-x: auto;
    margin-bottom: 16px;
  }

  code {
    font-family: "SF Mono", "Fira Code", monospace;
    font-size: 13px;
    line-height: 1.6;
  }

  pre code {
    color: #cdd6f4;
  }

  :not(pre) > code {
    background: #f3f4f6;
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 13px;
    color: #7c3aed;
  }

  .table-wrap {
    overflow-x: auto;
    margin-bottom: 16px;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
  }

  th {
    text-align: left;
    font-weight: 600;
    padding: 10px 12px;
    border-bottom: 2px solid #e5e7eb;
    color: #374151;
    white-space: nowrap;
  }

  td {
    padding: 10px 12px;
    border-bottom: 1px solid #f3f4f6;
    color: #4b5563;
  }

  td code {
    white-space: nowrap;
  }
</style>
