import { PROFILE_SHARE_TEXT, PROFILE_TITLE } from "@/constants";
import { usePortfolio, type PortfolioContent } from "@/content/PortfolioProvider";
import { useSiteConfig } from "@/config/SiteConfigProvider";
import { copyText } from "./Toaster";
import { IconDownload, IconPrinter, IconShare } from "./icons";

export async function shareProfile() {
  const url = window.location.href;
  if (typeof navigator.share === "function") {
    try {
      await navigator.share({ title: PROFILE_TITLE, text: PROFILE_SHARE_TEXT, url });
      return;
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
    }
  }
  await copyText(url, "Profile link copied — ready to share");
}

export function printProfile() {
  window.print();
}

export function downloadVCard(profile: PortfolioContent["profile"]) {
  const nameParts = profile.name.trim().split(/\s+/);
  const firstName = nameParts.shift() || profile.name;
  const lastName = nameParts.join(" ");
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${lastName};${firstName};;;`,
    `FN:${profile.name}`,
    `ORG:${profile.current.organization}`,
    `TITLE:${profile.current.role}`,
    `TEL;TYPE=CELL,VOICE:${profile.phoneDisplay.replace(/\s/g, "")}`,
    `TEL;TYPE=CELL:+${profile.whatsappNumber}`,
    `EMAIL;TYPE=INTERNET:${profile.email}`,
    `ADR;TYPE=HOME:;;${profile.location.replace(", Bangladesh", "")};;;Bangladesh`,
    `URL:${profile.linkedin}`,
    `NOTE:MEAL | Media & Strategic Communication. WhatsApp: ${profile.whatsappDisplay}`,
    "END:VCARD",
  ];
  const blob = new Blob([lines.join("\r\n")], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${profile.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.vcf`;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function ProfileActions() {
  const { content } = usePortfolio();
  const { config } = useSiteConfig();
  if (!config.features.shareButtons) return null;
  return (
    <div className="no-print flex flex-wrap items-center justify-center gap-2" aria-label="Profile quick actions">
      <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">Quick actions</span>
      <button type="button" onClick={() => downloadVCard(content.profile)} className="hover-curtain inline-flex items-center gap-2 border border-zinc-200 bg-white px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-zinc-500">
        <IconDownload className="h-3.5 w-3.5" />Save contact
      </button>
      <button type="button" onClick={shareProfile} className="hover-curtain inline-flex items-center gap-2 border border-zinc-200 bg-white px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-zinc-500">
        <IconShare className="h-3.5 w-3.5" />Share profile
      </button>
      <button type="button" onClick={printProfile} className="hover-curtain inline-flex items-center gap-2 border border-zinc-200 bg-white px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-zinc-500">
        <IconPrinter className="h-3.5 w-3.5" />Print profile
      </button>
    </div>
  );
}
