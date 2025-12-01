export const siteConfig = {
  name: "Integration mellan Finflow and Fortnox",
  url: "https://finflow.se",
  description: "Dina finanser, våra grafer.",
  baseLinks: {
    home: "/",

    product: "/product",
    login: "https://app.finflow.se/sign-in",

    blog: "/blog",
    terms: "/finflow_terms.pdf",
    status: "https://status.finflow.se/status/production",
  },
};

export type siteConfig = typeof siteConfig;
