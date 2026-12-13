export type WorldSummary = {
  id: string;
  logo: string;
  title: string;
  detail: string;
  status: string;
  active: boolean;
};

/**
 * Academy world cards are catalog data, not application-shell configuration.
 * The catalog can later be replaced by a validated remote/content registry.
 */
export const WORLD_CATALOG: readonly WorldSummary[] = [
  {
    id: "python",
    logo: "/python-logo.svg",
    title: "Python",
    detail: "Il tuo primo percorso",
    status: "PRIMO CORSO",
    active: true,
  },
  {
    id: "sql",
    logo: "/sql-logo.svg",
    title: "SQL",
    detail: "Interroga i dati",
    status: "PROSSIMAMENTE",
    active: false,
  },
  {
    id: "data-analytics",
    logo: "/data-analytics-logo.svg",
    title: "Data Analytics",
    detail: "Dai dati alle decisioni",
    status: "PROSSIMAMENTE",
    active: false,
  },
];
