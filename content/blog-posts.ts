import type { BlogPost } from "@/types/blog";

export const blogPosts: BlogPost[] = [
  {
    slug: "is-solar-worth-it-in-2026",
    title: "Is Solar Worth It in 2026?",
    description:
      "A practical look at when solar pencils out for homeowners in 2026 and what variables matter most.",
    excerpt:
      "Solar can still be compelling in 2026, but the answer depends on your rate, roof, financing, and how long you plan to stay in the home.",
    publishedAt: "2026-01-09",
    readTime: "6 min read",
    heroKicker: "Solar economics",
    sections: [
      {
        heading: "Solar is usually a utility decision before it is a technology decision",
        paragraphs: [
          "For most homeowners, the real question is not whether panels are impressive. It is whether buying part of your electricity upfront beats continuing to buy all of it from the utility over time.",
          "That means the core drivers are straightforward: your current electric bill, your utility's price per kWh, how much usable roof space you have, and what it costs to install a system sized for your home.",
        ],
      },
      {
        heading: "Homes with higher rates usually see the strongest case",
        paragraphs: [
          "A household paying a higher utility rate has more room for solar to create meaningful savings. Even a modestly priced system can look attractive when every avoided kWh is expensive.",
          "Homes with lower electric rates can still benefit, but payback often takes longer and financing structure matters more. That is why a generic national average is not enough for a real decision.",
        ],
        bullets: [
          "High electric rates improve solar payback.",
          "A sunnier, less-shaded roof improves annual production.",
          "Longer homeownership horizons make upfront investments easier to justify.",
        ],
      },
      {
        heading: "The best first step is a transparent estimate, not a rushed quote",
        paragraphs: [
          "A good estimator helps you understand the rough economics before you compare installer proposals. It gives you a baseline for expected system size, tax credit value, and likely savings under cash or financing scenarios.",
          "That is exactly where a tool like our solar savings calculator is useful: you can get your bearings, see the assumptions, and walk into quote conversations with more context.",
        ],
      },
      {
        heading: "When solar may not be worth it",
        paragraphs: [
          "Solar can be a weaker fit when roof condition is poor, shading is heavy, electric rates are low, or you expect to move soon. Those situations do not automatically rule it out, but they do change the math.",
          "The smartest approach is to use an estimate as a filter. If the base case looks thin, you know to be extra careful with any proposal that relies on aggressive assumptions.",
        ],
      },
    ],
  },
  {
    slug: "how-to-estimate-solar-payback-for-your-home",
    title: "How to Estimate Solar Payback for Your Home",
    description:
      "Learn the simplest way to think about solar payback and the inputs that matter most.",
    excerpt:
      "Payback is a useful shortcut for comparing solar projects, but it only works well when you understand the inputs behind it.",
    publishedAt: "2026-02-14",
    readTime: "7 min read",
    heroKicker: "Payback guide",
    sections: [
      {
        heading: "Start with net cost, not sticker price",
        paragraphs: [
          "Payback is usually estimated by dividing your net project cost by your expected annual savings. Net cost matters because incentives, especially the federal solar tax credit, materially change the upfront investment.",
          "That means the first clean number to estimate is not the pre-incentive quote. It is the amount you expect to bear after applicable incentives are reflected.",
        ],
      },
      {
        heading: "Annual savings should be conservative enough to survive scrutiny",
        paragraphs: [
          "Savings projections can get inflated when a quote assumes perfect offset, aggressive utility inflation, or unrealistically low operating costs. Conservative inputs create a more useful decision framework.",
          "A grounded estimate includes residual utility costs, reasonable production assumptions, and a financing view when the system is not being purchased with cash.",
        ],
        bullets: [
          "Use your real electric bill whenever possible.",
          "Check whether the model assumes partial or full offset.",
          "Look at both current monthly impact and longer-term savings.",
        ],
      },
      {
        heading: "Payback is only one lens",
        paragraphs: [
          "Two systems can have similar payback periods but feel very different financially. One might create better immediate monthly cash flow, while the other delivers better long-run savings.",
          "That is why calculators should also show monthly savings, estimated tax credit value, and a longer 20-year comparison between staying with the utility and installing solar.",
        ],
      },
      {
        heading: "Use a calculator to pressure-test proposals later",
        paragraphs: [
          "Once you have a baseline estimate, installer proposals become easier to compare. You can check whether a quote is using a dramatically different utility rate, system size, or financing structure than your independent estimate.",
          "A simple first-pass calculation will not replace a design review, but it gives you a much stronger starting point than going in blind.",
        ],
      },
    ],
  },
  {
    slug: "cash-vs-loan-for-solar-panels-what-to-consider",
    title: "Cash vs Loan for Solar Panels: What to Consider",
    description:
      "A homeowner-friendly look at the tradeoffs between paying cash and financing a solar system.",
    excerpt:
      "Cash usually maximizes long-run savings, while loans can reduce upfront friction. The right answer depends on your priorities and cost of capital.",
    publishedAt: "2026-03-02",
    readTime: "6 min read",
    heroKicker: "Financing",
    sections: [
      {
        heading: "Cash often wins on total economics",
        paragraphs: [
          "When you pay cash, you avoid lender fees and interest expense, so more of the system's value flows directly into long-term savings. That usually leads to the best 20-year outcome on paper.",
          "The tradeoff is obvious: cash requires meaningful upfront capital that might otherwise stay invested, fund home upgrades, or remain as liquidity.",
        ],
      },
      {
        heading: "Loans can improve accessibility, but not always monthly savings",
        paragraphs: [
          "A loan spreads the cost over time, which makes solar possible for more households. But the monthly payment has to be weighed against the residual utility bill that remains after solar offset.",
          "If the payment is high enough, the first few years may show smaller monthly savings or even a short-term premium compared with staying fully on utility power.",
        ],
        bullets: [
          "Look at total interest paid over the term.",
          "Compare immediate monthly impact, not just lifetime savings.",
          "Understand whether the model assumes you apply the tax credit back into the project.",
        ],
      },
      {
        heading: "Your decision depends on what you are optimizing for",
        paragraphs: [
          "If your main goal is maximizing long-term value and you can comfortably absorb the upfront cost, cash is often appealing. If your priority is preserving liquidity, financing may be worth the added cost.",
          "Either way, it helps to model both scenarios side by side. Seeing the difference in monthly cost, payback, and total 20-year savings tends to make the tradeoff much clearer.",
        ],
      },
      {
        heading: "A calculator helps you compare financing on neutral ground",
        paragraphs: [
          "Installer quotes can frame financing in a favorable light, but your decision is stronger when you can compare cash and loan assumptions in the same independent tool.",
          "That neutral baseline is what helps homeowners understand whether they are choosing convenience, savings, or a balance of both.",
        ],
      },
    ],
  },
];

export function getBlogPosts() {
  return blogPosts;
}

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
