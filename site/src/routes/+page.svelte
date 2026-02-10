<svelte:head>
  <title>KleenChat — Free Embeddable Chat Widget</title>
  <meta
    name="description"
    content="Add a beautiful chat widget to your site in seconds. Connect WhatsApp, Slack, Telegram, and more. One script tag. No backend. Free forever."
  />
</svelte:head>

<main class="landing">
  <section class="hero">
    <div class="badge">100% Free &amp; Open Source</div>
    <h1>Chat links on your site,<br />in one script tag</h1>
    <p class="hero-sub">
      Add a floating widget that connects visitors to your WhatsApp, Slack,
      Telegram, LinkedIn, and more. No backend, no accounts, no nonsense.
    </p>

    <div class="code-block">
      <div class="code-header">
        <span class="code-dot" style="background: #ff5f56"></span>
        <span class="code-dot" style="background: #ffbd2e"></span>
        <span class="code-dot" style="background: #27c93f"></span>
        <span class="code-filename">index.html</span>
      </div>
      <pre><code>&lt;script
  src="https://unpkg.com/kleenchat/widget.js"
  data-whatsapp="https://wa.me/1234567890"
  data-slack="https://join.slack.com/..."
  data-linkedin="https://linkedin.com/in/you"
  defer&gt;
&lt;/script&gt;</code></pre>
    </div>

    <div class="hero-actions">
      <a href="/builder" class="btn btn-primary">Build your widget</a>
      <a href="/docs" class="btn btn-secondary">Read the docs</a>
    </div>
  </section>

  <section class="features">
    <h2>Why KleenChat?</h2>
    <div class="feature-grid">
      <div class="feature-card">
        <div class="feature-icon">🪶</div>
        <h3>Lightweight</h3>
        <p>~18KB gzipped. No dependencies. Loads fast, looks great.</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon">🔧</div>
        <h3>Zero config</h3>
        <p>
          One script tag with data attributes. Channels auto-detected. Done.
        </p>
      </div>
      <div class="feature-card">
        <div class="feature-icon">🎨</div>
        <h3>Customizable</h3>
        <p>
          Change headings, colors, avatars, add a CTA. Or just use defaults.
        </p>
      </div>
      <div class="feature-card">
        <div class="feature-icon">🔓</div>
        <h3>Open source</h3>
        <p>
          MIT licensed. Self-host, fork, contribute. No vendor lock-in.
        </p>
      </div>
    </div>
  </section>

  <section class="channels-section">
    <h2>Supported channels</h2>
    <div class="channel-tags">
      {#each ["WhatsApp", "Slack", "LinkedIn", "Telegram", "Email", "Messenger", "X", "Discord", "Calendly"] as channel}
        <span class="channel-tag">{channel}</span>
      {/each}
    </div>
  </section>
</main>

<style>
  .landing {
    max-width: 800px;
    margin: 0 auto;
    padding: 0 24px;
  }

  .hero {
    text-align: center;
    padding: 64px 0 48px;
  }

  .badge {
    display: inline-block;
    background: #ecfdf5;
    color: #059669;
    font-size: 13px;
    font-weight: 600;
    padding: 6px 14px;
    border-radius: 999px;
    margin-bottom: 20px;
  }

  h1 {
    font-size: 3rem;
    font-weight: 800;
    line-height: 1.15;
    letter-spacing: -0.02em;
    color: #111827;
  }

  .hero-sub {
    font-size: 1.15rem;
    color: #6b7280;
    max-width: 540px;
    margin: 16px auto 0;
    line-height: 1.6;
  }

  .code-block {
    background: #1e1e2e;
    border-radius: 12px;
    overflow: hidden;
    text-align: left;
    margin: 32px auto;
    max-width: 560px;
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.12);
  }

  .code-header {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 12px 16px;
    background: #181825;
  }

  .code-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
  }

  .code-filename {
    color: #6b7280;
    font-size: 12px;
    margin-left: 8px;
  }

  pre {
    padding: 16px 20px;
    overflow-x: auto;
  }

  code {
    font-family: "SF Mono", "Fira Code", monospace;
    font-size: 13px;
    line-height: 1.6;
    color: #cdd6f4;
  }

  .hero-actions {
    display: flex;
    gap: 12px;
    justify-content: center;
    margin-top: 32px;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    padding: 12px 24px;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 600;
    text-decoration: none;
    transition: all 0.15s ease;
  }

  .btn-primary {
    background: #6366f1;
    color: white;
  }

  .btn-primary:hover {
    background: #4f46e5;
    transform: translateY(-1px);
    box-shadow: 0 4px 16px rgba(99, 102, 241, 0.3);
  }

  .btn-secondary {
    background: white;
    color: #374151;
    border: 1px solid #e5e7eb;
  }

  .btn-secondary:hover {
    border-color: #d1d5db;
    background: #f9fafb;
  }

  .features {
    padding: 48px 0;
  }

  .features h2 {
    text-align: center;
    font-size: 1.5rem;
    font-weight: 700;
    margin-bottom: 32px;
  }

  .feature-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }

  .feature-card {
    background: white;
    border: 1px solid #f3f4f6;
    border-radius: 14px;
    padding: 24px;
  }

  .feature-icon {
    font-size: 1.5rem;
    margin-bottom: 8px;
  }

  .feature-card h3 {
    font-size: 1rem;
    font-weight: 600;
    margin-bottom: 4px;
  }

  .feature-card p {
    font-size: 14px;
    color: #6b7280;
    line-height: 1.5;
  }

  .channels-section {
    text-align: center;
    padding: 48px 0;
  }

  .channels-section h2 {
    font-size: 1.5rem;
    font-weight: 700;
    margin-bottom: 20px;
  }

  .channel-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    justify-content: center;
  }

  .channel-tag {
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    padding: 8px 16px;
    font-size: 14px;
    font-weight: 500;
    color: #374151;
  }

  @media (max-width: 640px) {
    h1 {
      font-size: 2rem;
    }
    .feature-grid {
      grid-template-columns: 1fr;
    }
    .hero-actions {
      flex-direction: column;
      align-items: stretch;
    }
    .btn {
      justify-content: center;
    }
  }
</style>
