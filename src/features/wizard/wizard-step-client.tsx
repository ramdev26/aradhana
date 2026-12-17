"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TEMPLATE_DEFINITIONS } from "@/config/templates";
import { TemplateCard } from "@/components/marketing/template-card";
import { InvitationView } from "@/features/templates/invitation-view";
import { stepPath } from "./steps";
import { buildWhatsAppShareUrl } from "@/lib/utils/whatsapp";
import { siteConfig } from "@/config/site";
import type { InvitationTemplate, Wedding, WeddingEvent } from "@/types/database";
import { QRCodeSVG } from "qrcode.react";

type WeddingRow = Wedding & {
  invitation_templates?: InvitationTemplate | null;
  wedding_events?: WeddingEvent[];
  invitation_settings?: unknown;
};

export function WizardStepClient({
  step,
  stepSlug,
  wedding,
  templates,
}: {
  step: number;
  stepSlug: string;
  wedding: WeddingRow;
  templates: InvitationTemplate[];
}) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    partner_one_name: wedding.partner_one_name ?? "",
    partner_two_name: wedding.partner_two_name ?? "",
    partner_one_parents: wedding.partner_one_parents ?? "",
    partner_two_parents: wedding.partner_two_parents ?? "",
    wedding_date: wedding.wedding_date ?? "",
    ceremony_time: wedding.ceremony_time?.slice(0, 5) ?? "",
    reception_time: wedding.reception_time?.slice(0, 5) ?? "",
    venue_name: wedding.venue_name ?? "",
    venue_address: wedding.venue_address ?? "",
    maps_url: wedding.maps_url ?? "",
    invitation_message:
      wedding.invitation_message ??
      "Together with their families, joyfully invite you to celebrate their wedding.",
    message_locale: wedding.message_locale ?? "en",
    primaryColor:
      (wedding.design_settings?.primaryColor as string) ?? "#C6A66B",
    accentColor: (wedding.design_settings?.accentColor as string) ?? "#87947B",
    backgroundColor:
      (wedding.design_settings?.backgroundColor as string) ?? "#FAF8F3",
    slug: wedding.slug,
  });

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function save(patch: Record<string, unknown>, nextStep?: number) {
    setSaving(true);
    try {
      const res = await fetch(`/api/weddings/${wedding.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...patch,
          wizard_step: nextStep ?? step,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? "Could not save");
        return false;
      }
      toast.success("Saved");
      if (nextStep) {
        router.push(stepPath(wedding.id, nextStep));
        router.refresh();
      }
      return true;
    } catch {
      toast.error("Could not save");
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function goBack() {
    if (step > 1) router.push(stepPath(wedding.id, step - 1));
  }

  const displayTemplates =
    templates.length > 0
      ? templates
      : TEMPLATE_DEFINITIONS.map((t, i) => ({
          id: String(i),
          slug: t.slug,
          name: t.name,
          description: t.description,
          category: t.category,
          colour_tags: t.colourTags,
          preview_image_url: null,
          thumbnail_url: null,
          is_active: true,
          is_premium: t.isPremium,
          sort_order: i + 1,
          default_settings: t.defaultSettings,
          created_at: "",
          updated_at: "",
        }));

  const inviteUrl = `${siteConfig.url}/invite/${form.slug}`;

  return (
    <div className="border border-beige bg-white/80 p-5 sm:p-8">
      {stepSlug === "template" && (
        <div>
          <h1 className="font-heading text-2xl text-charcoal">
            Choose your design
          </h1>
          <p className="mt-1 text-sm text-charcoal/65">
            Pick a starting look — you can refine colours later.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {displayTemplates.map((template) => {
              const def = TEMPLATE_DEFINITIONS.find(
                (t) => t.slug === template.slug,
              );
              if (!def) return null;
              const selected = wedding.template_id === template.id;
              return (
                <button
                  key={template.id}
                  type="button"
                  className="text-left"
                  onClick={() =>
                    save(
                      {
                        template_id: template.id.startsWith("0")
                          ? null
                          : template.id.length < 10
                            ? wedding.template_id
                            : template.id,
                        design_settings: template.default_settings,
                        // when using fallback defs without DB ids, store slug in design
                        ...(template.id.length < 10
                          ? {
                              design_settings: {
                                ...template.default_settings,
                                templateSlug: template.slug,
                              },
                            }
                          : {}),
                      },
                      2,
                    )
                  }
                >
                  <div
                    className={
                      selected
                        ? "ring-2 ring-champagne"
                        : "ring-0 hover:ring-1 hover:ring-champagne/40"
                    }
                  >
                    <TemplateCard template={def} href="#" />
                  </div>
                </button>
              );
            })}
          </div>
          <div className="mt-6 flex justify-between">
            <Button variant="ghost" onClick={goBack} disabled>
              Back
            </Button>
            <Button
              disabled={saving}
              className="bg-champagne text-white hover:bg-champagne/90"
              onClick={() => save({}, 2)}
            >
              Continue
            </Button>
          </div>
        </div>
      )}

      {stepSlug === "couple" && (
        <StepShell
          title="Couple information"
          subtitle="Tell us the names that will shine on your invitation."
          saving={saving}
          onBack={goBack}
          onNext={() =>
            save(
              {
                partner_one_name: form.partner_one_name,
                partner_two_name: form.partner_two_name,
                partner_one_parents: form.partner_one_parents || null,
                partner_two_parents: form.partner_two_parents || null,
              },
              3,
            )
          }
        >
          <Field label="Partner one" value={form.partner_one_name} onChange={(v) => update("partner_one_name", v)} />
          <Field label="Partner two" value={form.partner_two_name} onChange={(v) => update("partner_two_name", v)} />
          <Field label="Parents (partner one, optional)" value={form.partner_one_parents} onChange={(v) => update("partner_one_parents", v)} />
          <Field label="Parents (partner two, optional)" value={form.partner_two_parents} onChange={(v) => update("partner_two_parents", v)} />
        </StepShell>
      )}

      {stepSlug === "details" && (
        <StepShell
          title="Wedding details"
          subtitle="Date and venue in Sri Lanka time (Asia/Colombo)."
          saving={saving}
          onBack={goBack}
          onNext={() =>
            save(
              {
                wedding_date: form.wedding_date || null,
                ceremony_time: form.ceremony_time || null,
                reception_time: form.reception_time || null,
                venue_name: form.venue_name || null,
                venue_address: form.venue_address || null,
                maps_url: form.maps_url || null,
              },
              4,
            )
          }
        >
          <Field label="Wedding date" type="date" value={form.wedding_date} onChange={(v) => update("wedding_date", v)} />
          <Field label="Ceremony time" type="time" value={form.ceremony_time} onChange={(v) => update("ceremony_time", v)} />
          <Field label="Reception time" type="time" value={form.reception_time} onChange={(v) => update("reception_time", v)} />
          <Field label="Venue name" value={form.venue_name} onChange={(v) => update("venue_name", v)} />
          <Field label="Venue address" value={form.venue_address} onChange={(v) => update("venue_address", v)} />
          <Field label="Google Maps URL" value={form.maps_url} onChange={(v) => update("maps_url", v)} />
        </StepShell>
      )}

      {stepSlug === "events" && (
        <StepShell
          title="Additional events"
          subtitle="Optional — Poruwa, Homecoming, Church, Reception, or custom."
          saving={saving}
          onBack={goBack}
          onNext={() => save({}, 5)}
          nextLabel="Skip / continue"
        >
          <p className="text-sm text-charcoal/70">
            You can add detailed events from your dashboard after publishing.
            This step keeps the first invitation flow simple.
          </p>
        </StepShell>
      )}

      {stepSlug === "message" && (
        <StepShell
          title="Invitation message"
          subtitle="English now — Sinhala and Tamil ready in the architecture."
          saving={saving}
          onBack={goBack}
          onNext={() =>
            save(
              {
                invitation_message: form.invitation_message,
                message_locale: form.message_locale,
              },
              6,
            )
          }
        >
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              rows={5}
              value={form.invitation_message}
              onChange={(e) => update("invitation_message", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="locale">Language</Label>
            <select
              id="locale"
              className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 text-sm"
              value={form.message_locale}
              onChange={(e) =>
                update("message_locale", e.target.value as "en" | "si" | "ta")
              }
            >
              <option value="en">English</option>
              <option value="si">Sinhala</option>
              <option value="ta">Tamil</option>
            </select>
          </div>
        </StepShell>
      )}

      {stepSlug === "design" && (
        <StepShell
          title="Customise design"
          subtitle="Keep it simple — a few elegant choices."
          saving={saving}
          onBack={goBack}
          onNext={() =>
            save(
              {
                design_settings: {
                  ...wedding.design_settings,
                  primaryColor: form.primaryColor,
                  accentColor: form.accentColor,
                  backgroundColor: form.backgroundColor,
                },
              },
              7,
            )
          }
        >
          <Field label="Primary colour" type="color" value={form.primaryColor} onChange={(v) => update("primaryColor", v)} />
          <Field label="Accent colour" type="color" value={form.accentColor} onChange={(v) => update("accentColor", v)} />
          <Field label="Background" type="color" value={form.backgroundColor} onChange={(v) => update("backgroundColor", v)} />
        </StepShell>
      )}

      {stepSlug === "preview" && (
        <div>
          <h1 className="font-heading text-2xl text-charcoal">Preview</h1>
          <p className="mt-1 text-sm text-charcoal/65">
            This is how guests will see your invitation.
          </p>
          <div className="mt-6 overflow-hidden border border-beige">
            <InvitationView
              wedding={{
                ...wedding,
                ...form,
                design_settings: {
                  ...wedding.design_settings,
                  primaryColor: form.primaryColor,
                  accentColor: form.accentColor,
                  backgroundColor: form.backgroundColor,
                },
              }}
              events={wedding.wedding_events ?? []}
            />
          </div>
          <div className="mt-6 flex justify-between">
            <Button variant="ghost" onClick={goBack}>
              Back
            </Button>
            <Button
              disabled={saving}
              className="bg-champagne text-white hover:bg-champagne/90"
              onClick={() => save({}, 8)}
            >
              Continue to publish
            </Button>
          </div>
        </div>
      )}

      {stepSlug === "publish" && (
        <div>
          <h1 className="font-heading text-2xl text-charcoal">Publish</h1>
          <p className="mt-1 text-sm text-charcoal/65">
            Make your invitation live and share it with everyone you love.
          </p>
          <div className="mt-6 space-y-2">
            <Label htmlFor="slug">Invitation link slug</Label>
            <div className="flex items-center gap-2 text-sm text-charcoal/70">
              <span>/invite/</span>
              <Input
                id="slug"
                value={form.slug}
                onChange={(e) =>
                  update(
                    "slug",
                    e.target.value
                      .toLowerCase()
                      .replace(/[^a-z0-9-]/g, "-"),
                  )
                }
              />
            </div>
          </div>
          <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div className="border border-beige bg-white p-3">
              <QRCodeSVG value={inviteUrl} size={128} />
            </div>
            <div className="space-y-2 text-sm">
              <p className="break-all text-charcoal/80">{inviteUrl}</p>
              <a
                href={buildWhatsAppShareUrl({
                  partnerOne: form.partner_one_name || "Partner",
                  partnerTwo: form.partner_two_name || "Partner",
                  weddingDate: form.wedding_date,
                  inviteUrl,
                })}
                target="_blank"
                rel="noreferrer"
                className="inline-block text-champagne hover:underline"
              >
                Share on WhatsApp
              </a>
            </div>
          </div>
          <div className="mt-8 flex justify-between">
            <Button variant="ghost" onClick={goBack}>
              Back
            </Button>
            <Button
              disabled={saving}
              className="bg-champagne text-white hover:bg-champagne/90"
              onClick={async () => {
                const ok = await save({
                  slug: form.slug,
                  status: "published",
                  published_at: new Date().toISOString(),
                  wizard_step: 8,
                });
                if (ok) {
                  toast.success("Your invitation is live");
                  router.push(`/invite/${form.slug}`);
                }
              }}
            >
              Publish invitation
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function StepShell({
  title,
  subtitle,
  children,
  saving,
  onBack,
  onNext,
  nextLabel = "Continue",
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  saving: boolean;
  onBack: () => void;
  onNext: () => void;
  nextLabel?: string;
}) {
  return (
    <div>
      <h1 className="font-heading text-2xl text-charcoal">{title}</h1>
      <p className="mt-1 text-sm text-charcoal/65">{subtitle}</p>
      <div className="mt-6 space-y-4">{children}</div>
      <div className="mt-8 flex justify-between">
        <Button variant="ghost" onClick={onBack}>
          Back
        </Button>
        <Button
          disabled={saving}
          className="bg-champagne text-white hover:bg-champagne/90"
          onClick={onNext}
        >
          {saving ? "Saving…" : nextLabel}
        </Button>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
