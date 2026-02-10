<script lang="ts">
  import type { KleenChatConfig } from "./types.js";

  let { config, onclick }: { config: KleenChatConfig; onclick: () => void } =
    $props();
</script>

<button class="kc-fab" {onclick}>
  <div class="kc-fab-content">
    {#if config.avatars.length > 0}
      <div class="kc-fab-avatars">
        {#each config.avatars.slice(0, 3) as avatar}
          <img src={avatar} alt="" class="kc-fab-avatar" />
        {/each}
      </div>
    {/if}
    <div class="kc-fab-text">
      <div class="kc-fab-heading">{config.fabHeading}</div>
      <div class="kc-fab-subtitle">{config.fabSubtitle}</div>
    </div>
  </div>
  {#if config.channels.length > 0}
    <div class="kc-fab-channels">
      {#each config.channels.slice(0, 5) as channel}
        <span
          class="kc-fab-channel-dot"
          style="color: {channel.color}"
          title={channel.label}
        >
          {@html channel.icon}
        </span>
      {/each}
      {#if config.channels.length > 5}
        <span class="kc-fab-channel-more">+{config.channels.length - 5}</span>
      {/if}
    </div>
  {/if}
</button>

<style>
  .kc-fab {
    all: unset;
    box-sizing: border-box;
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 999999;
    background: white;
    border-radius: 16px;
    box-shadow:
      0 4px 24px rgba(0, 0, 0, 0.1),
      0 1px 4px rgba(0, 0, 0, 0.06);
    padding: 16px;
    cursor: pointer;
    max-width: 280px;
    min-width: 220px;
    animation: kc-fab-enter 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    transition:
      box-shadow 0.2s ease,
      transform 0.2s ease;
    font-family:
      -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  }

  .kc-fab:hover {
    box-shadow:
      0 8px 32px rgba(0, 0, 0, 0.14),
      0 2px 8px rgba(0, 0, 0, 0.08);
    transform: translateY(-2px);
  }

  .kc-fab:active {
    transform: translateY(0);
  }

  .kc-fab-content {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .kc-fab-avatars {
    display: flex;
    flex-shrink: 0;
  }

  .kc-fab-avatar {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: 2px solid white;
    object-fit: cover;
  }

  .kc-fab-avatar + .kc-fab-avatar {
    margin-left: -10px;
  }

  .kc-fab-text {
    flex: 1;
    min-width: 0;
  }

  .kc-fab-heading {
    font-weight: 600;
    font-size: 14px;
    color: #1f2937;
    line-height: 1.3;
  }

  .kc-fab-subtitle {
    font-size: 12px;
    color: #6b7280;
    line-height: 1.3;
    margin-top: 2px;
  }

  .kc-fab-channels {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid #f3f4f6;
  }

  .kc-fab-channel-dot {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
  }

  .kc-fab-channel-dot :global(svg) {
    width: 18px;
    height: 18px;
  }

  .kc-fab-channel-more {
    font-size: 11px;
    color: #9ca3af;
    font-weight: 500;
  }

  @keyframes kc-fab-enter {
    from {
      opacity: 0;
      transform: translateY(16px) scale(0.95);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @media (max-width: 480px) {
    .kc-fab {
      bottom: 12px;
      right: 12px;
      left: 12px;
      max-width: none;
    }
  }
</style>
