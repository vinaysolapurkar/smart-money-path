export type ToolCategory = "Calculators" | "Planners" | "Analyzers" | "Trackers" | "Optimizers";

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  icon: string;
}

export const tools: Tool[] = [
  // CALCULATORS
  {
    id: "compound-interest",
    name: "Compound Interest Calculator",
    description: "See how your money grows over time with the power of compound interest.",
    category: "Calculators",
    icon: "📈",
  },
  {
    id: "retirement-savings",
    name: "Retirement Savings Calculator",
    description: "Calculate how much you need to save monthly to retire comfortably.",
    category: "Calculators",
    icon: "🏖️",
  },
  {
    id: "mortgage-payment",
    name: "Mortgage Payment Calculator",
    description: "Calculate your monthly mortgage payment, total interest, and amortization.",
    category: "Calculators",
    icon: "🏠",
  },
  {
    id: "loan-payoff",
    name: "Loan Payoff Calculator",
    description: "Find out exactly when you'll pay off any loan and how much interest you'll pay.",
    category: "Calculators",
    icon: "💳",
  },
  {
    id: "investment-return",
    name: "Investment Return Calculator",
    description: "Calculate ROI, annualized returns, and compare investment scenarios.",
    category: "Calculators",
    icon: "💰",
  },
  {
    id: "emergency-fund",
    name: "Emergency Fund Calculator",
    description: "Determine the ideal emergency fund size based on your expenses and situation.",
    category: "Calculators",
    icon: "🛡️",
  },
  {
    id: "net-worth",
    name: "Net Worth Calculator",
    description: "Calculate your total net worth by summing assets and subtracting liabilities.",
    category: "Calculators",
    icon: "📊",
  },
  {
    id: "savings-goal",
    name: "Savings Goal Calculator",
    description: "Figure out how much to save monthly to hit any financial goal on time.",
    category: "Calculators",
    icon: "🎯",
  },
  {
    id: "credit-card-payoff",
    name: "Credit Card Payoff Calculator",
    description: "Calculate how long to pay off credit card debt and total interest paid.",
    category: "Calculators",
    icon: "💳",
  },
  {
    id: "inflation-impact",
    name: "Inflation Impact Calculator",
    description: "Understand how inflation erodes purchasing power over time.",
    category: "Calculators",
    icon: "📉",
  },
  {
    id: "tax-bracket",
    name: "Tax Bracket Calculator",
    description: "Calculate your effective tax rate and see which bracket your income falls in.",
    category: "Calculators",
    icon: "🧾",
  },
  {
    id: "salary-converter",
    name: "Hourly to Annual Salary Converter",
    description: "Convert between hourly, daily, weekly, monthly, and annual pay rates.",
    category: "Calculators",
    icon: "⏱️",
  },
  {
    id: "tip-calculator",
    name: "Tip Calculator",
    description: "Calculate the perfect tip and split the bill evenly among your group.",
    category: "Calculators",
    icon: "🍽️",
  },
  {
    id: "down-payment",
    name: "Down Payment Calculator",
    description: "Figure out how long to save for a down payment on any home price.",
    category: "Calculators",
    icon: "🏡",
  },
  {
    id: "car-affordability",
    name: "Car Affordability Calculator",
    description: "Determine the maximum car price you can truly afford based on your income.",
    category: "Calculators",
    icon: "🚗",
  },

  // PLANNERS
  {
    id: "monthly-budget",
    name: "Monthly Budget Planner",
    description: "Build a comprehensive monthly budget that aligns spending with your goals.",
    category: "Planners",
    icon: "📅",
  },
  {
    id: "debt-snowball",
    name: "Debt Snowball Planner",
    description: "Pay off debts smallest to largest for quick wins and maximum motivation.",
    category: "Planners",
    icon: "❄️",
  },
  {
    id: "debt-avalanche",
    name: "Debt Avalanche Planner",
    description: "Pay off highest-interest debts first to minimize total interest paid.",
    category: "Planners",
    icon: "🌊",
  },
  {
    id: "50-30-20",
    name: "50/30/20 Budget Planner",
    description: "Apply the famous 50/30/20 rule to needs, wants, and savings.",
    category: "Planners",
    icon: "🥧",
  },
  {
    id: "wedding-budget",
    name: "Wedding Budget Planner",
    description: "Plan every aspect of your wedding budget with category breakdowns.",
    category: "Planners",
    icon: "💍",
  },
  {
    id: "vacation-budget",
    name: "Vacation Budget Planner",
    description: "Plan your dream vacation with a complete cost breakdown and savings timeline.",
    category: "Planners",
    icon: "✈️",
  },
  {
    id: "baby-cost",
    name: "Baby Cost Planner",
    description: "Estimate the first-year costs of having a baby and create a savings plan.",
    category: "Planners",
    icon: "👶",
  },
  {
    id: "college-savings",
    name: "College Savings Planner",
    description: "Calculate how much to save monthly to fund your child's college education.",
    category: "Planners",
    icon: "🎓",
  },
  {
    id: "side-hustle",
    name: "Side Hustle Income Planner",
    description: "Map out your side hustle income potential and allocate earnings strategically.",
    category: "Planners",
    icon: "💼",
  },
  {
    id: "financial-freedom",
    name: "Financial Freedom Planner",
    description: "Calculate your FIRE number and the path to financial independence.",
    category: "Planners",
    icon: "🔥",
  },

  // ANALYZERS
  {
    id: "rent-vs-buy",
    name: "Rent vs Buy Analyzer",
    description: "Compare the true costs of renting vs buying a home over any time horizon.",
    category: "Analyzers",
    icon: "⚖️",
  },
  {
    id: "subscription-audit",
    name: "Subscription Audit Tool",
    description: "Audit all your subscriptions, find hidden costs, and cut what you don't use.",
    category: "Analyzers",
    icon: "🔍",
  },
  {
    id: "spending-pattern",
    name: "Spending Pattern Analyzer",
    description: "Analyze your spending patterns to discover where your money actually goes.",
    category: "Analyzers",
    icon: "🔎",
  },
  {
    id: "investment-risk",
    name: "Investment Risk Analyzer",
    description: "Assess your risk tolerance and get a recommended investment allocation.",
    category: "Analyzers",
    icon: "📊",
  },
  {
    id: "debt-to-income",
    name: "Debt-to-Income Ratio Analyzer",
    description: "Calculate your DTI ratio and understand what lenders see when you apply.",
    category: "Analyzers",
    icon: "📐",
  },
  {
    id: "insurance-needs",
    name: "Insurance Needs Analyzer",
    description: "Determine exactly how much life and disability insurance you actually need.",
    category: "Analyzers",
    icon: "🔒",
  },
  {
    id: "tax-deduction",
    name: "Tax Deduction Finder",
    description: "Discover commonly missed tax deductions based on your life situation.",
    category: "Analyzers",
    icon: "🧾",
  },
  {
    id: "expense-category",
    name: "Expense Category Analyzer",
    description: "Break down expenses by category and compare to healthy benchmarks.",
    category: "Analyzers",
    icon: "🗂️",
  },
  {
    id: "cash-flow",
    name: "Cash Flow Analyzer",
    description: "Visualize your monthly cash flow—what comes in, goes out, and stays.",
    category: "Analyzers",
    icon: "💸",
  },
  {
    id: "financial-health",
    name: "Financial Health Score",
    description: "Get a comprehensive financial health score across 8 key dimensions.",
    category: "Analyzers",
    icon: "❤️",
  },

  // TRACKERS
  {
    id: "net-worth-tracker",
    name: "Net Worth Tracker",
    description: "Track your net worth over time and visualize your wealth-building progress.",
    category: "Trackers",
    icon: "📈",
  },
  {
    id: "bill-payment",
    name: "Bill Payment Tracker",
    description: "Never miss a bill again — track due dates, amounts, and payment status.",
    category: "Trackers",
    icon: "📋",
  },
  {
    id: "savings-progress",
    name: "Savings Progress Tracker",
    description: "Track progress toward multiple savings goals simultaneously.",
    category: "Trackers",
    icon: "🎯",
  },
  {
    id: "investment-portfolio",
    name: "Investment Portfolio Tracker",
    description: "Monitor your investment portfolio allocation and performance.",
    category: "Trackers",
    icon: "📊",
  },
  {
    id: "debt-payoff-tracker",
    name: "Debt Payoff Tracker",
    description: "Watch your debt balances shrink as you track payments over time.",
    category: "Trackers",
    icon: "🏆",
  },
  {
    id: "income-expenses",
    name: "Income vs Expenses Tracker",
    description: "Track monthly income vs expenses to spot trends and optimize cash flow.",
    category: "Trackers",
    icon: "⚡",
  },
  {
    id: "financial-goals",
    name: "Financial Goals Tracker",
    description: "Set, track, and celebrate progress on all your financial goals.",
    category: "Trackers",
    icon: "🚀",
  },
  {
    id: "emergency-fund-tracker",
    name: "Emergency Fund Tracker",
    description: "Track your emergency fund growth and stay motivated to hit your target.",
    category: "Trackers",
    icon: "🛡️",
  },

  // OPTIMIZERS
  {
    id: "credit-card-rewards",
    name: "Credit Card Rewards Optimizer",
    description: "Find the best credit cards for your spending patterns to maximize rewards.",
    category: "Optimizers",
    icon: "🃏",
  },
  {
    id: "bank-account",
    name: "Bank Account Optimizer",
    description: "Optimize your bank account structure to maximize interest and minimize fees.",
    category: "Optimizers",
    icon: "🏦",
  },
  {
    id: "bill-negotiation",
    name: "Bill Negotiation Script Generator",
    description: "Generate proven scripts to negotiate lower rates on any bill or subscription.",
    category: "Optimizers",
    icon: "📞",
  },
  {
    id: "salary-negotiation",
    name: "Salary Negotiation Prep Tool",
    description: "Build your case for a raise with market data, scripts, and talking points.",
    category: "Optimizers",
    icon: "💬",
  },
  {
    id: "auto-savings",
    name: "Automatic Savings Rule Builder",
    description: "Design a personalized automatic savings system that works on autopilot.",
    category: "Optimizers",
    icon: "🤖",
  },
  {
    id: "investment-allocation",
    name: "Investment Allocation Optimizer",
    description: "Get an optimized investment allocation based on your age, goals, and timeline.",
    category: "Optimizers",
    icon: "🎯",
  },
  {
    id: "conscious-spending",
    name: "Conscious Spending Plan Builder",
    description: "Build a guilt-free spending plan that lets you spend richly on what you love.",
    category: "Optimizers",
    icon: "✨",
  },
];

export const toolCategories: ToolCategory[] = [
  "Calculators",
  "Planners",
  "Analyzers",
  "Trackers",
  "Optimizers",
];

export function getToolById(id: string): Tool | undefined {
  return tools.find((t) => t.id === id);
}

export function getToolsByCategory(category: ToolCategory): Tool[] {
  return tools.filter((t) => t.category === category);
}

export const featuredToolIds = [
  "compound-interest",
  "retirement-savings",
  "mortgage-payment",
  "50-30-20",
  "financial-health",
  "debt-snowball",
];
