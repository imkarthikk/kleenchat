<script lang="ts">
  import type { Snippet } from "svelte";

  let { children }: { children: Snippet } = $props();
</script>

<svelte:head>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
  <link
    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
    rel="stylesheet"
  />
</svelte:head>

<nav class="nav">
  <a href="/" class="nav-logo">💬 KleenChat</a>
  <div class="nav-links">
    <a href="/docs">Docs</a>
    <a href="/builder">Builder</a>
    <a href="https://github.com/nicekleenchat/kleenchat" target="_blank" rel="noopener">GitHub</a>
  </div>
</nav>

{@render children()}

<footer class="footer">
  <p>
    Built with ❤️ — Open source under MIT license.
    <br />
    Powered by <a href="https://featureos.app" target="_blank" rel="noopener">FeatureOS</a>
    &amp; <a href="https://helpdock.io" target="_blank" rel="noopener">Helpdock</a>
  </p>
</footer>

<style>
  :global(*) {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  :global(body) {
    font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      sans-serif;
    color: #1f2937;
    background: #fafafa;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }

  .nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 32px;
    max-width: 1100px;
    margin: 0 auto;
  }

  .nav-logo {
    font-size: 18px;
    font-weight: 700;
    color: #1f2937;
    text-decoration: none;
  }

  .nav-links {
    display: flex;
    gap: 24px;
  }

  .nav-links a {
    color: #6b7280;
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
    transition: color 0.15s;
  }

  .nav-links a:hover {
    color: #1f2937;
  }

  .footer {
    text-align: center;
    padding: 32px;
    color: #9ca3af;
    font-size: 13px;
    border-top: 1px solid #f3f4f6;
    margin-top: 64px;
  }

  .footer a {
    color: #6b7280;
    text-decoration: none;
  }

  .footer a:hover {
    color: #1f2937;
  }
</style>
