import { siteConfig } from "@/config/site";
import { formatWeddingDate } from "./format";

export function buildWhatsAppShareUrl(opts: {
  partnerOne: string;
  partnerTwo: string;
  weddingDate?: string | null;
  inviteUrl: string;
}) {
  const dateLine = opts.weddingDate
    ? `\n📅 ${formatWeddingDate(opts.weddingDate)}`
    : "";
  const text = `You're invited to the wedding of ${opts.partnerOne} & ${opts.partnerTwo}!${dateLine}\n\nView our invitation:\n${opts.inviteUrl}\n\n— Shared via ${siteConfig.name}`;
  return `${siteConfig.social.whatsappShareBase}?text=${encodeURIComponent(text)}`;
}
