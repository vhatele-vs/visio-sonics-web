// Local: 072 454 5516 — international: +27 72 454 5516
const whatsappNumber = "27724545516";
const whatsappMessage =
  "Hello Visio Sonics, I would like to discuss a project.";

export type ChatChannel = {
  id: "whatsapp" | "messenger";
  label: string;
  hint: string;
  href: string;
};

/**
 * Direct messaging entry points. These are plain links: no chat SDK, no
 * third-party script, and no data leaves the page until the visitor chooses a
 * channel. Update the number or Page username here if they change.
 */
const allChannels: ChatChannel[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    hint: "Message the studio directly",
    href: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
  },
  {
    id: "messenger",
    label: "Messenger",
    hint: "Chat with us on Facebook",
    // Confirmed Facebook Page username: visiosonics. The ref parameter is
    // surfaced in the Page inbox, so website conversations are identifiable.
    href: "https://m.me/visiosonics?ref=website",
  },
];

export const chatChannels = allChannels.filter((channel) => Boolean(channel.href));
