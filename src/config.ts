import { CHANNEL_META } from "./icons.js";
import type { Channel, ChannelId, KleenChatConfig } from "./types.js";

const CHANNEL_IDS: ChannelId[] = [
  "whatsapp",
  "slack",
  "linkedin",
  "telegram",
  "email",
  "messenger",
  "x",
  "discord",
  "calendly",
];

interface UserConfig {
  heading?: string;
  subtitle?: string;
  fabHeading?: string;
  fabSubtitle?: string;
  avatars?: string[];
  ctaLabel?: string;
  ctaUrl?: string;
  theme?: { primaryColor?: string };
}

export function parseConfig(scriptEl: HTMLScriptElement): KleenChatConfig {
  const userConfig: UserConfig =
    (window as unknown as { kleenchat?: UserConfig }).kleenchat ?? {};

  const channels: Channel[] = [];
  for (const id of CHANNEL_IDS) {
    const url = scriptEl.dataset[id];
    if (url) {
      const meta = CHANNEL_META[id]!;
      channels.push({
        id,
        url,
        label: meta.label,
        color: meta.color,
        icon: meta.icon,
      });
    }
  }

  return {
    channels,
    heading: userConfig.heading ?? "Chat with us",
    subtitle: userConfig.subtitle ?? "Pick your preferred channel",
    fabHeading: userConfig.fabHeading ?? "Need help?",
    fabSubtitle: userConfig.fabSubtitle ?? "We typically reply in minutes",
    avatars: userConfig.avatars ?? [],
    ctaLabel: userConfig.ctaLabel,
    ctaUrl: userConfig.ctaUrl,
    theme: {
      primaryColor: userConfig.theme?.primaryColor ?? "#6366f1",
    },
  };
}
