export const homeFaqs = [
  {
    question: "How accurate is a solar savings calculator?",
    answer:
      "It is best used as a grounded first estimate. Actual savings depend on utility pricing, roof layout, equipment, financing, installer design, and local permitting rules.",
  },
  {
    question: "Can I use this without knowing my monthly usage in kWh?",
    answer:
      "Yes. If you only know your bill, the calculator can estimate usage using a default utility rate or the rate you provide.",
  },
  {
    question: "Does this tool require my phone number or address?",
    answer:
      "No. The current experience is designed to be useful before lead capture. Future versions may add optional saved estimates and report delivery.",
  },
];

export const calculatorFaqs = [
  {
    question: "How is the recommended system size estimated?",
    answer:
      "The model starts with annual usage, then works backward using a production-per-kW assumption adjusted for sun exposure and roof shading. If you enter a system size manually, that input overrides the estimate.",
  },
  {
    question: "Does the calculator include the federal solar tax credit?",
    answer:
      "Yes. The calculator applies the federal tax credit percentage you enter, with a default of 30%, to estimate net cost after incentives.",
  },
  {
    question: "How does financing affect the estimate?",
    answer:
      "When loan mode is selected, the model estimates a monthly payment using your down payment, term, and interest rate, then compares that payment plus residual utility spend against your current bill.",
  },
  {
    question: "Why is there still a utility bill after going solar?",
    answer:
      "Many homes still have a minimum connection charge, seasonal shortfalls, or less than full offset. The model keeps a residual utility amount to reflect that reality.",
  },
];
