// The research catalogue. Copy an entry, give it a unique id and edit the fields.
// Keep the authors in publication order, separated by commas. Only the DOI identifier
// and the Google Drive file ID are needed. Use links for other resources.
// The first three articles with an 'art' field are featured on the homepage.
// To update a figure, replace its file in images/publications using the same name.
// If the figure's content changes, update 'artAlt' to describe it for screen readers.
const papers = [
  {
    id: "regime-switching", year: 2026, status: "Forthcoming",
    art: "images/publications/regime-switching.png",
    artAlt: "Estimated probability of a bear market over time, with shaded periods and years marked from 1975 to 2020.",
    title: "Comparing Factor Models under Regime Switching",
    authors: "Shamim Ahmed, Cesare Robotti, Daniel Tsvetanov, Xiaoxia Ye",
    journal: "Management Science",
    doi: "10.1287/mnsc.2025.04942", pdf: "1-WtXOUylOwGAXMnMp5XwrdLBhOPlicIY",
    links: {"Online appendix": "https://www.cesarerobotti.com/wp-content/uploads/2026/05/INTERNET-APPENDIX.pdf"},
    summary: "Does the best factor model in a bull market also perform best in a downturn? We show that rankings based on the full sample largely reflect bull markets. Evaluating models separately across regimes reveals how much their performance converges during downturns."
  },
  {
    id: "trade-imbalance", year: 2025,
    art: "images/publications/trade-imbalance.png",
    artAlt: "US–China trade war counterfactual. The two panels compare trade networks, currency ranks and modelled returns before and after the change.",
    title: "The Trade Imbalance Network and Currency Returns",
    authors: "Ai Jun Hou, Lucio Sarno, Xiaoxia Ye",
    journal: "Journal of Financial Economics", volume: "172", pages: "104112",
    doi: "10.1016/j.jfineco.2025.104112", pdf: "11EXYyjihRyA7nCXPpbYa6QnI9iAFijA4",
    links: {"VoxEU": "https://cepr.org/voxeu/columns/trade-imbalance-network-and-currency-fluctuations"},
    summary: "A country’s trade balance hides the structure of its bilateral surpluses and deficits. We show how a country’s position in the global network of trade imbalances helps predict currency returns through the risks that financial intermediaries bear."
  },
  {
    id: "debt-maturity", year: 2026,
    art: "images/publications/debt-maturity.png",
    artAlt: "Investment probabilities with short- and long-term debt for stand-alone and multi-division firms at different investment and borrowing costs.",
    title: "Corporate Diversification and Debt Maturity",
    authors: "Enrico Onali, Xiaoxia Ye",
    journal: "Journal of Financial and Quantitative Analysis", volume: "61", issue: "3", pages: "1387–1428",
    doi: "10.1017/S0022109025102238", pdf: "1MPMxudFzdO3M45c8tEuoVjz6xhFeu-rW",
    summary: "Firms with multiple divisions borrow for at least a year longer, on average, than stand-alone firms. We trace the difference to how diversification mitigates debt overhang and show why maturity matters when measuring the diversification discount."
  },
  {
    id: "risk-horizon", year: 2026,
    title: "Expanding the Risk Horizon: An Integrated Framework for Managing Uncertainty and Risk in Portfolio Selection",
    authors: "Xinyu Huang, David P. Newton, Emmanouil Platanakis, Xiaoxia Ye",
    journal: "Quantitative Finance", volume: "26", issue: "5", pages: "727–742",
    doi: "10.1080/14697688.2026.2633448", pdf: "1AqsrrKVgNNnXZUyyS4DcDxu36pqTafj9",
    summary: "How should investors combine forecasts when models disagree? We use Dempster–Shafer theory to weigh evidence from competing models and improve estimates of returns and covariances for portfolio choice."
  },
  {
    id: "climate-disclosures", year: 2025,
    title: "Voluntary Disclosures and Climate Change Uncertainty: Evidence from CDS Premiums",
    authors: "Michael B. Imerman, Xiaoxia Ye, Ran Zhao",
    journal: "Journal of Corporate Finance", volume: "94", pages: "102831",
    doi: "10.1016/j.jcorpfin.2025.102831", pdf: "10Rp_L9Kjladdp-bnjjtOF_LXJpm3OhIo",
    summary: "Voluntary climate disclosures can reduce uncertainty while conveying bad news. Our credit risk model separates these effects and helps explain why informative disclosures can sometimes widen credit default swap spreads."
  },
  {
    id: "illiquidity", year: 2025,
    title: "Illiquidity, R&D Investment, and Stock Returns",
    authors: "Shamim Ahmed, Ziwen Bu, Xiaoxia Ye",
    journal: "Journal of Money, Credit and Banking", volume: "57", issue: "4", pages: "981–1022",
    doi: "10.1111/jmcb.13053", pdf: "10XnZon0RkfhCA12W6LLOXuHhvU2zE9IE",
    code: "10TMpY6DLT_da9p-L6rOlras3KKTBbQQr",
    summary: "Uncertainty about the success of research and development amplifies a firm’s exposure to systematic risk. We show how stock illiquidity helps measure this uncertainty and explains variation in the link between R&D and expected returns."
  },
  {
    id: "oil", year: 2025,
    title: "Do Oil Price Forecast Disagreement of Survey of Professional Forecasters Predict Crude Oil Return Volatility?",
    authors: "Anton Hasselgren, Ai Jun Hou, Sandy Suardi, Caihong Xu, Xiaoxia Ye",
    journal: "International Journal of Forecasting", volume: "41", issue: "1", pages: "141–152",
    doi: "10.1016/j.ijforecast.2024.04.005", pdf: "11WLNSe6BnRCs6xClYVJu1a8Q9NuEO-cf",
    summary: "Professional forecasters often disagree about where oil prices are heading. We show that the dispersion of their forecasts improves predictions of crude oil return volatility in a GARCH-MIDAS model."
  },
  {
    id: "crypto", year: 2024,
    title: "On the (Almost) Stochastic Dominance of Cryptocurrency Factor Portfolios & Implications for Cryptocurrency Asset Pricing",
    authors: "Weihao Han, David Newton, Emmanouil Platanakis, Charles Sutcliffe, Xiaoxia Ye",
    journal: "European Financial Management", volume: "30", issue: "3", pages: "1125–1164",
    doi: "10.1111/eufm.12431",
    summary: "Cryptocurrency returns can be highly skewed. We compare entire return distributions using stochastic dominance, identify long–short portfolios with superior performance and propose a three-factor model to explain their returns."
  },
  {
    id: "labor-mobility", year: 2023,
    title: "Product Market Competition, Labor Mobility, and the Cross-Section of Stock Returns",
    authors: "Shamim Ahmed, Ziwen Bu, Xiaoxia Ye",
    journal: "Review of Asset Pricing Studies", volume: "13", issue: "3", pages: "440–480",
    doi: "10.1093/rapstu/raad001", pdf: "10caL7dsmJPlCA556SgQ7Y3pTLhFrhJol",
    code: "1--k8ne0ovP45OsYa4C_1hm--PcdMPHUK",
    links: {"Slides": "https://drive.google.com/file/d/1Wio8QVokHX-sbkEQ61eVeJZROAfPRW2o/view"},
    summary: "Worker mobility and product market concentration pull firms’ exposure to productivity shocks in opposite directions. We find a significant labour mobility premium only in less concentrated industries."
  },
  {
    id: "default", year: 2022,
    title: "Credit Derivatives and Corporate Default Prediction",
    authors: "Xiaoxia Ye, Fan Yu, Ran Zhao",
    journal: "Journal of Banking & Finance", volume: "138", pages: "106418",
    doi: "10.1016/j.jbankfin.2022.106418", ssrn: "3578188", pdf: "1H9zpXenYetNNpvZRf1GOx9l_bcV2jxXN",
    summary: "Credit default swap spreads combine information about default, liquidity and risk premia. We find that isolating the physical default component improves forecasts of corporate failure."
  },
  {
    id: "hedge-funds", year: 2021,
    title: "Hedge Fund Strategies, Performance & Diversification: A Portfolio Theory & Stochastic Discount Factor Approach",
    authors: "David Newton, Emmanouil Platanakis, Dimitrios Stafylas, Charles Sutcliffe, Xiaoxia Ye",
    journal: "The British Accounting Review", volume: "53", issue: "5", pages: "101000",
    doi: "10.1016/j.bar.2021.101000", ssrn: "3388184",
    summary: "Which hedge funds improve an existing portfolio? The strongest individual performers need not offer the greatest diversification. In our tests, the main contribution of hedge funds comes from reducing portfolio risk."
  },
  {
    id: "allocation", year: 2021,
    title: "Horses for Courses: Mean-Variance for Asset Allocation and 1/N for Stock Selection",
    authors: "Emmanouil Platanakis, Charles Sutcliffe, Xiaoxia Ye",
    journal: "European Journal of Operational Research", volume: "288", issue: "1", pages: "302–317",
    doi: "10.1016/j.ejor.2020.05.043", ssrn: "3372334", pdf: "1Y_S2yKvkhUOHVNDYz0n6blgVtlDO-cSS",
    summary: "Mean–variance optimisation gains an advantage as asset-specific volatility falls. This helps explain why investors can benefit from optimising across asset classes and weighting stocks equally within each class."
  },
  {
    id: "forbearance", year: 2020,
    art: "images/publications/Lai_Ye_2020_FFC_TAF+TALF.png",
    artAlt: "The forbearance measure began rising three years before the 2008 financial crisis",
    title: "How Does the Market View Bank Regulatory Capital Forbearance Policies?",
    authors: "Van Son Lai, Xiaoxia Ye",
    journal: "Journal of Money, Credit and Banking", volume: "52", issue: "8", pages: "1873–1907",
    doi: "10.1111/jmcb.12692", ssrn: "2536017", pdf: "1w5WwdzP2hYmKiQMUfAB2YHmZnmmEfRGC",
    code: "10cNCMwwFPvNARBBsSy_Gl4-m2LAORjWI",
    summary: "We use option pricing and bank share prices to estimate how much regulatory forbearance markets expect. Our measure began rising three years before the 2008 financial crisis."
  },
  {
    id: "hjm", year: 2020,
    title: "Unifying Gaussian Dynamic Term Structure Models from a Heath–Jarrow–Morton Perspective",
    authors: "Haitao Li, Xiaoxia Ye, Fan Yu",
    journal: "European Journal of Operational Research", volume: "286", issue: "3", pages: "1153–1167",
    doi: "10.1016/j.ejor.2020.04.015", ssrn: "2817599", pdf: "1NYMt2QANQ7cXbXa4HpYgkg8Z2TnfhsdT",
    summary: "We place a family of Gaussian term structure models within a common Heath–Jarrow–Morton framework. This reveals which model restrictions limit their ability to capture the volatility and correlation of forward rates."
  },
  {
    id: "growth", year: 2019,
    title: "Are Market Views on Banking Industry Useful for Forecasting Economic Growth?",
    authors: "Van Son Lai, Xiaoxia Ye, Lu Zhao",
    journal: "Pacific-Basin Finance Journal", volume: "57", pages: "101082",
    doi: "10.1016/j.pacfin.2018.10.011", pdf: "1Sh_mSUyLDh4dWRKV70gUSA5Dt6JwysPz",
    summary: "We extract market assessments of the banking sector’s financial health from equity prices. Across countries, those assessments contain information about future real GDP growth."
  },
  {
    id: "municipal", year: 2019,
    art: "images/publications/Chun_et_al_2019_uninsured_insured.png",
    artAlt: "The model shows insured municipal bond trades at a higher yield than their uninsured counterparts",
    title: "Modeling Municipal Yields with (and Without) Bond Insurance",
    authors: "Albert Lee Chun, Ethan Namvar, Xiaoxia Ye, Fan Yu",
    journal: "Management Science", volume: "65", issue: "8", pages: "3694–3713",
    doi: "10.1287/mnsc.2017.3007", ssrn: "2672364", pdf: "1lYjOpZDNqmlY1vo3U3a-ppGoEmu323et",
    links: {"Online appendix": "https://drive.google.com/file/d/1wwJ5edeYsEjupFfnOwrf1IxqYaTFmxyt/view"},
    summary: "Why can an insured municipal bond trade at a higher yield than its uninsured counterpart? We model how the financial distress of bond insurers affects liquidity and credit risk, and quantify how much this explains the yield inversion."
  },
  {
    id: "cds-spreads", year: 2019,
    art: "images/publications/Jarrow_Li_Ye_Hu_2018_mispricing_profits.png",
    artAlt: "Returns histogram and cumulative return time series",
    title: "Exploring Mispricing in the Term Structure of CDS Spreads",
    authors: "Robert Jarrow, Haitao Li, Xiaoxia Ye, May Hu",
    journal: "Review of Finance", volume: "23", issue: "1", pages: "161–198",
    doi: "10.1093/rof/rfy014", ssrn: "2686284", pdf: "1jC1XLY9i5HGEdDFP8wOhLp5S7bcR4NOW",
    summary: "We document persistent pricing discrepancies across maturities in North American single-name credit default swaps. Changes in credit and liquidity risk explain part of the variation over time."
  },
  {
    id: "china", year: 2016,
    title: "Counter-Credit-Risk Yield Spreads: A Puzzle in China’s Corporate Bond Market",
    authors: "Jian Luo, Xiaoxia Ye, May Hu",
    journal: "International Review of Finance", volume: "16", issue: "2", pages: "203–241",
    doi: "10.1111/irfi.12079", ssrn: "2379730", pdf: "1-mc3PuK1yGULmIkMCLTLdNWCV5HMlj6L",
    summary: "In China’s corporate bond market from 2006 to 2013, riskier issuers could face narrower credit spreads. We examine this puzzle in a period when government policy strongly discouraged corporate defaults."
  },
  {
    id: "enterprise", year: 2016,
    title: "Optimizing Enterprise Risk Management",
    authors: "Yongrok Choi, Xiaoxia Ye, Lu Zhao, Amanda Luo",
    journal: "Annals of Operations Research", volume: "237", issue: "1–2", pages: "281–300",
    doi: "10.1007/s10479-015-1789-5", pdf: "1tkvfb_P4tmct_4v25I70q1E1iqaxjyea",
    summary: "We review approaches to enterprise risk management and examine how firms can coordinate risk decisions across the organisation."
  },
  {
    id: "term-premia", year: 2015,
    title: "A New Approach to Measuring Market Expectations and Term Premia",
    authors: "Xiaoxia Ye",
    journal: "The Journal of Fixed Income", volume: "24", issue: "4", pages: "22–46",
    doi: "10.3905/jfi.2015.24.4.022",
    links: {"Data": "data.html#yields"},
    summary: "I use the immediate effects of interest rate factors to constrain Gaussian term structure models. The approach separates the component of bond yields due to expected future short rates from the premium investors require to hold longer maturities."
  },
  // Working papers
  {
    id: "loan-loss", type: "working",
    title: "Aggregate Loan Loss Provision and Intermediary Asset Pricing",
    authors: "Lingzi Xing, Xiaoxia Ye, Charlie X. Cai",
    ssrn: "4957710", pdf: "1PF3xhfkLjljmFunzwLYA1lORfTHDYoXe",
    summary: "We construct a pricing factor from the provisions US banks set aside for loan losses. These provisions reveal changes in the risks intermediaries bear that their capital positions alone do not capture."
  },
  {
    id: "global-trade", type: "working",
    title: "Global Trade Network and Term Premia Dynamics",
    authors: "Ai Jun Hou, Caihong Xu, Xiaoxia Ye",
    ssrn: "6598202", pdf: "11UyY4-eIrcPRz6BIFdtRNQZ4JTpTtmsE",
    summary: "How do shocks to term premia travel across borders? We use trade flows and bond yields from 37 countries to disentangle the roles of common shocks and bilateral trade links."
  },
  {
    id: "commodity-inflation", type: "working",
    title: "Commodity Inflation Risk Premium: A Powerful Characteristic for Commodity and Stock Market Returns",
    authors: "Ai Jun Hou, Emmanouil Platanakis, Xiaoxia Ye, Guofu Zhou",
    ssrn: "4213690", pdf: "10HmX4K1koL6wU_ceDuTSyhSYlYJM1sxX",
    links: {"Data and visualisation": "data.html#commodity"},
    summary: "We estimate a forward-looking inflation risk premium from commodity futures prices and examine how it explains differences in commodity returns and predicts the equity premium."
  },
  {
    id: "cds-bond", type: "working",
    title: "Informational Friction, Economic Uncertainty, and CDS-Bond Basis",
    authors: "Charlie X. Cai, Xiaoxia Ye, Ran Zhao",
    ssrn: "3746637", pdf: "1u7MBAkmgBsQ6KBR5YDYZRi6P3f4KNloe",
    links: {"Slides": "https://drive.google.com/file/d/1XAaxH2-gcYQ-JS_aMiMw5K9YfIlhR29f/view", "Video": "https://youtu.be/lD7Yb6541jk"},
    summary: "The gap between credit default swap and bond spreads varies across firms. We show how different exposures to economic uncertainty in the two markets help explain this variation."
  },
  // Other publications. The optional category appears with the year or publication status.
  {
    id: "capital-market", type: "other", status: "Forthcoming",
    category: "Invited publication",
    title: "The Capital Market Implications of Climate Risk Disclosure",
    authors: "Jiang Luo, Konstantinos Stathopoulos, Avanidhar Subrahmanyam, Xiaoxia Ye, Ran Zhao",
    journal: "Review of Behavioral Finance", ssrn: "4891166"
  },
  {
    id: "capco", type: "other", year: 2026,
    category: "Invited publication",
    title: "The Trade Imbalance Network and Currency Fluctuations",
    authors: "Ai Jun Hou, Lucio Sarno, Xiaoxia Ye",
    journal: "The Capco Journal of Financial Transformation", volume: "62", pages: "60–69",
    links: {"Article PDF": "https://www.capco.com/-/media/CapcoMedia/CAPCO/Capco-Institute/Journal-62/PDFs/The-trade-imbalance_Hou-et-al_Capco-2026.ashx"}
  },
  {
    id: "short-rate", type: "other", year: 2018,
    category: "Book chapter",
    title: "Term Structure, Market Expectations of the Short Rate, and Expected Inflation",
    authors: "Xiaoxia Ye, Jian Luo",
    journal: "New Methods in Fixed Income Modeling", note: "Springer, Cham",
    doi: "10.1007/978-3-319-95285-7_1"
  },
  // Conference discussions. Authors are those of the paper discussed.
  // Within a year, list the latest event first. The discussion PDF is optional.
  {
    id: "discussion-belief-distortions", type: "discussions", year: 2026, month: "June",
    title: "Belief Distortions, Asset Prices, and Unemployment Fluctuations",
    authors: "Do Q. Lee",
    conference: "Durham JMP Conference", location: "Durham, UK",
    pdf: "1dfbe9495SP0KVn62BoDPixCgxwP1Brix"
  },
  {
    id: "discussion-corporate-profits", type: "discussions", year: 2024, month: "June",
    title: "The Changing Structure of Corporate Profits",
    authors: "Murray Z. Frank, Jing Gao",
    conference: "Lake District Workshop in Corporate Finance", location: "Lancaster, UK",
    pdf: "11j7xJJ_ZZVCOMvHGt83660ZJD5k7UcVA"
  },
  {
    id: "discussion-wage-negotiations", type: "discussions", year: 2021, month: "May",
    title: "Do Firms Leave Workers in the Dark Before Wage Negotiations?",
    authors: "Sunny (Seung Yeon) Yoo",
    conference: "37th International Conference of the French Finance Association (AFFI)", location: "Online",
    pdf: "1B_CVhsCmgicQ0400hqoxZxzyCYi8LObc"
  },
  {
    id: "discussion-consumer-credit", type: "discussions", year: 2021, month: "April",
    title: "The Market Risk Premium for Unsecured Consumer Credit Risk",
    authors: "Matthias Fleckenstein, Francis A. Longstaff",
    conference: "Eastern Finance Association Annual Meeting", location: "Online",
    pdf: "1ychSqnP4J4Xdzm5-NczzL-sazN7G0ary"
  },
  {
    id: "discussion-public-information", type: "discussions", year: 2020, month: "December",
    title: "The Social Value of Public Information When Not Everyone Is Privately Informed",
    authors: "Stephanie Chan",
    conference: "3rd GCFC", location: "Xiamen, China (online)",
    pdf: "1mL-IxMP2gArrKU7U-VT5hr6IeVvNp6gD"
  },
  {
    id: "discussion-model-complexity", type: "discussions", year: 2019, month: "June",
    title: "Does Model Complexity Add Value to Asset Allocation? Evidence from Machine Learning Forecasting Models",
    authors: "Iason Kynigakis, Ekaterini Panopoulou",
    conference: "12th IAFDS", location: "Milan, Italy",
    pdf: "1mzvBmeBJdS1JqOqnqIxBON8IXaaGcg2s"
  },
  {
    id: "discussion-counterparty-default", type: "discussions", year: 2015, month: "October",
    title: "The Relation between Counter-party Default and Interest Rate Volatility, and Its Impact on the Credit Risk of Interest Rate Derivatives",
    authors: "Geoffrey R. Harris, Tao L. Wu, Jiarui Yang",
    conference: "FMA Annual Meeting", location: "Orlando, USA",
    pdf: "1LRDVQZBom5U2LD3_dA-7J-uMfx_Oobt5"
  },
  {
    id: "discussion-implicit-guarantees", type: "discussions", year: 2015, month: "October",
    title: "Pricing of Implicit Guarantees for Financial Institutions",
    authors: "Jakob J. Bosma",
    conference: "FMA Annual Meeting", location: "Orlando, USA",
    pdf: "1V7n7sZEvfQuJR8qJEbm8Gg_jR2jxnN13"
  },
  {
    id: "discussion-systematic-risk", type: "discussions", year: 2015, month: "August",
    title: "Systematic Risk and Yield Premiums in the Bond Market",
    authors: "Liang Fu, Austin Murphy, Terry Benzschawel",
    conference: "4th Conference on Credit Analysis and Risk Management", location: "Basel, Switzerland",
    pdf: "1GAT8bMGCD1sZ-mOLM7j9s5OKXljmkh7w"
  },
  {
    id: "discussion-treasury-market", type: "discussions", year: 2015, month: "July",
    title: "Risk and Return Trade-off in the U.S. Treasury Market",
    authors: "Eric Ghysels, Anh Le, Sunjin Park, Haoxiang Zhu",
    conference: "China International Conference in Finance", location: "Chengdu, China",
    pdf: "1IQ9xmVYy7cn2EuLNeS58KRgIwxNI6GyW"
  },
  {
    id: "discussion-variance-premia", type: "discussions", year: 2015, month: "July",
    title: "Inferring Volatility Dynamics and Variance Risk Premia: An Efficient Bayesian Approach",
    authors: "Andras Fulop, Junye Li",
    conference: "China International Conference in Finance", location: "Chengdu, China",
    pdf: "13bXdrI2yWnaElwTOeWKvH8PmXCef69Cx"
  },
  {
    id: "discussion-forecasting-bond-returns", type: "discussions", year: 2014, month: "November",
    title: "Forecasting Corporate Bond Returns: A Regressed Combination Approach",
    authors: "Hai Lin, Chunchi Wu, Guofu Zhou",
    conference: "Finance Workshop, School of Economics and Finance, Victoria University of Wellington", location: "Wellington, New Zealand",
    pdf: "1ghbxFmDr1G8DAuFQ5dMZi4APJwSkS-C7"
  },
  {
    id: "discussion-bond-valuations", type: "discussions", year: 2014, month: "July",
    title: "Sentiment and Corporate Bond Valuations Before and After the Onset of the Credit Crisis",
    authors: "Jing-Zhi Huang, Marco Rossi, Yuan Wang",
    conference: "China International Conference in Finance", location: "Chengdu, China",
    pdf: "1Rh8Bg7znpxNl0k6YXpV3Rn3dopR9-K7D"
  },
  {
    id: "discussion-indian-options", type: "discussions", year: 2014, month: "April",
    title: "Pricing Performance of Ad-Hoc Black-Scholes Models vis-à-vis TSRV Based Black-Scholes Model: Empirical Evidences from Indian Options Market",
    authors: "Alok Dixit, Shivam Singh",
    conference: "Financial Markets & Corporate Governance Conference", location: "Brisbane, Australia",
    pdf: "1GxreV6xD6a__uenwGv5dBhSG7jgmkUE_"
  },
  {
    id: "discussion-senior-credit-spreads", type: "discussions", year: 2013, month: "September",
    title: "The Impact of Liquidity on Senior Credit Spreads during the Subprime Crisis",
    authors: "Miriam Marra",
    conference: "AIDEA Bicentenary Conference, Banking and Finance Track", location: "Lecce, Italy",
    pdf: "1uynwb-16BIvt-2HcPoywGktGOUgH27d0"
  },
  {
    id: "discussion-lgfv-bonds", type: "discussions", year: 2011, month: "October",
    title: "The Determinants of the Credit Rating of Local Government Financing Vehicle Bonds in China",
    authors: "Robin H. Luo, Linfeng Chen",
    conference: "Workshop in Fixed Income and Bond Markets", location: "Xiamen University, China",
    pdf: "1Zg3kmw5qK-VMGXKUCmzOW9QDXUp7oMm4"
  },
  {
    id: "discussion-distress-innovation", type: "discussions", year: 2011, month: "July",
    title: "Corporate Distress and Innovation in Asia",
    authors: "R. Moro, S. Aliakbari, G. Prato, D. Nepelski",
    conference: "5th Annual Risk Management Conference", location: "Singapore"
  },
  // Contributions to errata. Use year for the contribution date in the first column.
  // Use articleYear for the original publication date in the journal citation.
  {
    id: "erratum-new-ventures", type: "erratum", year: 2020,
    title: "The Valuation and Return Dynamics of New Ventures",
    authors: "Jonathan B. Berk, Richard C. Green, Vasant Naik",
    journal: "Review of Financial Studies", volume: "17", articleYear: 2004, pages: "1–35",
    context: "Shamim Ahmed, Ziwen Bu and I used the corrected model in “Illiquidity, R&D Investment, and Stock Returns” (Journal of Money, Credit and Banking, 2025, 57(4), 981–1022).",
    links: {
      "Prof. Berk’s response": "https://drive.google.com/file/d/10L4c215oG_hjKfYQqlIEUoFSp3YqnozZ/view?usp=sharing",
      "My note to Prof. Berk": "https://drive.google.com/file/d/10MPDvqDGzhvQ_fsSJEwnSgtd53q0UOP-/view?usp=sharing",
      "Related 2025 article": "research.html#illiquidity"
    }
  },
  {
    id: "erratum-circuit-breakers", type: "erratum", year: 2016, 
    title: "Circuit Breakers and Market Volatility: A Theoretical Perspective",
    authors: "Avanidhar Subrahmanyam",
    journal: "Journal of Finance", volume: "49", articleYear: 1994, pages: "237–254",
    context: "I pointed out an error in the expression on page 244. The erratum lists my affiliation incorrectly. At the time, I was at Stockholm Business School, Stockholm University.",
    links: {
      "Journal erratum": "https://afajof.org/wp-content/uploads/files/clarifications/cbcorr.pdf",
      "Erratum (backup PDF)": "https://www.dropbox.com/s/aw2xgky9vto2b3r/cbcorr.pdf?dl=0",
      "My note to Prof. Subrahmanyam": "https://www.dropbox.com/s/xrhpysdzww25ct1/short_note.pdf?dl=0"
    }
  }
]
