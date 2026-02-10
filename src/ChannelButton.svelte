<script lang="ts">
  import type { Channel } from "./types.js";

  let { channel }: { channel: Channel } = $props();
</script>

<a
  href={channel.url}
  target="_blank"
  rel="noopener noreferrer"
  class="kc-channel-btn"
>
  <span class="kc-channel-icon" style="color: {channel.color}">
    {@html channel.icon}
  </span>
  <span class="kc-channel-label">{channel.label}</span>
  <span class="kc-channel-arrow">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  </span>
</a>

<style>
  .kc-channel-btn {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    border-radius: 12px;
    border: 1px solid #e5e7eb;
    text-decoration: none;
    color: #1f2937;
    background: white;
    transition: all 0.15s ease;
    cursor: pointer;
    font-family: inherit;
    font-size: 14px;
  }

  .kc-channel-btn:hover {
    border-color: #c7d2fe;
    background: #f5f3ff;
    transform: translateX(2px);
  }

  .kc-channel-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    flex-shrink: 0;
  }

  .kc-channel-icon :global(svg) {
    width: 24px;
    height: 24px;
  }

  .kc-channel-label {
    flex: 1;
    font-weight: 500;
  }

  .kc-channel-arrow {
    color: #9ca3af;
    display: flex;
    align-items: center;
    transition: transform 0.15s ease;
  }

  .kc-channel-btn:hover .kc-channel-arrow {
    transform: translateX(2px);
    color: #6b7280;
  }
</style>
