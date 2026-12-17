export function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function coupleSlug(partnerOne: string, partnerTwo: string) {
  const a = slugify(partnerOne);
  const b = slugify(partnerTwo);
  if (a && b) return `${a}-and-${b}`;
  return a || b || `wedding-${Date.now().toString(36)}`;
}
