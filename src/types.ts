export type ChannelId =
  | "whatsapp"
  | "slack"
  | "linkedin"
  | "telegram"
  | "email"
  | "messenger"
  | "x"
  | "discord"
  | "calendly";

export interface Channel {
  id: ChannelId;
  url: string;
  label: string;
  color: string;
  icon: string;
}

export interface KleenChatConfig {
  channels: Channel[];
  heading: string;
  subtitle: string;
  fabHeading: string;
  fabSubtitle: string;
  avatars: string[];
  ctaLabel?: string;
  ctaUrl?: string;
  theme: {
    primaryColor: string;
  };
}
