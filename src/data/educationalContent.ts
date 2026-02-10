export interface EducationalContent {
    whatItIs: string;
    thinkOfItLike: string;
    example: string;
    whyItMatters: string;
    investorTip: string;
}

export const inputContent: Record<string, EducationalContent> = {
    netProfit: {
        whatItIs: "Net profit is the money a company keeps after paying all its expenses. This includes salaries, rent, taxes, loan interest, production costs, and everything else. It is the final leftover profit.",
        thinkOfItLike: "Imagine you run a small shop. You earn 50,000 in a month but spend 35,000 on stock, electricity, and staff. The money remaining is your real profit.",
        example: "Revenue: 1,000,000\nExpenses: 800,000\nNet Profit: 200,000",
        whyItMatters: "A company cannot survive without profit. Growing profit usually signals a healthy business.",
        investorTip: "Look for companies whose profits are stable or increasing over time rather than jumping up and down."
    },
    totalRevenue: {
        whatItIs: "Revenue is the total money a company earns from selling products or services before any expenses are removed.",
        thinkOfItLike: "It is the company’s total sales before paying bills.",
        example: "If a company sells 20,000 phones at 50 each, total revenue is 1,000,000.",
        whyItMatters: "Rising revenue often means the business is expanding and attracting more customers.",
        investorTip: "Profit is important, but strong companies usually grow both revenue and profit together."
    },
    totalShares: {
        whatItIs: "This is the total number of shares that exist for a company. When you buy a share, you own a small piece of that company.",
        thinkOfItLike: "Imagine a pizza cut into 100 slices. Each slice represents ownership. Shares work the same way.",
        example: "If a company has issued 500,000 shares, the ownership is divided into 500,000 pieces.",
        whyItMatters: "This number is used to calculate important ratios like Earnings Per Share.",
        investorTip: "A company can increase shares in the future, which may reduce profit per share. Always watch for that."
    },
    sharePrice: {
        whatItIs: "The share price is the amount investors are currently willing to pay for one share in the stock market.",
        thinkOfItLike: "It is the price tag on a small piece of the company.",
        example: "If the share is trading at 120, you must pay 120 to own one share.",
        whyItMatters: "Price alone does not tell you if a stock is cheap or expensive. You must compare it with earnings.",
        investorTip: "Never assume a low priced stock is a bargain. Some expensive stocks are actually better businesses."
    },
    equity: {
        whatItIs: "Equity represents the company’s true net worth after subtracting everything it owes.",
        thinkOfItLike: "If you own a house worth 10 million but still owe the bank 4 million, your real ownership value is 6 million.",
        example: "Assets: 5,000,000\nLiabilities: 2,000,000\nEquity: 3,000,000",
        whyItMatters: "Companies with strong equity are usually more financially stable.",
        investorTip: "Consistently growing equity is often a sign of a well managed company."
    },
    totalDebt: {
        whatItIs: "Debt is the money a company has borrowed and must repay in the future.",
        thinkOfItLike: "Similar to a personal loan or mortgage.",
        example: "Bank loans: 1,200,000\nCorporate bonds: 800,000\nTotal Debt: 2,000,000",
        whyItMatters: "Too much debt can become dangerous during economic downturns.",
        investorTip: "Debt is not always bad. Many great companies use debt to grow. The key is keeping it under control."
    },
    dividend: {
        whatItIs: "This is the cash a company pays shareholders for each share they own, usually from profits.",
        thinkOfItLike: "A reward for being an owner.",
        example: "If you own 1,000 shares and the dividend is 3 per share, you receive 3,000 per year.",
        whyItMatters: "Dividends provide steady income even if the stock price does not move.",
        investorTip: "Reliable dividend payers are often mature and financially stable companies."
    }
};

export const ratioContent: Record<string, EducationalContent> = {
    eps: {
        whatItIs: "EPS tells you how much profit belongs to one share.",
        thinkOfItLike: "If a company’s profit were divided equally, this is your portion per share.",
        example: "Net Profit: 200,000\nShares: 100,000\nEPS: 2",
        whyItMatters: "Higher EPS often indicates a stronger company.",
        investorTip: "Check whether EPS is growing year after year. Consistent growth is a very positive sign."
    },
    pe: {
        whatItIs: "P/E shows how much investors are paying for each unit of company earnings.",
        thinkOfItLike: "It is similar to paying 10 years worth of profit to buy a business.",
        example: "Share Price: 100\nEPS: 10\nP/E: 10",
        whyItMatters: "It helps you judge whether a stock may be overpriced or reasonably valued.",
        investorTip: "Always compare P/E with similar companies in the same industry."
    },
    roe: {
        whatItIs: "ROE measures how efficiently a company uses investor money to generate profit.",
        thinkOfItLike: "If you gave someone 100,000 to run a business and they earned 20,000, that is a 20 percent return.",
        example: "Net Profit: 200,000\nEquity: 1,000,000\nROE: 20 percent",
        whyItMatters: "Higher ROE often signals strong management and smart use of capital.",
        investorTip: "Many investors consider 15 to 20 percent ROE a strong range."
    },
    debtToEquity: {
        whatItIs: "This ratio compares what the company owes to what it owns.",
        thinkOfItLike: "Comparing your loans to your personal net worth.",
        example: "Debt: 500,000\nEquity: 1,000,000\nRatio: 0.5",
        whyItMatters: "Lower ratios usually mean lower financial risk.",
        investorTip: "Extremely high debt can be a warning sign, especially during recessions."
    },
    dividendYield: {
        whatItIs: "Dividend yield shows how much income you earn from dividends relative to the share price.",
        thinkOfItLike: "It is similar to interest earned on savings.",
        example: "Dividend: 5\nShare Price: 100\nYield: 5 percent",
        whyItMatters: "It helps income focused investors compare returns.",
        investorTip: "Very high yields can sometimes signal trouble, so always investigate further."
    }
};
