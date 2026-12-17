export const WIZARD_STEPS = [
  { id: 1, slug: "template", title: "Choose design" },
  { id: 2, slug: "couple", title: "Couple" },
  { id: 3, slug: "details", title: "Wedding details" },
  { id: 4, slug: "events", title: "Events" },
  { id: 5, slug: "message", title: "Message" },
  { id: 6, slug: "design", title: "Customise" },
  { id: 7, slug: "preview", title: "Preview" },
  { id: 8, slug: "publish", title: "Publish" },
] as const;

export function stepPath(weddingId: string, step: number) {
  const meta = WIZARD_STEPS.find((s) => s.id === step) ?? WIZARD_STEPS[0];
  return `/wizard/${weddingId}/${meta.slug}`;
}
