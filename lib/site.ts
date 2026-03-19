export const siteConfig = {
  name: "Solar Savings Calculator",
  title: "Solar Savings Calculator",
  description:
    "A clean, educational solar savings calculator that helps homeowners estimate savings, payback period, and financing impact before talking to an installer.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.solarsavingscalculator.com",
  ogDescription:
    "Estimate monthly savings, payback, tax credit value, and long-term solar economics with a grounded homeowner-friendly calculator.",
  navigation: [
    { href: "/", label: "Home" },
    { href: "/solar-savings-calculator", label: "Calculator" },
    { href: "/about", label: "About" },
    { href: "/blog", label: "Blog" },
    { href: "/disclaimer", label: "Disclaimer" },
  ],
} as const;
