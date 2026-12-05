/** Visible typography for one post only. Keeps "Rho Agenda" on one line.
 *  Meta, OG and RSS titles keep a plain space. */
export function visiblePostTitle(slug: string, title: string): string {
  if (slug === "the-physics-behind-the-rho-agenda") {
    return title.replace("Rho Agenda", "Rho\u00A0Agenda");
  }
  return title;
}
