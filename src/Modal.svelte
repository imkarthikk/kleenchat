<script lang="ts">
  import type { KleenChatConfig } from "./types.js";
  import ChannelButton from "./ChannelButton.svelte";

  let { config, onclose }: { config: KleenChatConfig; onclose: () => void } =
    $props();

  function handleOverlayClick(e: MouseEvent) {
    if (e.target === e.currentTarget) onclose();
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === "Escape") onclose();
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions a11y_no_noninteractive_element_interactions -->
<div class="kc-overlay" role="presentation" onclick={handleOverlayClick}>
  <div class="kc-modal" role="dialog" aria-label={config.heading}>
    <button class="kc-modal-close" onclick={onclose} aria-label="Close">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20">
        <path d="M18 6L6 18M6 6l12 12"/>
      </svg>
    </button>

    <div class="kc-modal-header">
      {#if config.avatars.length > 0}
        <div class="kc-modal-avatars">
          {#each config.avatars.slice(0, 3) as avatar}
            <img src={avatar} alt="" class="kc-modal-avatar" />
          {/each}
        </div>
      {/if}
      <h2 class="kc-modal-heading">{config.heading}</h2>
      <p class="kc-modal-subtitle">{config.subtitle}</p>
    </div>

    <div class="kc-modal-channels">
      {#each config.channels as channel}
        <ChannelButton {channel} />
      {/each}
    </div>

    {#if config.ctaLabel && config.ctaUrl}
      <a
        href={config.ctaUrl}
        target="_blank"
        rel="noopener noreferrer"
        class="kc-modal-cta"
        style="background: {config.theme.primaryColor}"
      >
        {config.ctaLabel}
      </a>
    {/if}

    <a
      href="https://kleenchat.com"
      target="_blank"
      rel="noopener noreferrer"
      class="kc-modal-branding"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12">
        <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
      </svg>
      Powered by KleenChat
    </a>
  </div>
</div>

<style>
  .kc-overlay {
    position: fixed;
    inset: 0;
    z-index: 999999;
    background: rgba(0, 0, 0, 0.25);
    display: flex;
    align-items: flex-end;
    justify-content: flex-end;
    padding: 20px;
    animation: kc-overlay-enter 0.2s ease;
    font-family:
      -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  }

  .kc-modal {
    background: white;
    border-radius: 20px;
    box-shadow:
      0 16px 48px rgba(0, 0, 0, 0.16),
      0 2px 8px rgba(0, 0, 0, 0.08);
    padding: 24px;
    max-width: 360px;
    width: 100%;
    max-height: calc(100vh - 40px);
    overflow-y: auto;
    position: relative;
    animation: kc-modal-enter 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .kc-modal-close {
    all: unset;
    position: absolute;
    top: 16px;
    right: 16px;
    cursor: pointer;
    color: #9ca3af;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 8px;
    transition: all 0.15s ease;
  }

  .kc-modal-close:hover {
    background: #f3f4f6;
    color: #4b5563;
  }

  .kc-modal-header {
    text-align: center;
    margin-bottom: 20px;
  }

  .kc-modal-avatars {
    display: flex;
    justify-content: center;
    margin-bottom: 12px;
  }

  .kc-modal-avatar {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 3px solid white;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    object-fit: cover;
  }

  .kc-modal-avatar + .kc-modal-avatar {
    margin-left: -12px;
  }

  .kc-modal-heading {
    margin: 0;
    font-size: 20px;
    font-weight: 700;
    color: #1f2937;
    line-height: 1.3;
  }

  .kc-modal-subtitle {
    margin: 4px 0 0;
    font-size: 14px;
    color: #6b7280;
    line-height: 1.4;
  }

  .kc-modal-channels {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .kc-modal-cta {
    display: block;
    text-align: center;
    padding: 12px 20px;
    border-radius: 12px;
    color: white;
    font-weight: 600;
    font-size: 14px;
    text-decoration: none;
    margin-top: 16px;
    transition: opacity 0.15s ease;
  }

  .kc-modal-cta:hover {
    opacity: 0.9;
  }

  .kc-modal-branding {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    margin-top: 16px;
    font-size: 11px;
    color: #9ca3af;
    text-decoration: none;
    transition: color 0.15s ease;
  }

  .kc-modal-branding:hover {
    color: #6b7280;
  }

  @keyframes kc-overlay-enter {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes kc-modal-enter {
    from {
      opacity: 0;
      transform: translateY(12px) scale(0.96);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @media (max-width: 480px) {
    .kc-overlay {
      padding: 0;
      align-items: flex-end;
      justify-content: stretch;
    }

    .kc-modal {
      max-width: none;
      border-radius: 20px 20px 0 0;
      max-height: 85vh;
    }
  }
</style>
