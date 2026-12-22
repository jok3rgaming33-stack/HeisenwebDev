/** Modèle d'un projet suivi en ligne : sert à la démonstration, puis au futur espace client. */
export type ItemStatus = "fait" | "a-valider" | "en-cours" | "a-faire";

export type Step = {
  id: string;
  name: string;
  /** Part du projet, en points. Le total des étapes fait 100. */
  weight: number;
  items: { id: string; label: string; status: ItemStatus }[];
};

export const STATUS_LABELS: Record<ItemStatus, string> = {
  fait: "Prêt",
  "a-valider": "À valider",
  "en-cours": "En cours",
  "a-faire": "À venir",
};

/** Avancement sur 100, calculé à partir des éléments prêts : il ne se règle jamais à la main. */
export function progress(steps: Step[]) {
  const points = steps.reduce((sum, step) => {
    const done = step.items.filter((item) => item.status === "fait").length;
    return sum + (step.items.length ? (step.weight * done) / step.items.length : 0);
  }, 0);
  return Math.round(points);
}

/** Première étape qui n'est pas terminée, ou -1 si tout est prêt. */
export const currentStep = (steps: Step[]) =>
  steps.findIndex((step) => step.items.length === 0 || step.items.some((item) => item.status !== "fait"));
