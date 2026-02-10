<script lang="ts">
  import type { KleenChatConfig } from "./types.js";
  import Fab from "./Fab.svelte";
  import Modal from "./Modal.svelte";

  let { config }: { config: KleenChatConfig } = $props();

  let isOpen = $state(false);
  let visible = $state(false);

  $effect(() => {
    const timer = setTimeout(() => (visible = true), 500);
    return () => clearTimeout(timer);
  });
</script>

{#if visible}
  {#if !isOpen}
    <Fab {config} onclick={() => (isOpen = true)} />
  {/if}
  {#if isOpen}
    <Modal {config} onclose={() => (isOpen = false)} />
  {/if}
{/if}
