export interface FieldDef {
  name: string;
  label: string;
  type: "number" | "text" | "select";
  placeholder?: string;
  defaultValue?: string | number;
  options?: { label: string; value: string }[];
  prefix?: string;
  suffix?: string;
  min?: number;
  max?: number;
  step?: number;
}

export interface ResultItem {
  label: string;
  value: string;
  highlight?: boolean;
  color?: "green" | "red" | "amber" | "blue";
}

export interface ToolConfig {
  fields: FieldDef[];
  calculate: (values: Record<string, number | string>) => ResultItem[];
  buttonText?: string;
}

function n(v: number | string): number {
  return typeof v === "string" ? parseFloat(v) || 0 : v;
}

function fmt(v: number): string {
  return v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtI(v: number): string {
  return Math.round(v).toLocaleString("en-US");
}

const configs: Record<string, ToolConfig> = {
  "compound-interest": {
    fields: [
      { name: "principal", label: "Initial Investment", type: "number", prefix: "$", defaultValue: 10000 },
      { name: "monthly", label: "Monthly Contribution", type: "number", prefix: "$", defaultValue: 500 },
      { name: "rate", label: "Annual Interest Rate", type: "number", suffix: "%", defaultValue: 7, step: 0.1 },
      { name: "years", label: "Time Period (Years)", type: "number", defaultValue: 20 },
      { name: "compound", label: "Compounding Frequency", type: "select", defaultValue: "12", options: [
        { label: "Monthly", value: "12" }, { label: "Quarterly", value: "4" }, { label: "Annually", value: "1" }
      ]},
    ],
    calculate: (v) => {
      const P = n(v.principal), m = n(v.monthly), r = n(v.rate) / 100, y = n(v.years), freq = n(v.compound);
      const rn = r / freq, periods = freq * y;
      const futureP = P * Math.pow(1 + rn, periods);
      const futureM = m * ((Math.pow(1 + rn, periods) - 1) / rn);
      const total = futureP + futureM;
      const contributed = P + m * 12 * y;
      const interest = total - contributed;
      return [
        { label: "Future Value", value: "$" + fmt(total), highlight: true, color: "green" },
        { label: "Total Contributed", value: "$" + fmt(contributed), color: "blue" },
        { label: "Interest Earned", value: "$" + fmt(interest), color: "green" },
        { label: "Return on Investment", value: fmt((interest / contributed) * 100) + "%", color: "amber" },
        { label: "Interest as % of Total", value: fmt((interest / total) * 100) + "%" },
      ];
    },
  },
  "retirement-savings": {
    fields: [
      { name: "age", label: "Current Age", type: "number", defaultValue: 30 },
      { name: "retireAge", label: "Retirement Age", type: "number", defaultValue: 65 },
      { name: "current", label: "Current Savings", type: "number", prefix: "$", defaultValue: 50000 },
      { name: "monthly", label: "Monthly Contribution", type: "number", prefix: "$", defaultValue: 1000 },
      { name: "rate", label: "Expected Annual Return", type: "number", suffix: "%", defaultValue: 7, step: 0.1 },
      { name: "income", label: "Desired Annual Retirement Income", type: "number", prefix: "$", defaultValue: 80000 },
    ],
    calculate: (v) => {
      const years = n(v.retireAge) - n(v.age), r = n(v.rate) / 100, P = n(v.current), m = n(v.monthly);
      const future = P * Math.pow(1 + r / 12, years * 12) + m * ((Math.pow(1 + r / 12, years * 12) - 1) / (r / 12));
      const needed = n(v.income) * 25;
      const gap = needed - future;
      const contributed = P + m * 12 * years;
      return [
        { label: "Projected Retirement Savings", value: "$" + fmt(future), highlight: true, color: future >= needed ? "green" : "red" },
        { label: "Target (25x Income Rule)", value: "$" + fmt(needed), color: "blue" },
        { label: gap > 0 ? "Savings Gap" : "Surplus", value: "$" + fmt(Math.abs(gap)), color: gap > 0 ? "red" : "green" },
        { label: "Total Contributions", value: "$" + fmt(contributed) },
        { label: "Interest Earned", value: "$" + fmt(future - contributed), color: "green" },
        { label: "Years Until Retirement", value: years + " years" },
      ];
    },
  },
  "mortgage-payment": {
    fields: [
      { name: "price", label: "Home Price", type: "number", prefix: "$", defaultValue: 400000 },
      { name: "down", label: "Down Payment", type: "number", suffix: "%", defaultValue: 20 },
      { name: "rate", label: "Interest Rate", type: "number", suffix: "%", defaultValue: 6.5, step: 0.125 },
      { name: "term", label: "Loan Term (Years)", type: "number", defaultValue: 30 },
      { name: "tax", label: "Annual Property Tax", type: "number", prefix: "$", defaultValue: 5000 },
      { name: "insurance", label: "Annual Insurance", type: "number", prefix: "$", defaultValue: 1500 },
    ],
    calculate: (v) => {
      const price = n(v.price), downPct = n(v.down) / 100, r = n(v.rate) / 100 / 12, term = n(v.term) * 12;
      const loan = price * (1 - downPct);
      const payment = loan * (r * Math.pow(1 + r, term)) / (Math.pow(1 + r, term) - 1);
      const totalPaid = payment * term;
      const totalInterest = totalPaid - loan;
      const monthlyTax = n(v.tax) / 12, monthlyIns = n(v.insurance) / 12;
      return [
        { label: "Monthly P&I Payment", value: "$" + fmt(payment), highlight: true, color: "green" },
        { label: "Total Monthly (with Tax & Insurance)", value: "$" + fmt(payment + monthlyTax + monthlyIns), color: "blue" },
        { label: "Loan Amount", value: "$" + fmt(loan) },
        { label: "Down Payment", value: "$" + fmt(price * downPct) },
        { label: "Total Interest Paid", value: "$" + fmt(totalInterest), color: "red" },
        { label: "Total Cost of Loan", value: "$" + fmt(totalPaid) },
      ];
    },
  },
  "loan-payoff": {
    fields: [
      { name: "balance", label: "Current Balance", type: "number", prefix: "$", defaultValue: 25000 },
      { name: "rate", label: "Interest Rate", type: "number", suffix: "%", defaultValue: 5.5, step: 0.1 },
      { name: "payment", label: "Monthly Payment", type: "number", prefix: "$", defaultValue: 500 },
      { name: "extra", label: "Extra Monthly Payment", type: "number", prefix: "$", defaultValue: 0 },
    ],
    calculate: (v) => {
      const B = n(v.balance), r = n(v.rate) / 100 / 12, pmt = n(v.payment) + n(v.extra);
      if (pmt <= B * r) return [{ label: "Error", value: "Payment too low to cover interest", color: "red" }];
      const months = Math.ceil(-Math.log(1 - (B * r) / pmt) / Math.log(1 + r));
      const totalPaid = pmt * months;
      const interest = totalPaid - B;
      const noExtraMonths = n(v.extra) > 0 ? Math.ceil(-Math.log(1 - (B * r) / n(v.payment)) / Math.log(1 + r)) : months;
      const saved = n(v.extra) > 0 ? (n(v.payment) * noExtraMonths) - totalPaid : 0;
      return [
        { label: "Payoff Time", value: Math.floor(months / 12) + " years " + (months % 12) + " months", highlight: true, color: "green" },
        { label: "Total Interest Paid", value: "$" + fmt(interest), color: "red" },
        { label: "Total Amount Paid", value: "$" + fmt(totalPaid) },
        ...(n(v.extra) > 0 ? [
          { label: "Time Saved with Extra Payment", value: (noExtraMonths - months) + " months", color: "green" as const },
          { label: "Money Saved", value: "$" + fmt(saved), color: "green" as const },
        ] : []),
      ];
    },
  },
  "investment-return": {
    fields: [
      { name: "initial", label: "Initial Investment", type: "number", prefix: "$", defaultValue: 10000 },
      { name: "final", label: "Final Value", type: "number", prefix: "$", defaultValue: 25000 },
      { name: "years", label: "Time Period (Years)", type: "number", defaultValue: 5 },
      { name: "dividends", label: "Total Dividends Received", type: "number", prefix: "$", defaultValue: 0 },
    ],
    calculate: (v) => {
      const init = n(v.initial), final = n(v.final), y = n(v.years), divs = n(v.dividends);
      const totalReturn = (final + divs - init) / init * 100;
      const annualized = (Math.pow((final + divs) / init, 1 / y) - 1) * 100;
      const profit = final + divs - init;
      return [
        { label: "Total Return", value: fmt(totalReturn) + "%", highlight: true, color: totalReturn > 0 ? "green" : "red" },
        { label: "Annualized Return", value: fmt(annualized) + "%", color: annualized > 0 ? "green" : "red" },
        { label: "Total Profit/Loss", value: "$" + fmt(profit), color: profit > 0 ? "green" : "red" },
        { label: "Capital Gain", value: "$" + fmt(final - init) },
        { label: "Dividend Income", value: "$" + fmt(divs) },
      ];
    },
  },
  "emergency-fund": {
    fields: [
      { name: "expenses", label: "Monthly Essential Expenses", type: "number", prefix: "$", defaultValue: 3500 },
      { name: "income", label: "Monthly Income", type: "number", prefix: "$", defaultValue: 6000 },
      { name: "stability", label: "Job Stability", type: "select", defaultValue: "3", options: [
        { label: "Very Stable (3 months)", value: "3" }, { label: "Moderate (6 months)", value: "6" },
        { label: "Unstable/Freelance (9 months)", value: "9" }, { label: "High Risk (12 months)", value: "12" },
      ]},
      { name: "current", label: "Current Emergency Savings", type: "number", prefix: "$", defaultValue: 5000 },
    ],
    calculate: (v) => {
      const exp = n(v.expenses), months = n(v.stability), current = n(v.current), income = n(v.income);
      const target = exp * months;
      const gap = Math.max(0, target - current);
      const pct = Math.min(100, (current / target) * 100);
      const monthlySave = income * 0.2;
      const monthsToGoal = gap > 0 ? Math.ceil(gap / monthlySave) : 0;
      return [
        { label: "Target Emergency Fund", value: "$" + fmt(target), highlight: true, color: "blue" },
        { label: "Current Progress", value: fmt(pct) + "%", color: pct >= 100 ? "green" : pct >= 50 ? "amber" : "red" },
        { label: "Amount Still Needed", value: "$" + fmt(gap), color: gap > 0 ? "red" : "green" },
        { label: "Saving 20% of Income ($" + fmt(monthlySave) + "/mo)", value: monthsToGoal > 0 ? monthsToGoal + " months to goal" : "Goal reached!", color: monthsToGoal === 0 ? "green" : "amber" },
      ];
    },
  },
  "net-worth": {
    fields: [
      { name: "cash", label: "Cash & Savings", type: "number", prefix: "$", defaultValue: 15000 },
      { name: "investments", label: "Investments (401k, IRA, Stocks)", type: "number", prefix: "$", defaultValue: 50000 },
      { name: "property", label: "Property Value", type: "number", prefix: "$", defaultValue: 300000 },
      { name: "other", label: "Other Assets (Car, etc.)", type: "number", prefix: "$", defaultValue: 20000 },
      { name: "mortgage", label: "Mortgage Balance", type: "number", prefix: "$", defaultValue: 240000 },
      { name: "loans", label: "Student/Car/Other Loans", type: "number", prefix: "$", defaultValue: 15000 },
      { name: "credit", label: "Credit Card Debt", type: "number", prefix: "$", defaultValue: 3000 },
    ],
    calculate: (v) => {
      const assets = n(v.cash) + n(v.investments) + n(v.property) + n(v.other);
      const liabilities = n(v.mortgage) + n(v.loans) + n(v.credit);
      const netWorth = assets - liabilities;
      return [
        { label: "Net Worth", value: "$" + fmt(netWorth), highlight: true, color: netWorth > 0 ? "green" : "red" },
        { label: "Total Assets", value: "$" + fmt(assets), color: "blue" },
        { label: "Total Liabilities", value: "$" + fmt(liabilities), color: "red" },
        { label: "Debt-to-Asset Ratio", value: fmt((liabilities / assets) * 100) + "%", color: (liabilities / assets) < 0.5 ? "green" : "red" },
        { label: "Liquid Assets", value: "$" + fmt(n(v.cash) + n(v.investments)) },
      ];
    },
  },
  "savings-goal": {
    fields: [
      { name: "goal", label: "Savings Goal", type: "number", prefix: "$", defaultValue: 20000 },
      { name: "current", label: "Current Savings", type: "number", prefix: "$", defaultValue: 2000 },
      { name: "monthly", label: "Monthly Savings", type: "number", prefix: "$", defaultValue: 800 },
      { name: "rate", label: "Savings Account APY", type: "number", suffix: "%", defaultValue: 4.5, step: 0.1 },
    ],
    calculate: (v) => {
      const goal = n(v.goal), current = n(v.current), monthly = n(v.monthly), r = n(v.rate) / 100 / 12;
      let balance = current, months = 0;
      while (balance < goal && months < 600) { balance = balance * (1 + r) + monthly; months++; }
      const pct = Math.min(100, (current / goal) * 100);
      const interest = balance - current - monthly * months;
      return [
        { label: "Time to Goal", value: Math.floor(months / 12) + " years " + (months % 12) + " months", highlight: true, color: "green" },
        { label: "Current Progress", value: fmt(pct) + "%", color: pct >= 75 ? "green" : pct >= 50 ? "amber" : "blue" },
        { label: "Remaining Amount", value: "$" + fmt(goal - current) },
        { label: "Interest Earned Along the Way", value: "$" + fmt(Math.max(0, interest)), color: "green" },
        { label: "Target Date", value: new Date(Date.now() + months * 30.44 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { month: "long", year: "numeric" }) },
      ];
    },
  },
  "credit-card-payoff": {
    fields: [
      { name: "balance", label: "Credit Card Balance", type: "number", prefix: "$", defaultValue: 8000 },
      { name: "apr", label: "APR", type: "number", suffix: "%", defaultValue: 22.99, step: 0.01 },
      { name: "payment", label: "Monthly Payment", type: "number", prefix: "$", defaultValue: 250 },
    ],
    calculate: (v) => {
      const B = n(v.balance), r = n(v.apr) / 100 / 12, pmt = n(v.payment);
      if (pmt <= B * r) return [{ label: "Error", value: "Payment doesn't cover interest! Minimum: $" + fmt(B * r + 1), color: "red" }];
      const months = Math.ceil(-Math.log(1 - (B * r) / pmt) / Math.log(1 + r));
      const totalPaid = pmt * months;
      const interest = totalPaid - B;
      return [
        { label: "Payoff Time", value: months + " months (" + (months / 12).toFixed(1) + " years)", highlight: true, color: "green" },
        { label: "Total Interest Paid", value: "$" + fmt(interest), color: "red" },
        { label: "Total Amount Paid", value: "$" + fmt(totalPaid) },
        { label: "Interest as % of Balance", value: fmt((interest / B) * 100) + "%", color: "red" },
      ];
    },
  },
  "inflation-impact": {
    fields: [
      { name: "amount", label: "Current Amount", type: "number", prefix: "$", defaultValue: 100000 },
      { name: "rate", label: "Expected Inflation Rate", type: "number", suffix: "%", defaultValue: 3, step: 0.1 },
      { name: "years", label: "Years Into Future", type: "number", defaultValue: 20 },
    ],
    calculate: (v) => {
      const amt = n(v.amount), r = n(v.rate) / 100, y = n(v.years);
      const futureValue = amt / Math.pow(1 + r, y);
      const lost = amt - futureValue;
      return [
        { label: "Purchasing Power in " + y + " Years", value: "$" + fmt(futureValue), highlight: true, color: "red" },
        { label: "Purchasing Power Lost", value: "$" + fmt(lost), color: "red" },
        { label: "Percentage Lost", value: fmt((lost / amt) * 100) + "%", color: "red" },
        { label: "Price of $100 Item in " + y + " Years", value: "$" + fmt(100 * Math.pow(1 + r, y)), color: "amber" },
      ];
    },
  },
  "tax-bracket": {
    fields: [
      { name: "income", label: "Annual Taxable Income", type: "number", prefix: "$", defaultValue: 85000 },
      { name: "filing", label: "Filing Status", type: "select", defaultValue: "single", options: [
        { label: "Single", value: "single" }, { label: "Married Filing Jointly", value: "married" },
      ]},
    ],
    calculate: (v) => {
      const income = n(v.income);
      const single = [[11600,0.10],[47150,0.12],[100525,0.22],[191950,0.24],[243725,0.32],[609350,0.35],[Infinity,0.37]];
      const married = [[23200,0.10],[94300,0.12],[201050,0.22],[383900,0.24],[487450,0.32],[731200,0.35],[Infinity,0.37]];
      const brackets = v.filing === "married" ? married : single;
      let tax = 0, prev = 0;
      for (const [limit, rate] of brackets) {
        if (income <= prev) break;
        const taxable = Math.min(income, limit as number) - prev;
        tax += taxable * (rate as number);
        prev = limit as number;
      }
      const effective = (tax / income) * 100;
      const marginal = brackets.find(([l]) => income <= (l as number))?.[1] as number * 100;
      return [
        { label: "Total Federal Tax", value: "$" + fmt(tax), highlight: true, color: "red" },
        { label: "Effective Tax Rate", value: fmt(effective) + "%", color: "amber" },
        { label: "Marginal Tax Bracket", value: fmt(marginal) + "%", color: "red" },
        { label: "After-Tax Income", value: "$" + fmt(income - tax), color: "green" },
        { label: "Monthly Take-Home (Federal Only)", value: "$" + fmt((income - tax) / 12), color: "green" },
      ];
    },
  },
  "hourly-salary": {
    fields: [
      { name: "hourly", label: "Hourly Rate", type: "number", prefix: "$", defaultValue: 35, step: 0.5 },
      { name: "hours", label: "Hours Per Week", type: "number", defaultValue: 40 },
      { name: "weeks", label: "Weeks Per Year (minus vacation)", type: "number", defaultValue: 50 },
    ],
    calculate: (v) => {
      const h = n(v.hourly), hrs = n(v.hours), wks = n(v.weeks);
      const annual = h * hrs * wks;
      return [
        { label: "Annual Salary", value: "$" + fmt(annual), highlight: true, color: "green" },
        { label: "Monthly Income", value: "$" + fmt(annual / 12) },
        { label: "Bi-Weekly Paycheck", value: "$" + fmt(annual / 26) },
        { label: "Weekly Income", value: "$" + fmt(h * hrs) },
        { label: "Daily Income (8hr)", value: "$" + fmt(h * 8) },
      ];
    },
  },
  "tip-calculator": {
    fields: [
      { name: "bill", label: "Bill Amount", type: "number", prefix: "$", defaultValue: 85 },
      { name: "tip", label: "Tip Percentage", type: "number", suffix: "%", defaultValue: 20 },
      { name: "people", label: "Split Between", type: "number", defaultValue: 1 },
    ],
    calculate: (v) => {
      const bill = n(v.bill), tip = n(v.tip) / 100, ppl = Math.max(1, n(v.people));
      const tipAmt = bill * tip, total = bill + tipAmt;
      return [
        { label: "Tip Amount", value: "$" + fmt(tipAmt), highlight: true, color: "green" },
        { label: "Total Bill", value: "$" + fmt(total), color: "blue" },
        { label: "Per Person", value: "$" + fmt(total / ppl) },
        { label: "Tip Per Person", value: "$" + fmt(tipAmt / ppl) },
      ];
    },
  },
  "down-payment": {
    fields: [
      { name: "price", label: "Home Price", type: "number", prefix: "$", defaultValue: 350000 },
      { name: "pct", label: "Down Payment %", type: "number", suffix: "%", defaultValue: 20 },
      { name: "savings", label: "Current Savings", type: "number", prefix: "$", defaultValue: 30000 },
      { name: "monthly", label: "Monthly Savings", type: "number", prefix: "$", defaultValue: 1500 },
    ],
    calculate: (v) => {
      const price = n(v.price), pct = n(v.pct) / 100, savings = n(v.savings), monthly = n(v.monthly);
      const needed = price * pct;
      const closing = price * 0.03;
      const total = needed + closing;
      const gap = Math.max(0, total - savings);
      const months = gap > 0 ? Math.ceil(gap / monthly) : 0;
      return [
        { label: "Down Payment Needed", value: "$" + fmt(needed), highlight: true, color: "blue" },
        { label: "Estimated Closing Costs (3%)", value: "$" + fmt(closing) },
        { label: "Total Cash Needed", value: "$" + fmt(total), color: "amber" },
        { label: "Amount Still Needed", value: "$" + fmt(gap), color: gap > 0 ? "red" : "green" },
        { label: "Months to Save", value: months > 0 ? months + " months" : "Ready now!", color: months === 0 ? "green" : "amber" },
      ];
    },
  },
  "car-affordability": {
    fields: [
      { name: "income", label: "Monthly Income", type: "number", prefix: "$", defaultValue: 5000 },
      { name: "down", label: "Down Payment", type: "number", prefix: "$", defaultValue: 5000 },
      { name: "rate", label: "Loan Interest Rate", type: "number", suffix: "%", defaultValue: 6, step: 0.1 },
      { name: "term", label: "Loan Term (Months)", type: "number", defaultValue: 60 },
    ],
    calculate: (v) => {
      const income = n(v.income), down = n(v.down), r = n(v.rate) / 100 / 12, term = n(v.term);
      const maxPayment = income * 0.15;
      const maxLoan = maxPayment * ((1 - Math.pow(1 + r, -term)) / r);
      const maxPrice = maxLoan + down;
      return [
        { label: "Max Car Price (15% Rule)", value: "$" + fmt(maxPrice), highlight: true, color: "green" },
        { label: "Max Monthly Payment", value: "$" + fmt(maxPayment), color: "blue" },
        { label: "Max Loan Amount", value: "$" + fmt(maxLoan) },
        { label: "Conservative Budget (10%)", value: "$" + fmt((income * 0.10) * ((1 - Math.pow(1 + r, -term)) / r) + down), color: "amber" },
        { label: "Total Cost of Loan", value: "$" + fmt(maxPayment * term) },
      ];
    },
  },
};

// PLANNERS
configs["monthly-budget"] = {
  fields: [
    { name: "income", label: "Monthly Income", type: "number", prefix: "$", defaultValue: 6000 },
    { name: "housing", label: "Housing (Rent/Mortgage)", type: "number", prefix: "$", defaultValue: 1500 },
    { name: "utilities", label: "Utilities", type: "number", prefix: "$", defaultValue: 200 },
    { name: "food", label: "Food & Groceries", type: "number", prefix: "$", defaultValue: 600 },
    { name: "transport", label: "Transportation", type: "number", prefix: "$", defaultValue: 400 },
    { name: "insurance", label: "Insurance", type: "number", prefix: "$", defaultValue: 300 },
    { name: "entertainment", label: "Entertainment", type: "number", prefix: "$", defaultValue: 200 },
    { name: "other", label: "Other Expenses", type: "number", prefix: "$", defaultValue: 300 },
  ],
  calculate: (v) => {
    const income = n(v.income);
    const expenses = n(v.housing) + n(v.utilities) + n(v.food) + n(v.transport) + n(v.insurance) + n(v.entertainment) + n(v.other);
    const surplus = income - expenses;
    const savingsRate = (surplus / income) * 100;
    return [
      { label: "Monthly Surplus/Deficit", value: "$" + fmt(surplus), highlight: true, color: surplus >= 0 ? "green" : "red" },
      { label: "Total Expenses", value: "$" + fmt(expenses), color: "red" },
      { label: "Savings Rate", value: fmt(savingsRate) + "%", color: savingsRate >= 20 ? "green" : savingsRate >= 10 ? "amber" : "red" },
      { label: "Housing % of Income", value: fmt((n(v.housing) / income) * 100) + "% (target: <30%)", color: n(v.housing) / income < 0.3 ? "green" : "red" },
      { label: "Annual Savings Potential", value: "$" + fmt(surplus * 12), color: "green" },
    ];
  },
};

configs["debt-snowball"] = {
  fields: [
    { name: "debt1", label: "Smallest Debt Balance", type: "number", prefix: "$", defaultValue: 800 },
    { name: "rate1", label: "Smallest Debt APR", type: "number", suffix: "%", defaultValue: 15 },
    { name: "debt2", label: "Medium Debt Balance", type: "number", prefix: "$", defaultValue: 5000 },
    { name: "rate2", label: "Medium Debt APR", type: "number", suffix: "%", defaultValue: 20 },
    { name: "debt3", label: "Largest Debt Balance", type: "number", prefix: "$", defaultValue: 12000 },
    { name: "rate3", label: "Largest Debt APR", type: "number", suffix: "%", defaultValue: 8 },
    { name: "budget", label: "Total Monthly Debt Budget", type: "number", prefix: "$", defaultValue: 600 },
  ],
  calculate: (v) => {
    const totalDebt = n(v.debt1) + n(v.debt2) + n(v.debt3);
    const avgRate = (n(v.rate1) * n(v.debt1) + n(v.rate2) * n(v.debt2) + n(v.rate3) * n(v.debt3)) / totalDebt;
    const months = Math.ceil(totalDebt / n(v.budget) * 1.3);
    return [
      { label: "Total Debt", value: "$" + fmt(totalDebt), highlight: true, color: "red" },
      { label: "Snowball Order", value: "Smallest → Medium → Largest", color: "blue" },
      { label: "First Win (Smallest Payoff)", value: "~" + Math.ceil(n(v.debt1) / (n(v.budget) * 0.5)) + " months", color: "green" },
      { label: "Estimated Total Payoff", value: "~" + months + " months", color: "amber" },
      { label: "Weighted Average APR", value: fmt(avgRate) + "%", color: "red" },
      { label: "Monthly Budget", value: "$" + fmt(n(v.budget)) },
    ];
  },
};

configs["debt-avalanche"] = {
  fields: [
    { name: "debt1", label: "Highest APR Debt Balance", type: "number", prefix: "$", defaultValue: 5000 },
    { name: "rate1", label: "Highest APR", type: "number", suffix: "%", defaultValue: 24.99 },
    { name: "debt2", label: "Medium APR Debt Balance", type: "number", prefix: "$", defaultValue: 8000 },
    { name: "rate2", label: "Medium APR", type: "number", suffix: "%", defaultValue: 15 },
    { name: "debt3", label: "Lowest APR Debt Balance", type: "number", prefix: "$", defaultValue: 12000 },
    { name: "rate3", label: "Lowest APR", type: "number", suffix: "%", defaultValue: 5 },
    { name: "budget", label: "Total Monthly Debt Budget", type: "number", prefix: "$", defaultValue: 700 },
  ],
  calculate: (v) => {
    const totalDebt = n(v.debt1) + n(v.debt2) + n(v.debt3);
    const months = Math.ceil(totalDebt / n(v.budget) * 1.2);
    return [
      { label: "Total Debt", value: "$" + fmt(totalDebt), highlight: true, color: "red" },
      { label: "Avalanche Order", value: "Highest APR → Medium → Lowest", color: "blue" },
      { label: "Attack First", value: "$" + fmt(n(v.debt1)) + " at " + n(v.rate1) + "% APR", color: "red" },
      { label: "Estimated Total Payoff", value: "~" + months + " months", color: "amber" },
      { label: "Saves More Interest Than Snowball", value: "Yes — mathematically optimal", color: "green" },
    ];
  },
};

configs["fifty-thirty-twenty"] = {
  fields: [
    { name: "income", label: "Monthly After-Tax Income", type: "number", prefix: "$", defaultValue: 5000 },
  ],
  calculate: (v) => {
    const income = n(v.income);
    return [
      { label: "Needs (50%)", value: "$" + fmt(income * 0.5), highlight: true, color: "blue" },
      { label: "  Housing, Food, Utilities, Insurance, Transport", value: "Max $" + fmt(income * 0.5) },
      { label: "Wants (30%)", value: "$" + fmt(income * 0.3), highlight: true, color: "amber" },
      { label: "  Entertainment, Dining, Shopping, Hobbies", value: "Max $" + fmt(income * 0.3) },
      { label: "Savings & Debt (20%)", value: "$" + fmt(income * 0.2), highlight: true, color: "green" },
      { label: "  Emergency Fund, Investments, Extra Debt Payments", value: "Min $" + fmt(income * 0.2) },
      { label: "Annual Savings at 20%", value: "$" + fmt(income * 0.2 * 12), color: "green" },
    ];
  },
};

// Simple planners for remaining tools
const simplePlanners: Record<string, ToolConfig> = {
  "wedding-budget": {
    fields: [
      { name: "total", label: "Total Wedding Budget", type: "number", prefix: "$", defaultValue: 30000 },
      { name: "guests", label: "Number of Guests", type: "number", defaultValue: 100 },
    ],
    calculate: (v) => {
      const b = n(v.total), g = n(v.guests);
      return [
        { label: "Per Guest Cost", value: "$" + fmt(b / g), highlight: true, color: "blue" },
        { label: "Venue & Catering (45%)", value: "$" + fmt(b * 0.45), color: "amber" },
        { label: "Photography & Video (12%)", value: "$" + fmt(b * 0.12) },
        { label: "Flowers & Decor (10%)", value: "$" + fmt(b * 0.10) },
        { label: "Music & Entertainment (8%)", value: "$" + fmt(b * 0.08) },
        { label: "Attire & Beauty (8%)", value: "$" + fmt(b * 0.08) },
        { label: "Stationery & Misc (7%)", value: "$" + fmt(b * 0.07) },
        { label: "Contingency (10%)", value: "$" + fmt(b * 0.10), color: "green" },
      ];
    },
  },
  "vacation-budget": {
    fields: [
      { name: "days", label: "Trip Duration (Days)", type: "number", defaultValue: 7 },
      { name: "people", label: "Number of Travelers", type: "number", defaultValue: 2 },
      { name: "hotel", label: "Nightly Hotel Rate", type: "number", prefix: "$", defaultValue: 150 },
      { name: "flight", label: "Flight Cost Per Person", type: "number", prefix: "$", defaultValue: 400 },
      { name: "daily", label: "Daily Spending (Food, Activities)", type: "number", prefix: "$", defaultValue: 100 },
    ],
    calculate: (v) => {
      const d = n(v.days), p = n(v.people), h = n(v.hotel), f = n(v.flight), daily = n(v.daily);
      const hotel = h * d, flights = f * p, spending = daily * d * p, total = hotel + flights + spending;
      return [
        { label: "Total Trip Cost", value: "$" + fmt(total), highlight: true, color: "blue" },
        { label: "Accommodation", value: "$" + fmt(hotel) },
        { label: "Flights", value: "$" + fmt(flights) },
        { label: "Daily Spending", value: "$" + fmt(spending) },
        { label: "Cost Per Person", value: "$" + fmt(total / p), color: "green" },
        { label: "Cost Per Day", value: "$" + fmt(total / d) },
      ];
    },
  },
  "baby-cost": {
    fields: [
      { name: "income", label: "Household Monthly Income", type: "number", prefix: "$", defaultValue: 8000 },
    ],
    calculate: (v) => {
      const inc = n(v.income);
      return [
        { label: "Estimated First Year Cost", value: "$12,000 - $15,000", highlight: true, color: "amber" },
        { label: "Monthly Baby Budget (Est.)", value: "$" + fmt(1200), color: "blue" },
        { label: "% of Income", value: fmt((1200 / inc) * 100) + "%", color: (1200 / inc) < 0.2 ? "green" : "red" },
        { label: "Diapers & Wipes (Annual)", value: "$800 - $1,200" },
        { label: "Formula (if needed, Annual)", value: "$1,200 - $2,000" },
        { label: "Childcare (Monthly)", value: "$800 - $2,500" },
        { label: "Start Saving", value: "$" + fmt(1200) + "/mo recommended", color: "green" },
      ];
    },
  },
  "college-savings": {
    fields: [
      { name: "childAge", label: "Child's Current Age", type: "number", defaultValue: 3 },
      { name: "cost", label: "Expected Annual College Cost", type: "number", prefix: "$", defaultValue: 35000 },
      { name: "years", label: "Years of College", type: "number", defaultValue: 4 },
      { name: "current", label: "Current 529 Balance", type: "number", prefix: "$", defaultValue: 5000 },
      { name: "rate", label: "Expected Return", type: "number", suffix: "%", defaultValue: 6 },
    ],
    calculate: (v) => {
      const yearsToCollege = 18 - n(v.childAge), totalCost = n(v.cost) * n(v.years) * Math.pow(1.03, yearsToCollege);
      const r = n(v.rate) / 100 / 12, months = yearsToCollege * 12;
      const futureOfCurrent = n(v.current) * Math.pow(1 + r, months);
      const gap = totalCost - futureOfCurrent;
      const monthlyNeeded = gap > 0 ? gap * r / (Math.pow(1 + r, months) - 1) : 0;
      return [
        { label: "Projected College Cost", value: "$" + fmt(totalCost), highlight: true, color: "blue" },
        { label: "Current Savings Will Grow To", value: "$" + fmt(futureOfCurrent), color: "green" },
        { label: "Monthly Savings Needed", value: "$" + fmt(monthlyNeeded), color: "amber" },
        { label: "Years Until College", value: yearsToCollege + " years" },
        { label: "Total You'll Contribute", value: "$" + fmt(monthlyNeeded * months + n(v.current)) },
      ];
    },
  },
  "side-hustle": {
    fields: [
      { name: "goal", label: "Monthly Side Income Goal", type: "number", prefix: "$", defaultValue: 2000 },
      { name: "hours", label: "Hours Available Per Week", type: "number", defaultValue: 15 },
      { name: "rate", label: "Estimated Hourly Value", type: "number", prefix: "$", defaultValue: 40 },
    ],
    calculate: (v) => {
      const goal = n(v.goal), hours = n(v.hours), rate = n(v.rate);
      const monthlyEarning = hours * 4.33 * rate;
      const hoursNeeded = goal / rate / 4.33;
      return [
        { label: "Projected Monthly Income", value: "$" + fmt(monthlyEarning), highlight: true, color: monthlyEarning >= goal ? "green" : "amber" },
        { label: "Annual Side Income", value: "$" + fmt(monthlyEarning * 12), color: "green" },
        { label: "Hours Needed for Goal", value: fmt(hoursNeeded) + " hrs/week", color: hoursNeeded <= hours ? "green" : "red" },
        { label: "Effective Rate Needed", value: "$" + fmt(goal / (hours * 4.33)) + "/hr" },
        { label: "Set Aside for Taxes (30%)", value: "$" + fmt(monthlyEarning * 0.3), color: "red" },
      ];
    },
  },
  "financial-freedom": {
    fields: [
      { name: "expenses", label: "Monthly Expenses", type: "number", prefix: "$", defaultValue: 4000 },
      { name: "savings", label: "Current Invested Assets", type: "number", prefix: "$", defaultValue: 100000 },
      { name: "monthly", label: "Monthly Investment", type: "number", prefix: "$", defaultValue: 2000 },
      { name: "rate", label: "Expected Return", type: "number", suffix: "%", defaultValue: 7 },
    ],
    calculate: (v) => {
      const target = n(v.expenses) * 12 * 25, current = n(v.savings), monthly = n(v.monthly), r = n(v.rate) / 100 / 12;
      let balance = current, months = 0;
      while (balance < target && months < 600) { balance = balance * (1 + r) + monthly; months++; }
      return [
        { label: "Financial Freedom Number (25x)", value: "$" + fmt(target), highlight: true, color: "blue" },
        { label: "Current Progress", value: fmt((current / target) * 100) + "%", color: (current / target) >= 0.5 ? "green" : "amber" },
        { label: "Time to Financial Freedom", value: Math.floor(months / 12) + " years " + (months % 12) + " months", color: "green" },
        { label: "Safe Withdrawal (4% Rule)", value: "$" + fmt(target * 0.04 / 12) + "/month", color: "green" },
        { label: "Gap Remaining", value: "$" + fmt(Math.max(0, target - current)), color: "red" },
      ];
    },
  },
};

// ANALYZERS
const analyzers: Record<string, ToolConfig> = {
  "rent-vs-buy": {
    fields: [
      { name: "rent", label: "Monthly Rent", type: "number", prefix: "$", defaultValue: 2000 },
      { name: "price", label: "Home Purchase Price", type: "number", prefix: "$", defaultValue: 400000 },
      { name: "down", label: "Down Payment %", type: "number", suffix: "%", defaultValue: 20 },
      { name: "rate", label: "Mortgage Rate", type: "number", suffix: "%", defaultValue: 6.5 },
      { name: "years", label: "Years You'll Stay", type: "number", defaultValue: 7 },
      { name: "appreciation", label: "Home Appreciation %/yr", type: "number", suffix: "%", defaultValue: 3 },
    ],
    calculate: (v) => {
      const rent = n(v.rent), price = n(v.price), down = n(v.down) / 100, r = n(v.rate) / 100 / 12, y = n(v.years);
      const loan = price * (1 - down), payment = loan * (r * Math.pow(1 + r, 360)) / (Math.pow(1 + r, 360) - 1);
      const totalRent = rent * 12 * y * 1.03;
      const totalBuy = payment * 12 * y + price * down;
      const futureValue = price * Math.pow(1 + n(v.appreciation) / 100, y);
      const equity = futureValue - loan * 0.85;
      return [
        { label: "Recommendation", value: totalRent > totalBuy ? "Buying may be better" : "Renting may be better", highlight: true, color: totalRent > totalBuy ? "green" : "amber" },
        { label: "Total Rent Cost (" + y + " yrs)", value: "$" + fmt(totalRent), color: "red" },
        { label: "Monthly Mortgage Payment", value: "$" + fmt(payment), color: "blue" },
        { label: "Home Value in " + y + " Years", value: "$" + fmt(futureValue), color: "green" },
        { label: "Estimated Equity Built", value: "$" + fmt(equity), color: "green" },
      ];
    },
  },
  "subscription-audit": {
    fields: [
      { name: "s1", label: "Subscription 1 (Monthly)", type: "number", prefix: "$", defaultValue: 15 },
      { name: "s2", label: "Subscription 2 (Monthly)", type: "number", prefix: "$", defaultValue: 13 },
      { name: "s3", label: "Subscription 3 (Monthly)", type: "number", prefix: "$", defaultValue: 10 },
      { name: "s4", label: "Subscription 4 (Monthly)", type: "number", prefix: "$", defaultValue: 7 },
      { name: "s5", label: "Subscription 5 (Monthly)", type: "number", prefix: "$", defaultValue: 20 },
      { name: "s6", label: "Subscription 6 (Monthly)", type: "number", prefix: "$", defaultValue: 5 },
    ],
    calculate: (v) => {
      const total = n(v.s1) + n(v.s2) + n(v.s3) + n(v.s4) + n(v.s5) + n(v.s6);
      return [
        { label: "Monthly Subscription Cost", value: "$" + fmt(total), highlight: true, color: "red" },
        { label: "Annual Cost", value: "$" + fmt(total * 12), color: "red" },
        { label: "5-Year Cost", value: "$" + fmt(total * 60), color: "red" },
        { label: "If Invested at 7% (5 yrs)", value: "$" + fmt(total * ((Math.pow(1 + 0.07 / 12, 60) - 1) / (0.07 / 12))), color: "green" },
        { label: "Cut 50% = Annual Savings", value: "$" + fmt(total * 6), color: "green" },
      ];
    },
  },
  "spending-pattern": {
    fields: [
      { name: "housing", label: "Housing", type: "number", prefix: "$", defaultValue: 1800 },
      { name: "food", label: "Food & Dining", type: "number", prefix: "$", defaultValue: 700 },
      { name: "transport", label: "Transportation", type: "number", prefix: "$", defaultValue: 500 },
      { name: "entertainment", label: "Entertainment", type: "number", prefix: "$", defaultValue: 300 },
      { name: "shopping", label: "Shopping", type: "number", prefix: "$", defaultValue: 400 },
      { name: "income", label: "Monthly Income", type: "number", prefix: "$", defaultValue: 6000 },
    ],
    calculate: (v) => {
      const inc = n(v.income), total = n(v.housing) + n(v.food) + n(v.transport) + n(v.entertainment) + n(v.shopping);
      const items = [["Housing", n(v.housing)], ["Food", n(v.food)], ["Transport", n(v.transport)], ["Entertainment", n(v.entertainment)], ["Shopping", n(v.shopping)]] as [string, number][];
      const sorted = items.sort((a, b) => b[1] - a[1]);
      return [
        { label: "Total Tracked Spending", value: "$" + fmt(total), highlight: true, color: "amber" },
        { label: "#1 Expense: " + sorted[0][0], value: "$" + fmt(sorted[0][1]) + " (" + fmt((sorted[0][1] / inc) * 100) + "% of income)", color: "red" },
        { label: "#2 Expense: " + sorted[1][0], value: "$" + fmt(sorted[1][1]) + " (" + fmt((sorted[1][1] / inc) * 100) + "%)", color: "amber" },
        { label: "Spending Rate", value: fmt((total / inc) * 100) + "% of income", color: (total / inc) < 0.7 ? "green" : "red" },
        { label: "Untracked/Savings", value: "$" + fmt(inc - total), color: "green" },
      ];
    },
  },
  "investment-risk": {
    fields: [
      { name: "age", label: "Your Age", type: "number", defaultValue: 35 },
      { name: "horizon", label: "Investment Horizon (Years)", type: "number", defaultValue: 25 },
      { name: "tolerance", label: "Risk Tolerance", type: "select", defaultValue: "moderate", options: [
        { label: "Conservative", value: "conservative" }, { label: "Moderate", value: "moderate" }, { label: "Aggressive", value: "aggressive" },
      ]},
    ],
    calculate: (v) => {
      const age = n(v.age), horizon = n(v.horizon);
      const stockPct = v.tolerance === "aggressive" ? Math.min(90, 110 - age) : v.tolerance === "moderate" ? Math.min(80, 100 - age) : Math.min(60, 80 - age);
      const bondPct = 100 - stockPct;
      return [
        { label: "Recommended Stock Allocation", value: stockPct + "%", highlight: true, color: "green" },
        { label: "Recommended Bond Allocation", value: bondPct + "%", color: "blue" },
        { label: "Risk Profile", value: (v.tolerance as string).charAt(0).toUpperCase() + (v.tolerance as string).slice(1), color: "amber" },
        { label: "Expected Annual Return", value: fmt(stockPct * 0.10 + bondPct * 0.04) + "%" },
        { label: "Time Horizon", value: horizon + " years — " + (horizon >= 15 ? "Long-term: can take more risk" : "Medium-term: balance growth and safety"), color: horizon >= 15 ? "green" : "amber" },
      ];
    },
  },
  "debt-to-income": {
    fields: [
      { name: "income", label: "Gross Monthly Income", type: "number", prefix: "$", defaultValue: 7000 },
      { name: "mortgage", label: "Monthly Mortgage/Rent", type: "number", prefix: "$", defaultValue: 1500 },
      { name: "car", label: "Car Payment", type: "number", prefix: "$", defaultValue: 400 },
      { name: "student", label: "Student Loan Payment", type: "number", prefix: "$", defaultValue: 300 },
      { name: "credit", label: "Credit Card Min Payments", type: "number", prefix: "$", defaultValue: 150 },
      { name: "other", label: "Other Debt Payments", type: "number", prefix: "$", defaultValue: 0 },
    ],
    calculate: (v) => {
      const income = n(v.income);
      const totalDebt = n(v.mortgage) + n(v.car) + n(v.student) + n(v.credit) + n(v.other);
      const dti = (totalDebt / income) * 100;
      const frontEnd = (n(v.mortgage) / income) * 100;
      return [
        { label: "Debt-to-Income Ratio", value: fmt(dti) + "%", highlight: true, color: dti <= 36 ? "green" : dti <= 43 ? "amber" : "red" },
        { label: "Rating", value: dti <= 36 ? "Good — Lenders love this" : dti <= 43 ? "Fair — May qualify for loans" : "High — Work on reducing debt", color: dti <= 36 ? "green" : dti <= 43 ? "amber" : "red" },
        { label: "Front-End Ratio (Housing)", value: fmt(frontEnd) + "% (target: <28%)", color: frontEnd <= 28 ? "green" : "red" },
        { label: "Total Monthly Debt Payments", value: "$" + fmt(totalDebt), color: "red" },
        { label: "Income Available After Debt", value: "$" + fmt(income - totalDebt), color: "green" },
      ];
    },
  },
  "insurance-needs": {
    fields: [
      { name: "income", label: "Annual Income", type: "number", prefix: "$", defaultValue: 80000 },
      { name: "dependents", label: "Number of Dependents", type: "number", defaultValue: 2 },
      { name: "mortgage", label: "Mortgage Balance", type: "number", prefix: "$", defaultValue: 250000 },
      { name: "debt", label: "Other Debts", type: "number", prefix: "$", defaultValue: 15000 },
    ],
    calculate: (v) => {
      const income = n(v.income), deps = n(v.dependents);
      const lifeInsurance = income * (10 + deps * 2) + n(v.mortgage) + n(v.debt);
      return [
        { label: "Recommended Life Insurance", value: "$" + fmtI(lifeInsurance), highlight: true, color: "blue" },
        { label: "Income Replacement (10x)", value: "$" + fmtI(income * 10) },
        { label: "Dependent Coverage", value: "$" + fmtI(income * deps * 2) },
        { label: "Debt Coverage", value: "$" + fmtI(n(v.mortgage) + n(v.debt)) },
        { label: "Estimated Monthly Premium (Term)", value: "$" + fmt(lifeInsurance / 1000 * 0.5), color: "green" },
      ];
    },
  },
  "tax-deduction": {
    fields: [
      { name: "income", label: "Gross Income", type: "number", prefix: "$", defaultValue: 90000 },
      { name: "mortgage", label: "Mortgage Interest Paid", type: "number", prefix: "$", defaultValue: 12000 },
      { name: "state", label: "State/Local Taxes Paid", type: "number", prefix: "$", defaultValue: 8000 },
      { name: "charity", label: "Charitable Donations", type: "number", prefix: "$", defaultValue: 3000 },
      { name: "medical", label: "Medical Expenses", type: "number", prefix: "$", defaultValue: 2000 },
    ],
    calculate: (v) => {
      const standard = 14600;
      const itemized = n(v.mortgage) + Math.min(n(v.state), 10000) + n(v.charity) + Math.max(0, n(v.medical) - n(v.income) * 0.075);
      const better = itemized > standard ? "Itemize" : "Standard Deduction";
      const savings = Math.max(standard, itemized) * 0.22;
      return [
        { label: "Recommendation", value: better, highlight: true, color: "green" },
        { label: "Standard Deduction", value: "$" + fmtI(standard), color: better === "Standard Deduction" ? "green" : "amber" },
        { label: "Itemized Deductions", value: "$" + fmt(itemized), color: better === "Itemize" ? "green" : "amber" },
        { label: "SALT Cap Applied", value: n(v.state) > 10000 ? "Yes — capped at $10,000" : "No", color: n(v.state) > 10000 ? "red" : "green" },
        { label: "Estimated Tax Savings (22%)", value: "$" + fmt(savings), color: "green" },
      ];
    },
  },
  "expense-category": {
    fields: [
      { name: "income", label: "Monthly Income", type: "number", prefix: "$", defaultValue: 6000 },
      { name: "needs", label: "Total Needs Spending", type: "number", prefix: "$", defaultValue: 3000 },
      { name: "wants", label: "Total Wants Spending", type: "number", prefix: "$", defaultValue: 1500 },
      { name: "savings", label: "Total Savings/Debt Payments", type: "number", prefix: "$", defaultValue: 1000 },
    ],
    calculate: (v) => {
      const inc = n(v.income), needs = n(v.needs), wants = n(v.wants), savings = n(v.savings);
      const total = needs + wants + savings;
      return [
        { label: "Needs", value: fmt((needs / inc) * 100) + "% (target: 50%)", highlight: true, color: (needs / inc) <= 0.5 ? "green" : "red" },
        { label: "Wants", value: fmt((wants / inc) * 100) + "% (target: 30%)", color: (wants / inc) <= 0.3 ? "green" : "amber" },
        { label: "Savings", value: fmt((savings / inc) * 100) + "% (target: 20%)", color: (savings / inc) >= 0.2 ? "green" : "red" },
        { label: "Unallocated", value: "$" + fmt(inc - total), color: "blue" },
      ];
    },
  },
  "cash-flow": {
    fields: [
      { name: "salary", label: "Monthly Salary", type: "number", prefix: "$", defaultValue: 5500 },
      { name: "side", label: "Side Income", type: "number", prefix: "$", defaultValue: 500 },
      { name: "fixed", label: "Fixed Expenses", type: "number", prefix: "$", defaultValue: 3000 },
      { name: "variable", label: "Variable Expenses", type: "number", prefix: "$", defaultValue: 1500 },
    ],
    calculate: (v) => {
      const inflow = n(v.salary) + n(v.side), outflow = n(v.fixed) + n(v.variable), net = inflow - outflow;
      return [
        { label: "Net Cash Flow", value: "$" + fmt(net), highlight: true, color: net > 0 ? "green" : "red" },
        { label: "Total Inflow", value: "$" + fmt(inflow), color: "green" },
        { label: "Total Outflow", value: "$" + fmt(outflow), color: "red" },
        { label: "Cash Flow Ratio", value: fmt((inflow / outflow) * 100) + "%", color: inflow > outflow ? "green" : "red" },
        { label: "Annual Net", value: "$" + fmt(net * 12) },
      ];
    },
  },
  "financial-health": {
    fields: [
      { name: "emergency", label: "Emergency Fund (Months Covered)", type: "number", defaultValue: 3 },
      { name: "savingsRate", label: "Savings Rate %", type: "number", suffix: "%", defaultValue: 15 },
      { name: "dti", label: "Debt-to-Income Ratio %", type: "number", suffix: "%", defaultValue: 25 },
      { name: "netWorth", label: "Net Worth Positive?", type: "select", defaultValue: "yes", options: [{ label: "Yes", value: "yes" }, { label: "No", value: "no" }] },
      { name: "insurance", label: "Have Insurance?", type: "select", defaultValue: "yes", options: [{ label: "Yes", value: "yes" }, { label: "No", value: "no" }] },
    ],
    calculate: (v) => {
      let score = 0;
      if (n(v.emergency) >= 6) score += 25; else if (n(v.emergency) >= 3) score += 15; else score += 5;
      if (n(v.savingsRate) >= 20) score += 25; else if (n(v.savingsRate) >= 10) score += 15; else score += 5;
      if (n(v.dti) <= 20) score += 25; else if (n(v.dti) <= 36) score += 15; else score += 5;
      if (v.netWorth === "yes") score += 15; else score += 0;
      if (v.insurance === "yes") score += 10; else score += 0;
      const grade = score >= 85 ? "A" : score >= 70 ? "B" : score >= 55 ? "C" : score >= 40 ? "D" : "F";
      return [
        { label: "Financial Health Score", value: score + "/100 (" + grade + ")", highlight: true, color: score >= 70 ? "green" : score >= 50 ? "amber" : "red" },
        { label: "Emergency Fund", value: n(v.emergency) >= 6 ? "Excellent" : n(v.emergency) >= 3 ? "Good" : "Needs Work", color: n(v.emergency) >= 3 ? "green" : "red" },
        { label: "Savings Rate", value: n(v.savingsRate) >= 20 ? "Excellent" : n(v.savingsRate) >= 10 ? "Good" : "Needs Work", color: n(v.savingsRate) >= 10 ? "green" : "red" },
        { label: "Debt Level", value: n(v.dti) <= 20 ? "Low" : n(v.dti) <= 36 ? "Moderate" : "High", color: n(v.dti) <= 36 ? "green" : "red" },
      ];
    },
  },
};

// TRACKERS - same simple pattern, people enter data and see results
const trackers: Record<string, ToolConfig> = {
  "net-worth-tracker": { fields: configs["net-worth"].fields, calculate: configs["net-worth"].calculate },
  "bill-payment": {
    fields: [
      { name: "b1", label: "Bill 1 Amount", type: "number", prefix: "$", defaultValue: 150 },
      { name: "b2", label: "Bill 2 Amount", type: "number", prefix: "$", defaultValue: 200 },
      { name: "b3", label: "Bill 3 Amount", type: "number", prefix: "$", defaultValue: 100 },
      { name: "b4", label: "Bill 4 Amount", type: "number", prefix: "$", defaultValue: 75 },
      { name: "b5", label: "Bill 5 Amount", type: "number", prefix: "$", defaultValue: 250 },
      { name: "income", label: "Monthly Income", type: "number", prefix: "$", defaultValue: 5000 },
    ],
    calculate: (v) => {
      const total = n(v.b1) + n(v.b2) + n(v.b3) + n(v.b4) + n(v.b5), inc = n(v.income);
      return [
        { label: "Total Monthly Bills", value: "$" + fmt(total), highlight: true, color: "amber" },
        { label: "% of Income", value: fmt((total / inc) * 100) + "%", color: (total / inc) < 0.5 ? "green" : "red" },
        { label: "Remaining After Bills", value: "$" + fmt(inc - total), color: "green" },
        { label: "Annual Bill Total", value: "$" + fmt(total * 12), color: "red" },
      ];
    },
  },
  "savings-progress": { fields: configs["savings-goal"].fields, calculate: configs["savings-goal"].calculate },
  "portfolio-tracker": {
    fields: [
      { name: "stocks", label: "US Stocks Value", type: "number", prefix: "$", defaultValue: 30000 },
      { name: "intl", label: "International Stocks", type: "number", prefix: "$", defaultValue: 10000 },
      { name: "bonds", label: "Bonds", type: "number", prefix: "$", defaultValue: 15000 },
      { name: "reit", label: "Real Estate/REITs", type: "number", prefix: "$", defaultValue: 5000 },
      { name: "cash", label: "Cash/Money Market", type: "number", prefix: "$", defaultValue: 5000 },
    ],
    calculate: (v) => {
      const total = n(v.stocks) + n(v.intl) + n(v.bonds) + n(v.reit) + n(v.cash);
      return [
        { label: "Total Portfolio Value", value: "$" + fmt(total), highlight: true, color: "green" },
        { label: "US Stocks", value: fmt((n(v.stocks) / total) * 100) + "%" },
        { label: "International", value: fmt((n(v.intl) / total) * 100) + "%" },
        { label: "Bonds", value: fmt((n(v.bonds) / total) * 100) + "%" },
        { label: "Real Estate", value: fmt((n(v.reit) / total) * 100) + "%" },
        { label: "Cash", value: fmt((n(v.cash) / total) * 100) + "%" },
      ];
    },
  },
  "debt-payoff-tracker": { fields: configs["loan-payoff"].fields, calculate: configs["loan-payoff"].calculate },
  "income-expenses": { fields: configs["monthly-budget"].fields, calculate: configs["monthly-budget"].calculate },
  "goals-tracker": { fields: configs["savings-goal"].fields, calculate: configs["savings-goal"].calculate },
  "emergency-tracker": { fields: configs["emergency-fund"].fields, calculate: configs["emergency-fund"].calculate },
};

// OPTIMIZERS
const optimizers: Record<string, ToolConfig> = {
  "credit-rewards": {
    fields: [
      { name: "dining", label: "Monthly Dining Spend", type: "number", prefix: "$", defaultValue: 400 },
      { name: "groceries", label: "Monthly Grocery Spend", type: "number", prefix: "$", defaultValue: 600 },
      { name: "travel", label: "Monthly Travel Spend", type: "number", prefix: "$", defaultValue: 200 },
      { name: "gas", label: "Monthly Gas Spend", type: "number", prefix: "$", defaultValue: 150 },
      { name: "other", label: "Monthly Other Spend", type: "number", prefix: "$", defaultValue: 1000 },
    ],
    calculate: (v) => {
      const dining = n(v.dining) * 0.04, groceries = n(v.groceries) * 0.03, travel = n(v.travel) * 0.05;
      const gas = n(v.gas) * 0.03, other = n(v.other) * 0.015;
      const total = (dining + groceries + travel + gas + other) * 12;
      return [
        { label: "Estimated Annual Rewards", value: "$" + fmt(total), highlight: true, color: "green" },
        { label: "Best Category: Travel (5%)", value: "$" + fmt(travel * 12) + "/yr" },
        { label: "Dining Rewards (4%)", value: "$" + fmt(dining * 12) + "/yr" },
        { label: "Groceries (3%)", value: "$" + fmt(groceries * 12) + "/yr" },
        { label: "Tip: Use category-specific cards", value: "Match card to spend category", color: "blue" },
      ];
    },
  },
  "bank-optimizer": {
    fields: [
      { name: "checking", label: "Checking Account Balance", type: "number", prefix: "$", defaultValue: 5000 },
      { name: "savings", label: "Savings Account Balance", type: "number", prefix: "$", defaultValue: 20000 },
      { name: "currentRate", label: "Current Savings APY", type: "number", suffix: "%", defaultValue: 0.5, step: 0.01 },
      { name: "hysa", label: "Best HYSA Rate Available", type: "number", suffix: "%", defaultValue: 4.5, step: 0.01 },
    ],
    calculate: (v) => {
      const sav = n(v.savings), curr = n(v.currentRate) / 100, best = n(v.hysa) / 100;
      const currentEarn = sav * curr, bestEarn = sav * best;
      return [
        { label: "You're Leaving on the Table", value: "$" + fmt(bestEarn - currentEarn) + "/year", highlight: true, color: "red" },
        { label: "Current Annual Interest", value: "$" + fmt(currentEarn), color: "amber" },
        { label: "With HYSA", value: "$" + fmt(bestEarn), color: "green" },
        { label: "5-Year Difference", value: "$" + fmt((bestEarn - currentEarn) * 5), color: "green" },
        { label: "Action", value: "Switch to a high-yield savings account", color: "blue" },
      ];
    },
  },
  "bill-negotiation": {
    fields: [
      { name: "bill", label: "Current Monthly Bill", type: "number", prefix: "$", defaultValue: 120 },
      { name: "type", label: "Bill Type", type: "select", defaultValue: "internet", options: [
        { label: "Internet", value: "internet" }, { label: "Phone", value: "phone" }, { label: "Insurance", value: "insurance" }, { label: "Cable/Streaming", value: "cable" },
      ]},
      { name: "years", label: "Years as Customer", type: "number", defaultValue: 3 },
    ],
    calculate: (v) => {
      const bill = n(v.bill), target = bill * 0.75;
      return [
        { label: "Target Price (25% reduction)", value: "$" + fmt(target) + "/mo", highlight: true, color: "green" },
        { label: "Annual Savings If Successful", value: "$" + fmt((bill - target) * 12), color: "green" },
        { label: "Script Opening", value: "\"I've been a loyal customer for " + n(v.years) + " years and I'd like to discuss my rate.\"", color: "blue" },
        { label: "Key Phrase", value: "\"I've found a competitor offering $" + fmt(target) + "/mo. Can you match that?\"", color: "blue" },
        { label: "If They Say No", value: "\"Can I speak with the retention department?\"", color: "amber" },
      ];
    },
  },
  "salary-negotiation": {
    fields: [
      { name: "current", label: "Current Salary", type: "number", prefix: "$", defaultValue: 75000 },
      { name: "market", label: "Market Rate for Your Role", type: "number", prefix: "$", defaultValue: 90000 },
      { name: "experience", label: "Years of Experience", type: "number", defaultValue: 5 },
    ],
    calculate: (v) => {
      const current = n(v.current), market = n(v.market), gap = market - current;
      const ask = current * 1.15;
      return [
        { label: "You Should Ask For", value: "$" + fmtI(ask), highlight: true, color: "green" },
        { label: "Market Gap", value: "$" + fmtI(gap) + (gap > 0 ? " below market" : " above market"), color: gap > 0 ? "red" : "green" },
        { label: "10-Year Impact of 15% Raise", value: "$" + fmtI((ask - current) * 10), color: "green" },
        { label: "Strategy", value: "Anchor high at $" + fmtI(market * 1.1) + ", settle at $" + fmtI(ask), color: "blue" },
        { label: "Best Time to Negotiate", value: "After a big win, during review, or with a competing offer", color: "amber" },
      ];
    },
  },
  "auto-savings": {
    fields: [
      { name: "income", label: "Monthly Income", type: "number", prefix: "$", defaultValue: 6000 },
      { name: "target", label: "Target Savings Rate", type: "number", suffix: "%", defaultValue: 20 },
    ],
    calculate: (v) => {
      const inc = n(v.income), rate = n(v.target) / 100;
      const save = inc * rate;
      return [
        { label: "Auto-Transfer Amount", value: "$" + fmt(save) + "/month", highlight: true, color: "green" },
        { label: "Rule: Pay Yourself First", value: "Set up auto-transfer on payday", color: "blue" },
        { label: "Emergency Fund (60%)", value: "$" + fmt(save * 0.6) + " → HYSA" },
        { label: "Investments (30%)", value: "$" + fmt(save * 0.3) + " → Brokerage/IRA" },
        { label: "Fun/Goals (10%)", value: "$" + fmt(save * 0.1) + " → Separate savings" },
        { label: "Annual Total Saved", value: "$" + fmt(save * 12), color: "green" },
      ];
    },
  },
  "investment-allocation": {
    fields: [
      { name: "age", label: "Your Age", type: "number", defaultValue: 30 },
      { name: "amount", label: "Total to Invest", type: "number", prefix: "$", defaultValue: 50000 },
      { name: "risk", label: "Risk Tolerance", type: "select", defaultValue: "moderate", options: [
        { label: "Conservative", value: "conservative" }, { label: "Moderate", value: "moderate" }, { label: "Aggressive", value: "aggressive" },
      ]},
    ],
    calculate: (v) => {
      const age = n(v.age), amt = n(v.amount);
      const stock = v.risk === "aggressive" ? 90 : v.risk === "moderate" ? Math.max(40, 100 - age) : Math.max(20, 70 - age);
      const bond = 100 - stock;
      return [
        { label: "US Total Market Index", value: fmt(stock * 0.6) + "% — $" + fmt(amt * stock * 0.006), highlight: true, color: "green" },
        { label: "International Index", value: fmt(stock * 0.4) + "% — $" + fmt(amt * stock * 0.004) },
        { label: "US Bond Index", value: fmt(bond * 0.7) + "% — $" + fmt(amt * bond * 0.007) },
        { label: "TIPS/I-Bonds", value: fmt(bond * 0.3) + "% — $" + fmt(amt * bond * 0.003) },
        { label: "Expected Return", value: fmt(stock * 0.10 + bond * 0.04) + "% annually", color: "amber" },
      ];
    },
  },
  "conscious-spending": {
    fields: [
      { name: "income", label: "Monthly Take-Home Pay", type: "number", prefix: "$", defaultValue: 5000 },
      { name: "fixed", label: "Fixed Costs (Rent, Bills, etc.)", type: "number", prefix: "$", defaultValue: 2500 },
      { name: "savings", label: "Savings & Investments", type: "number", prefix: "$", defaultValue: 1000 },
      { name: "guilt1", label: "Guilt-Free Spending Category 1", type: "text", defaultValue: "Dining Out" },
      { name: "guilt1amt", label: "Budget for Category 1", type: "number", prefix: "$", defaultValue: 400 },
      { name: "guilt2", label: "Guilt-Free Spending Category 2", type: "text", defaultValue: "Hobbies" },
      { name: "guilt2amt", label: "Budget for Category 2", type: "number", prefix: "$", defaultValue: 300 },
    ],
    calculate: (v) => {
      const inc = n(v.income), fixed = n(v.fixed), savings = n(v.savings), g1 = n(v.guilt1amt), g2 = n(v.guilt2amt);
      const guiltFree = inc - fixed - savings;
      const allocated = g1 + g2;
      const remaining = guiltFree - allocated;
      return [
        { label: "Guilt-Free Spending Budget", value: "$" + fmt(guiltFree), highlight: true, color: "green" },
        { label: "Fixed Costs", value: "$" + fmt(fixed) + " (" + fmt((fixed / inc) * 100) + "%)", color: "blue" },
        { label: "Savings & Investments", value: "$" + fmt(savings) + " (" + fmt((savings / inc) * 100) + "%)", color: "green" },
        { label: v.guilt1 as string, value: "$" + fmt(g1) + " — Spend freely!", color: "amber" },
        { label: v.guilt2 as string, value: "$" + fmt(g2) + " — Spend freely!", color: "amber" },
        { label: "Remaining Guilt-Free", value: "$" + fmt(remaining), color: remaining >= 0 ? "green" : "red" },
      ];
    },
  },
};

// Merge all configs
Object.assign(configs, simplePlanners, analyzers, trackers, optimizers);

export function getToolConfig(id: string): ToolConfig | null {
  return configs[id] || null;
}
