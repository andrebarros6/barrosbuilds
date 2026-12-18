export type ProductStatus = "live" | "in_progress" | "planned";

export interface Product {
  id: number;
  name: string;
  tag: string;
  description: string;
  status: ProductStatus;
  month: string;   /* e.g. "Feb 2026", "Jul 2026" — shown in tracker */
  url?: string;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Painel dos Recibos",
    tag: "DATA · FINTECH · PORTUGAL",
    description:
      "Dashboard for Portuguese independent workers to track income by month and client, and understand IRS retention. No spreadsheet needed.",
    status: "live",
    month: "Feb 2026",
    url: "https://paineldosrecibos.barrosbuilds.com/",
    featured: true,
  },
  {
    id: 2,
    name: "OUT",
    tag: "MEDIA · LOCAL · EUROPE",
    description:
      "A weekly events newsletter that gets you off your screen and out into the world.",
    status: "live",
    month: "Mar 2026",
    url: "https://out.barrosbuilds.com/",
    featured: true,
  },
  {
    id: 3,
    name: "Crafted",
    tag: "PRODUCT · AI · CAREER",
    description:
      "An AI-powered CV and cover letter tailoring engine that gets career transitioners past the ATS screen and into the interview.",
    status: "live",
    month: "Apr 2026",
    url: "https://crafted.barrosbuilds.com",
    featured: true,
  },
  {
    id: 4,
    name: "Petit Coeur",
    tag: "FAMILY · BABY · MEMORIES",
    description:
      "A private photo album where families capture every moment of their baby growing up, together.",
    status: "live",
    month: "May 2026",
    url: "https://petitcoeur.barrosbuilds.com/",
    featured: true,
  },
  {
    id: 5,
    name: "Bitcoin PT",
    tag: "BITCOIN · INFLATION · PORTUGAL",
    description:
      "Compares Bitcoin's return against Portuguese inflation year by year, so you can see whether it actually protected your purchasing power, not just whether the price went up.",
    status: "live",
    month: "Aug 2026",
    url: "https://bitcoinpt.barrosbuilds.com",
    featured: true,
  },
  {
    id: 6,
    name: "Learning Log",
    tag: "AI · LEARNING · BUILD LOG",
    description:
      "A public build log for learning AI by building it: one concept a week and a hands-on exercise you can run.",
    status: "live",
    month: "Sep 2026",
    url: "/log",
    featured: true,
  },
  {
    id: 7,
    name: "EMCA Configurator",
    tag: "ENGINEERING · B2B · DEFENCE",
    description:
      "A step-by-step wizard that picks the right backshell, caps, gaskets and dummy receptacles for a connector and exports the bill of materials. No catalogue codes to look up.",
    status: "live",
    month: "Oct 2026",
    url: "https://emca-configurator.barrosbuilds.com/#/visual",
    featured: true,
  },
  {
    id: 8,
    name: "AI Wrapped",
    tag: "AI · DATA · STORYTELLING",
    description:
      "Your year with Claude as eight shareable story cards. Your export is analysed in your own browser, so nothing gets uploaded.",
    status: "live",
    month: "Nov 2026",
    url: "/wrapped",
    featured: true,
  },
  {
    id: 9,
    name: "Uberman",
    tag: "HEALTH · FITNESS · HABITS",
    description:
      "Sleep, training and food in one daily view. Pick a goal and it builds your weekly workouts and daily calorie targets, then adjusts both every two weeks from your real progress.",
    status: "live",
    month: "Dec 2026",
    url: "https://uberman.barrosbuilds.com/",
    featured: true,
  },
  {
    id: 10,
    name: "Achievable Goals",
    tag: "GOALS · HABITS · PLANNING",
    description:
      "Design your year from a life vision down to one tiny action for today, and watch each daily check-in move a real progress bar.",
    status: "in_progress",
    month: "Dec 2026",
    featured: true,
  },
];

export const featuredProducts = products.filter((p) => p.featured);

export const stats = {
  total: 10,
  live: products.filter((p) => p.status === "live").length,
  inProgress: products.filter((p) => p.status === "in_progress").length,
  users: 121,  /* 13 OUT + 7 Painel + 101 Crafted + 0 Petit Coeur + 0 Bitcoin Tools + 0 Uberman — update manually as it grows */
  yearsExp: "8+",
};
