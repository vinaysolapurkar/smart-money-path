export interface Lesson {
  id: string;
  number: number;
  title: string;
  description: string;
  duration: string;
  content: string;
  exercises: string[];
  keyTakeaways: string[];
  free: boolean;
}

export interface Course {
  title: string;
  subtitle: string;
  description: string;
  lessons: Lesson[];
  price: number;
  currency: string;
}

export const course: Course = {
  title: "The Personal Finance Mastery Program",
  subtitle: "12-Lesson Course to Design Your Rich Life",
  description: "A practical, no-nonsense course on mastering your money — from automating your finances to investing confidently and building a life you love. Inspired by Ramit Sethi's I Will Teach You to Be Rich.",
  price: 0,
  currency: "USD",
  lessons: [
    {
      id: "automate-finances",
      number: 1,
      title: "Automate Your Finances: The System That Makes Wealth Automatic",
      description: "Set up a financial automation system that saves, invests, and pays bills without you thinking about it. The ultimate set-it-and-forget-it money framework.",
      duration: "42 min",
      content: `<h2>Why Automation Is the #1 Money Skill</h2>
<p>Most people fail at personal finance not because they lack knowledge, but because they rely on willpower to make good financial decisions every day. Automation removes willpower from the equation entirely. When your savings, investments, and bill payments happen automatically, you always do the right thing — even on your worst days.</p>

<h2>The Conscious Spending Plan Foundation</h2>
<p>Before automating, you need to know where your money should go. The basic allocation that works for most people:</p>
<ul>
<li><strong>Fixed costs (50-60%):</strong> Rent, utilities, car payment, minimum debt payments</li>
<li><strong>Investments (10%):</strong> 401k, Roth IRA, taxable investments</li>
<li><strong>Savings (5-10%):</strong> Emergency fund, vacation fund, big purchases</li>
<li><strong>Guilt-free spending (20-35%):</strong> Everything else you enjoy</li>
</ul>

<h2>The Four-Account System</h2>
<p>You need four accounts to make this work: a checking account (your hub), a high-yield savings account, your employer's 401(k), and a Roth IRA. Every paycheck flows through your checking account and automatically distributes to the right places.</p>

<h2>Setting Up Your Automation Flows</h2>
<p>On payday: Your employer deposits your paycheck. Your 401(k) is deducted automatically. Within 48 hours, automatic transfers move money to your Roth IRA and savings. Automatic bill payments handle fixed costs. What remains is your guilt-free spending money.</p>

<h2>The Power of This System</h2>
<p>Once set up, you never have to decide whether to save or invest — it happens automatically. You never miss a bill payment. You never accidentally spend money earmarked for savings. And you can spend every dollar in your checking account guilt-free, because the important things are already handled.</p>`,
      exercises: [
        "Open a high-yield savings account this week (Ally, Marcus, or SoFi are good options)",
        "Log into your 401(k) and increase contributions by at least 1% if not maxing out",
        "Set up automatic transfers from checking to savings for the day after each paycheck",
        "List all your recurring bills and set each one to autopay"
      ],
      keyTakeaways: [
        "Automation removes willpower from financial decisions",
        "Use the conscious spending plan to allocate percentages, not dollar amounts",
        "The four-account system (checking, HYSA, 401k, Roth IRA) handles most of your financial life",
        "Set up all automations in one weekend — then barely look at your accounts"
      ],
      free: true
    },
    {
      id: "conscious-spending-plan",
      number: 2,
      title: "The Conscious Spending Plan: Spend Richly on What You Love",
      description: "Stop budgeting. Start consciously spending. Learn to build a spending plan that lets you splurge on what matters while cutting mercilessly on what doesn't.",
      duration: "38 min",
      content: `<h2>Why Traditional Budgets Fail</h2>
<p>Traditional budgets are designed around restriction. Every dollar has a tiny box. You feel guilty every time you overspend. You obsess over $4 lattes while ignoring the $400 car insurance you could negotiate down. This approach makes people miserable without making them rich.</p>

<h2>The Conscious Spending Philosophy</h2>
<p>Ramit Sethi's core insight: it's okay to spend extravagantly on things you love — as long as you cut mercilessly on things you don't care about. There is no morality in frugality. The goal is to align spending with your actual values, not some idealized version of who you think you should be.</p>

<h2>Identifying Your Rich Life</h2>
<p>Ask yourself: What would I spend money on if I had unlimited funds? What do I currently spend money on that brings me zero joy? Your rich life is defined by your honest answers, not magazine covers or social media feeds.</p>

<h2>Building Your Conscious Spending Plan</h2>
<p>Step 1: Calculate your take-home pay. Step 2: Set aside your fixed costs automatically. Step 3: Automate investments (at least 10%). Step 4: Automate savings for goals. Step 5: Everything left is yours to spend — completely guilt-free.</p>

<h2>The Big Wins Strategy</h2>
<p>Don't obsess over small expenses. Focus on the three biggest spending categories: housing, transportation, and food. Optimize these, and you free up thousands per year without sacrificing daily pleasures. A $200/month reduction in car insurance beats any number of skipped lattes.</p>`,
      exercises: [
        "Write down your top 3 things you love spending money on — and commit to never cutting these",
        "Identify 3 things you currently spend money on that bring you no joy",
        "Calculate what percentage of your income goes to fixed costs, investing, saving, and spending",
        "Cancel or renegotiate one subscription or service you don't fully value this week"
      ],
      keyTakeaways: [
        "Conscious spending beats traditional budgeting because it's based on values, not restriction",
        "Spend lavishly on what you love; cut mercilessly on what you don't",
        "Focus on big wins (housing, transport, food) not small expenses",
        "Guilt-free spending requires automating savings and investments first"
      ],
      free: true
    },
    {
      id: "credit-optimization",
      number: 3,
      title: "Credit Optimization: Build an 800+ Score and Leverage It",
      description: "Understand exactly how credit scores work, what moves the needle most, and how to leverage excellent credit for cash back, travel, and lower borrowing costs.",
      duration: "35 min",
      content: `<h2>How Your Credit Score Actually Works</h2>
<p>Your FICO score is calculated from five factors: payment history (35%), amounts owed/utilization (30%), length of credit history (15%), new credit inquiries (10%), and credit mix (10%). Understanding this breakdown reveals exactly where to focus your energy.</p>

<h2>The Two Highest-Impact Moves</h2>
<p>Payment history and utilization together account for 65% of your score. This means: never miss a payment (ever), and keep your credit card balances below 10% of your limits at all times. Everything else matters much less.</p>

<h2>The Utilization Secret</h2>
<p>Most people think the rule is under 30%. The real optimization is under 10%. If you have $10,000 in total credit limits, keep reported balances under $1,000. You can pay off balances in full every month — just time your payments so the balance reported to credit bureaus is low.</p>

<h2>Building Credit From Scratch</h2>
<p>Start with a secured credit card or become an authorized user on someone else's account. Use the card for small purchases. Pay the full balance monthly. After 6-12 months, you'll have enough history to qualify for better cards.</p>

<h2>Leveraging Great Credit</h2>
<p>An 800+ score unlocks the best credit card sign-up bonuses (worth $500-$1,500 per year when optimized), the lowest mortgage and auto loan rates (can save tens of thousands), and negotiating power. Your credit score is an asset — treat it like one.</p>`,
      exercises: [
        "Pull your free credit reports from AnnualCreditReport.com and check for errors",
        "Calculate your current credit utilization and identify any cards over 30%",
        "Set up autopay for the minimum payment on all credit cards as a safety net",
        "If you have cards with high utilization, make a mid-cycle payment to lower the reported balance"
      ],
      keyTakeaways: [
        "Payment history (35%) and utilization (30%) dominate your score",
        "Target utilization below 10%, not just below 30%",
        "Never miss a payment — set up autopay for at minimum the minimum payment",
        "Great credit is worth thousands per year in rewards and lower interest rates"
      ],
      free: false
    },
    {
      id: "negotiation-mastery",
      number: 4,
      title: "Negotiation: The Skill That Can Add $20,000+ to Your Income",
      description: "Most people never negotiate. The ones who do earn dramatically more over their lifetimes. Learn the proven scripts and frameworks for negotiating salary, bills, and everything in between.",
      duration: "45 min",
      content: `<h2>The Shocking Truth About Negotiation</h2>
<p>Research from Carnegie Mellon University found that people who negotiate their starting salary earn an average of $5,000 more than those who accept the first offer. Compounded over a career with promotions and future negotiations based on that higher baseline, the difference can be $500,000 or more. Not negotiating is one of the most expensive decisions you can make.</p>

<h2>The Negotiation Mindset Shift</h2>
<p>Most people don't negotiate because they fear conflict or rejection. But here's the truth: companies expect negotiation. Hiring managers are not offended — they respect it. The entire system is designed assuming you'll counter-offer. Not doing so is leaving money on the table that was explicitly allocated for you.</p>

<h2>The Salary Negotiation Script</h2>
<p>When asked about salary expectations: "I'm excited about this opportunity. Based on my research and experience, I'm targeting a range of $X to $Y. Is that in line with what you have budgeted for this role?" When given an offer: "Thank you — I'm genuinely excited about this offer. Based on my research into market rates and the value I bring, I was expecting closer to $X. Is there flexibility there?"</p>

<h2>Negotiating Bills and Services</h2>
<p>Call your cable, internet, insurance, and credit card companies annually. Say: "I've been a customer for X years and I'm considering switching to [competitor] who offered me $Y less per month. Is there anything you can do to match that?" This single call takes 15 minutes and commonly saves $20-100 per month per service.</p>

<h2>The One-Time Investment</h2>
<p>Learning to negotiate is a skill that pays dividends forever. Each successful negotiation makes the next one easier. Start with low-stakes situations (cable bills, gym memberships) to build confidence before tackling high-stakes ones (salary, car purchases).</p>`,
      exercises: [
        "Research salary ranges for your position on Glassdoor, Levels.fyi, or LinkedIn Salary",
        "Call your cable or internet provider and ask for a loyalty discount",
        "Identify your next negotiation opportunity and write out your talking points in advance",
        "Practice your negotiation script with a friend or in front of a mirror"
      ],
      keyTakeaways: [
        "Not negotiating your salary can cost $500,000+ over a career",
        "Companies expect and respect negotiation — it signals confidence and competence",
        "Use specific competing offers or market data as leverage",
        "Annual bill negotiation calls can save $500-2,000 per year in 1-2 hours"
      ],
      free: false
    },
    {
      id: "investing-basics",
      number: 5,
      title: "Investing Basics: Index Funds, ETFs, and the Power of Simplicity",
      description: "You don't need to pick stocks or time the market. Learn the simple, evidence-based approach to investing that outperforms 90% of professional fund managers.",
      duration: "50 min",
      content: `<h2>The Uncomfortable Truth About Stock Picking</h2>
<p>Research consistently shows that over 90% of actively managed mutual funds underperform simple index funds over 15+ year periods. Most professional fund managers — with teams of analysts and PhDs — cannot beat the market consistently. If they can't, you probably can't either. And that's okay, because you don't need to.</p>

<h2>What Index Funds Are</h2>
<p>An index fund is a fund that holds every stock in an index (like the S&P 500) in proportion to its market size. When you buy a total market index fund, you own tiny pieces of every public company in America. When the economy grows, your investment grows with it. Simple, diversified, and almost free.</p>

<h2>The Three-Fund Portfolio</h2>
<p>Warren Buffett has recommended a simple two-fund portfolio for most investors. A slight expansion — the three-fund portfolio — is ideal for most people: (1) US Total Stock Market index fund, (2) International Stock Market index fund, (3) US Bond Market index fund. Allocate based on your risk tolerance and time horizon.</p>

<h2>The Expense Ratio Obsession</h2>
<p>The single most powerful factor in long-term investment returns after market performance is expense ratios. Vanguard, Fidelity, and Schwab offer index funds with expense ratios under 0.05% per year. A 1% expense ratio vs. a 0.04% expense ratio means paying 25 times more in fees — which compounds against you devastatingly over decades.</p>

<h2>Asset Allocation by Age</h2>
<p>A common rule of thumb: your bond allocation equals your age. At 30, hold 30% bonds and 70% stocks. At 50, hold 50% bonds and 50% stocks. More aggressive investors use "age minus 20" for bond allocation. The key principle: as you approach the time you need the money, shift toward stability.</p>`,
      exercises: [
        "Open a Roth IRA if you haven't already (Vanguard, Fidelity, or Schwab are all excellent)",
        "Look up the expense ratios on any mutual funds you currently hold — compare to Vanguard equivalents",
        "Calculate your target asset allocation based on your age and risk tolerance",
        "Set up automatic monthly contributions to your Roth IRA"
      ],
      keyTakeaways: [
        "90% of active fund managers underperform index funds over 15+ years",
        "The three-fund portfolio is all most people ever need",
        "Low expense ratios matter enormously over long time periods",
        "Time in the market beats timing the market — start now"
      ],
      free: false
    },
    {
      id: "401k-roth-ira-strategy",
      number: 6,
      title: "401(k) and Roth IRA: Maximize Tax-Advantaged Accounts First",
      description: "Your 401(k) and Roth IRA are the most powerful wealth-building tools available. Learn exactly how to use them to minimize taxes and maximize long-term growth.",
      duration: "40 min",
      content: `<h2>Why Tax-Advantaged Accounts Are So Powerful</h2>
<p>Tax-advantaged accounts let your investments grow without being reduced by taxes each year. In a taxable account, you might pay 15-20% capital gains tax on profits. In a Roth IRA, qualified withdrawals are completely tax-free. On a $1 million portfolio, this difference can be worth $150,000-$200,000.</p>

<h2>The Order of Operations</h2>
<p>The optimal order for investing: (1) Contribute enough to your 401(k) to get the full employer match — this is a 50-100% instant return. (2) Max out your Roth IRA ($7,000/year in 2026). (3) Max out your 401(k) ($23,500/year in 2026). (4) Invest in taxable accounts. Never skip step one — the employer match is free money.</p>

<h2>Traditional vs. Roth: The Key Decision</h2>
<p>Traditional accounts give you a tax deduction now but you pay taxes on withdrawals. Roth accounts use after-tax money but withdrawals are tax-free. The rule of thumb: if you expect to be in a higher tax bracket in retirement, choose Roth. If you expect to be in a lower bracket, choose Traditional. When uncertain (most young people), Roth wins for the flexibility and tax-free growth.</p>

<h2>The Backdoor Roth IRA</h2>
<p>If your income exceeds the Roth IRA limits ($161,000 single / $240,000 married in 2026), you can still contribute via the "backdoor Roth": contribute to a Traditional IRA (non-deductible), then convert it to a Roth IRA. This requires careful execution to avoid tax complications — consult a tax professional.</p>

<h2>Selecting Your Investments Inside These Accounts</h2>
<p>Use the same simple index fund approach inside your 401(k) and Roth IRA. Look for the lowest-cost target date fund for your retirement year, or build a simple two-fund portfolio of US stocks and international stocks. Don't let the fund selection overwhelm you — the most important decision is making the contribution.</p>`,
      exercises: [
        "Log into your 401(k) and verify you're contributing at least enough to get the full employer match",
        "Open a Roth IRA if you haven't already and make your first contribution",
        "Review your 401(k) investment options and select the lowest-cost index funds available",
        "Calculate what you'd have at retirement if you maxed out both accounts for 30 years (use an online compound interest calculator)"
      ],
      keyTakeaways: [
        "Always get the full 401(k) employer match first — it's a guaranteed 50-100% return",
        "Max Roth IRA before maxing 401(k) for most people under 40",
        "Tax-free growth over decades is worth more than most people realize",
        "Simple index funds inside these accounts is all you need"
      ],
      free: false
    },
    {
      id: "debt-payoff-strategy",
      number: 7,
      title: "Debt Payoff: The Avalanche and Snowball Methods Compared",
      description: "Get a complete framework for paying off all your debt — credit cards, student loans, car loans — as efficiently as possible while keeping motivation high.",
      duration: "38 min",
      content: `<h2>The Two Proven Debt Payoff Methods</h2>
<p>The debt avalanche pays off the highest-interest debt first, then rolls that payment to the next highest. Mathematically, this is optimal — you pay the least total interest. The debt snowball pays off the smallest balance first, creating quick psychological wins that maintain motivation. Research shows snowball users pay off debt faster in practice because they don't give up.</p>

<h2>Which Method Is Right for You?</h2>
<p>If you're highly motivated and detail-oriented, use the avalanche — it will save you the most money. If you've struggled to stick with debt payoff plans before, or if the interest rate differences between your debts are small, use the snowball for the motivational momentum. The best method is the one you'll actually follow.</p>

<h2>Accelerating Your Payoff</h2>
<p>Three strategies to pay off debt faster: (1) Increase income through a side hustle and direct all extra income to debt. (2) Reduce expenses temporarily and redirect savings to debt. (3) Balance transfer to a 0% APR card to buy 12-18 months of interest-free payoff time (requires discipline not to accumulate new debt).</p>

<h2>The Debt Payoff Order</h2>
<p>High-interest consumer debt (credit cards at 18-29%) should be eliminated immediately — these rates guarantee you'll never build wealth while carrying this debt. Student loans at 5-7% are moderate priority. Car loans and mortgages at under 5% can be paid on schedule while investing. Don't sacrifice retirement contributions to pay off low-interest debt.</p>

<h2>Celebrate Each Payoff</h2>
<p>When you pay off a debt, celebrate meaningfully — but not with new debt. Acknowledge the achievement. Then immediately redirect that monthly payment to the next debt. The "debt freedom snowball" builds incredible momentum as each payoff accelerates the next one.</p>`,
      exercises: [
        "List all your debts with balances, minimum payments, and interest rates",
        "Choose avalanche or snowball and commit to the approach for 6 months",
        "Calculate how much extra you can apply to debt each month",
        "Set up an automatic extra payment to your target debt each month"
      ],
      keyTakeaways: [
        "Avalanche saves the most money; snowball maintains the most motivation",
        "The best method is the one you'll actually stick with",
        "Never sacrifice employer 401(k) match to pay extra on low-interest debt",
        "Redirect each paid-off payment to the next debt for exponential momentum"
      ],
      free: false
    },
    {
      id: "side-income-launch",
      number: 8,
      title: "Side Income: Launch Your First Revenue Stream in 30 Days",
      description: "Extra income is the fastest way to accelerate every financial goal. Learn how to identify your best income opportunity and launch it quickly — without quitting your job.",
      duration: "44 min",
      content: `<h2>Why Side Income Changes Everything</h2>
<p>An extra $500/month added to debt payoff can eliminate debt years faster. An extra $500/month invested for 20 years can add $350,000+ to your portfolio. Side income doesn't just add a little money — it can transform your financial trajectory entirely.</p>

<h2>Finding Your Income Opportunity</h2>
<p>The fastest path to side income is monetizing skills you already have. What do you know better than most people? What would someone pay $50-500 to have you do for an hour? Common high-value skills: writing, design, coding, consulting in your professional area, teaching, coaching, bookkeeping, and digital marketing.</p>

<h2>The Three Types of Side Income</h2>
<p>Active income trades time for money: freelancing, consulting, gig work. This is fastest to start. Scalable income creates something once and sells it repeatedly: courses, digital products, content. This takes longer to build but doesn't require constant time. Passive income generates returns from assets: dividends, rental income, business ownership. This requires upfront capital or years of active work first.</p>

<h2>The 30-Day Launch Plan</h2>
<p>Week 1: Identify your skill and research what people pay for it. Week 2: Create a simple offer (not a website — just a clear description of what you'll do and for how much). Week 3: Tell 10 people you know about your offer and ask for referrals. Week 4: Deliver exceptional service to your first client and ask for a testimonial and referral. This is faster than any business school course.</p>

<h2>Taxes on Side Income</h2>
<p>Side income is taxable. Set aside 25-30% of every payment in a separate savings account for taxes. Pay quarterly estimated taxes to the IRS to avoid penalties. Track all business expenses — many are deductible. Consider a SEP-IRA or Solo 401(k) to shelter side income from taxes.</p>`,
      exercises: [
        "List 5 skills you have that others might pay for",
        "Research what freelancers charge for those skills on Upwork, Fiverr, or LinkedIn",
        "Write a simple one-paragraph pitch for your most marketable skill",
        "Tell 3 people this week that you're available for this type of work"
      ],
      keyTakeaways: [
        "Extra income accelerates every financial goal exponentially",
        "The fastest path is monetizing existing skills — no new learning required",
        "Start with active income; build toward scalable and passive over time",
        "Set aside 25-30% of side income for taxes from day one"
      ],
      free: false
    },
    {
      id: "big-purchases-guide",
      number: 9,
      title: "Big Purchases: Cars, Homes, and the Psychology of Smart Buying",
      description: "The biggest financial decisions of your life — housing and transportation — can make or break your wealth. Learn how to navigate them without getting ripped off.",
      duration: "46 min",
      content: `<h2>Why Cars Destroy Wealth</h2>
<p>The average American spends $12,000+ per year on their vehicles when including car payments, insurance, gas, and maintenance. Upgrading from a $25,000 car to a $45,000 car — a common decision — can cost $200,000 in lost wealth over 20 years due to the higher payments, interest, insurance, and depreciation. Cars are wealth destroyers. Drive something reliable and boring if you want to be rich.</p>

<h2>The 1/10 Rule for Cars</h2>
<p>Ramit Sethi suggests spending no more than 1/10 of your gross annual income on a car. On a $100,000 income, that's a $10,000 car. This sounds extreme, but it reflects the reality: cars are not investments. They depreciate relentlessly. The "richest" decision with cars is buying a reliable used car, maintaining it well, and driving it for 10+ years.</p>

<h2>When Renting vs. Buying a Home</h2>
<p>The "rent is throwing money away" myth is false. Renting can be financially superior to buying in expensive markets, short timeframes (under 5 years), and when the price-to-rent ratio is high. Use The New York Times buy-vs-rent calculator before making this decision. The right answer depends on your specific market, timeline, and financial situation.</p>

<h2>If You Buy: Key Principles</h2>
<p>Keep housing to under 28% of gross income. Put down at least 20% to avoid PMI. Get 3+ mortgage quotes — the difference between lenders can be 0.5% or more in rate. Don't let the bank tell you what you can afford — they'll approve you for far more than is financially healthy. Buy the smallest house in a great neighborhood rather than the largest house you can afford.</p>

<h2>Negotiating Major Purchases</h2>
<p>Cars have enormous negotiating margin. Research the invoice price (what the dealer paid), not just MSRP. Get competing quotes from multiple dealers via email before visiting. Negotiate the total price, not the monthly payment. For homes, your realtor works on commission — their incentive is to close quickly, not to maximize your savings. Know the market data independently.</p>`,
      exercises: [
        "Calculate your current total annual car costs (payment, insurance, gas, maintenance)",
        "Research the price-to-rent ratio in your city if you're considering buying",
        "If buying a car this year, research the invoice price of your target vehicle",
        "Apply the 28% rule to your income — is your housing under this threshold?"
      ],
      keyTakeaways: [
        "Cars are the biggest wealth destroyers for most middle-class households",
        "Buy used, reliable cars and drive them for 10+ years",
        "Renting can be smarter than buying depending on your market and timeline",
        "Never negotiate the monthly payment — always negotiate the total price"
      ],
      free: false
    },
    {
      id: "couples-and-money",
      number: 10,
      title: "Couples and Money: Merging Finances Without Losing Your Sanity",
      description: "Money is the #1 cause of relationship conflict. Learn how to structure joint finances, align on goals, and have productive money conversations with your partner.",
      duration: "36 min",
      content: `<h2>Why Money Causes Relationship Problems</h2>
<p>Money conflicts in relationships are rarely actually about money — they're about values, control, security, and different upbringings. Someone who grew up poor may hoard money anxiously. Someone who grew up wealthy may spend without thinking. These deep patterns are not logical, and they cannot be resolved with spreadsheets alone. Understanding this is the first step.</p>

<h2>The Three Joint Finance Models</h2>
<p>Fully joint: everything shared, maximum simplicity and transparency. Fully separate: each pays their share, maximum independence. Hybrid: shared account for joint expenses, separate accounts for personal spending. The hybrid model works best for most couples because it creates shared financial goals while preserving individual autonomy.</p>

<h2>Setting Up the Hybrid System</h2>
<p>Calculate your combined monthly fixed costs and savings goals. Each partner contributes proportionally to income (not 50/50) to a joint account that covers these. Each partner keeps a personal "fun money" account with no questions asked. This eliminates the "you spent how much on shoes?" conversation while building wealth together.</p>

<h2>Having the Money Conversation</h2>
<p>Schedule a regular "money date" — monthly at minimum. Cover: net worth update, upcoming big expenses, progress toward goals, any financial concerns. Keep it positive and collaborative, not accusatory. Use "we" language: "How are we doing on our goals?" not "You spent too much this month."</p>

<h2>Aligning on Long-Term Goals</h2>
<p>The most important money conversation a couple can have is about their "rich life" — what does an ideal life look like in 5, 10, and 20 years? This conversation reveals values misalignments early and creates a shared vision that makes short-term sacrifices feel worthwhile. Do this annually and update as your lives change.</p>`,
      exercises: [
        "Schedule a 'rich life' conversation with your partner this week",
        "List your top 5 money values and ask your partner to do the same, then compare",
        "Design your ideal hybrid money system on paper before implementing",
        "Set a recurring monthly money date for reviewing finances together"
      ],
      keyTakeaways: [
        "Money conflicts are usually about values, not numbers",
        "The hybrid system (joint + personal accounts) works best for most couples",
        "Regular money dates prevent small problems from becoming big ones",
        "Proportional contributions (not 50/50) feel fairer on different incomes"
      ],
      free: false
    },
    {
      id: "tax-optimization",
      number: 11,
      title: "Tax Optimization: Legal Ways to Keep More of What You Earn",
      description: "Taxes are your largest lifetime expense. Learn the legal strategies that could save you thousands — or tens of thousands — per year.",
      duration: "48 min",
      content: `<h2>Taxes: Your Biggest Expense</h2>
<p>The average American pays 30-40% of their income in federal, state, and local taxes over a lifetime. This dwarfs housing, transportation, and food combined. Yet most people spend zero time optimizing their taxes. Even modest tax optimization can save $2,000-$10,000 per year — more than most savings strategies combined.</p>

<h2>Tax-Advantaged Accounts: The First Priority</h2>
<p>Maxing out your 401(k) ($23,500 in 2026) reduces your taxable income by that amount. On a 24% tax bracket, this saves $5,640 in taxes per year. Maxing your HSA ($4,300 individual/$8,550 family) saves $1,032-$2,052 more. These are the most impactful tax moves for most employees.</p>

<h2>The Health Savings Account (HSA) Triple Tax Advantage</h2>
<p>The HSA is arguably the best account in the tax code: contributions are pre-tax, growth is tax-free, and withdrawals for medical expenses are tax-free. After 65, withdrawals for any purpose are taxed like a Traditional IRA. Strategy: maximize HSA contributions, invest them in index funds, pay medical expenses out of pocket, and let the HSA compound for decades.</p>

<h2>Self-Employed Tax Strategies</h2>
<p>If you have any self-employment income, you have access to powerful deductions: home office, business vehicle use, health insurance premiums, business equipment, professional development, and more. A SEP-IRA allows contributions up to 25% of net self-employment income (up to $66,000). These strategies can reduce your self-employment tax bill by thousands.</p>

<h2>Capital Gains Optimization</h2>
<p>Long-term capital gains (assets held 1+ year) are taxed at 0%, 15%, or 20% — much lower than ordinary income rates. Tax-loss harvesting — selling losing investments to offset gains — can reduce your capital gains tax to zero in many years. Hold investments for at least one year before selling when possible.</p>`,
      exercises: [
        "Calculate how much you could save in taxes by maxing your 401(k)",
        "Check if you're eligible for an HSA and open one if so",
        "Review last year's tax return — are there deductions you may have missed?",
        "If you have investment gains, identify any losses you could harvest to offset them"
      ],
      keyTakeaways: [
        "Tax optimization is the highest ROI financial activity most people neglect",
        "Max tax-advantaged accounts (401k, HSA, IRA) before optimizing anything else",
        "The HSA triple tax advantage makes it the best account in the tax code",
        "Long-term capital gains rates are significantly lower than ordinary income rates"
      ],
      free: false
    },
    {
      id: "rich-life-design",
      number: 12,
      title: "Rich Life Design: Build Your Personalized Financial Vision",
      description: "The final lesson: Define what your rich life looks like, create a 10-year financial roadmap, and build systems that make your vision inevitable.",
      duration: "52 min",
      content: `<h2>What Does Your Rich Life Look Like?</h2>
<p>Most people have never seriously answered this question. They know they "want to be rich" but haven't defined what that means. Without a specific vision, your financial decisions lack direction. Money is a tool — but you need to know what you're building before you can wield it effectively.</p>

<h2>The Rich Life Exercise</h2>
<p>Imagine waking up 10 years from now, living your ideal life. Ask yourself: Where do you live? What does your home look like? How do you spend your days? What work do you do, and for how many hours? Who are the people in your life? What experiences do you have regularly? What does financial security feel like? Write the answers to these questions in vivid detail — not vague concepts like "financial freedom" but specific images and feelings.</p>

<h2>Working Backwards: The 10-Year Financial Roadmap</h2>
<p>Your rich life vision defines your financial needs. From there, work backwards: What net worth would fund this life? What's your current net worth? What annual savings rate gets you there? Which of the 12 lessons in this course matter most for your specific goals? Everyone's path is different — design yours intentionally.</p>

<h2>The Systems That Make It Inevitable</h2>
<p>Goals without systems are just wishes. You've now learned 12 systems across this course: automated finances, conscious spending, credit optimization, negotiation, investing, tax-advantaged accounts, debt payoff, side income, smart big purchases, relationship money management, and tax optimization. Implement even three or four of these well and you will outperform 90% of Americans financially.</p>

<h2>The Compound Effect of Everything Working Together</h2>
<p>Automate $500/month to a Roth IRA. Negotiate a $5,000 raise. Eliminate $300/month in debt payments in two years. Add $500/month in side income. These four changes together, compounded over 20 years, represent over $1.5 million in additional wealth. Your rich life isn't a fantasy — it's a math problem. And now you have the tools to solve it.</p>`,
      exercises: [
        "Complete the Rich Life Exercise in writing — be as specific and detailed as possible",
        "Calculate your target net worth and the annual savings rate required to achieve it",
        "Identify the 3 lessons from this course you'll implement in the next 30 days",
        "Schedule a quarterly 'rich life review' in your calendar for the next year"
      ],
      keyTakeaways: [
        "A specific rich life vision is required for intentional financial decisions",
        "Work backwards from your vision to calculate what you need to save and invest",
        "Systems beat willpower — implement automated systems for every major financial goal",
        "The compound effect of multiple good financial habits is transformative"
      ],
      free: false
    },
  ],
};
