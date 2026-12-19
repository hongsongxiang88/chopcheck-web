export type PostCategory =
  | 'practical-guide'
  | 'investigation-method'
  | 'industry-analysis';

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  category: PostCategory;
  content: string;
};

export const posts: Post[] = [
  {
    slug: 'psychology-of-fraud-before-wiring-deposit-china',
    title: 'The Psychology of a Wire Transfer: 5 Behavioral Red Flags Before Paying a Chinese Supplier',
    description: 'Fraudsters rarely fail a public registry check because they use real shell companies. The strongest defense before wiring a deposit is recognizing behavioral red flags in the sales process.',
    date: '2026-12-02',
    tags: ['China supplier fraud prevention', 'behavioral red flags Chinese supplier', 'wire transfer scam China', 'China sourcing risk management'],
    category: 'practical-guide',
    content: `
      <p>Most buyer guides focus on what to look up: company registration status, legal representative, court records. These checks are essential. But experienced fraudsters rarely get caught by a basic registry check—they simply register a legitimate-looking shell company specifically to pass that check. The actual trap is often sprung in how they communicate with you. If you still need a baseline of what to look up before any payment, start with <a href="/blog/seven-point-due-diligence-checklist-wiring-funds-china-2026">the 7-point due diligence checklist every buyer needs before wiring funds to China</a>.</p>
      <p>When you are about to wire thousands of dollars to an entity you have never met, you need to watch for behavioral red flags. These are the signs that the person on the other end is optimizing for a quick payout, not a long-term partnership.</p>
      <h2>1. The "Last Day of Promotion" Urgency</h2>
      <p>A legitimate manufacturer is happy to wait a week for your due diligence. A fraudster creates artificial scarcity. They will tell you a shipping container is leaving tomorrow, or a special raw material discount expires at midnight, and demand the deposit immediately to "lock in" the price. Urgency is the most common tool used to bypass your rational decision-making. Whenever you feel rushed, treat it as a flashing red light. Urgency often works together with an unusually low price—if the quote is far below market, <a href="/blog/how-to-check-chinese-company-risk">learn why a “too good to be true” price is a classic fraud bait</a>.</p>
      <h2>2. The Sudden Change of Bank Details</h2>
      <p>You receive a legitimate-looking invoice and Proforma Invoice (PI) from the supplier. Then, just before you wire the money, the sales rep emails you: "Our company bank account is under audit this week, please send the deposit to our accountant's personal account, or to our Hong Kong branch instead." This is almost always a red flag. Company bank accounts in China are strictly regulated, and a sudden change of beneficiary—especially to a personal account—is a classic signature of an internal fraud or an email hijacking scam. This pattern mirrors <a href="https://www.fbi.gov/how-we-can-help-you/scams-and-safety/common-scams-and-crimes/business-email-compromise" target="_blank" rel="noopener noreferrer">the FBI’s guidance on business email compromise</a>. Before you wire anything, make sure you <a href="/blog/what-to-check-before-wiring-deposit-china-supplier">verify the supplier’s bank account name against their official business license</a>—a mismatch is one of the fastest ways to catch a payment scam.</p>
      <h2>3. Refusal to Do a Live Video Walkthrough</h2>
      <p>If the supplier claims to be a factory, ask for a live video call where they walk through the workshop and show you the production line. A real factory owner will usually be proud to show off their machines. A trading company using "borrowed" factory photos will suddenly make excuses: the internet is bad, the workshop manager is on holiday, or they cannot film for "security reasons." Reluctance to provide unscripted, real-time visual evidence is a strong behavioral indicator of a middleman or a fake. If the supplier passes the video test but you still suspect they are a middleman, <a href="/blog/shadow-factories-ai-deepfakes-china-b2b-verification">here’s how to tell a real factory from a trading company using data cross-checks</a>.</p>
      <h2>4. Over-Politeness and Avoiding Hard Questions</h2>
      <p>Another subtle sign is a sales representative who is extremely friendly but completely avoids answering structural questions. If you ask, "Can you send me your latest annual report to confirm paid-in capital?" and they reply with a smiling face emoji and a vague promise to "look into it," but never actually send the document, that is a red flag. A professional supplier will have a standard corporate information sheet ready to share; a fraudster will deflect because the data doesn't support their claims. If they keep dodging questions about company size, <a href="/blog/social-security-headcount-litmus-test-china-supplier-audit">a one-minute check of their social security headcount can expose whether the “factory” is actually a shell company</a>.</p>
      <h2>5. The "Too Good to Be True" Price</h2>
      <p>If the quoted price is 30% below the market average, it is not a bargain—it is bait. Fraudulent suppliers often use this tactic to secure the deposit. Once the money is in their account, they either disappear, send worthless goods, or claim the raw material prices suddenly spiked and demand more money before shipping. Always compare the quoted price against the market average; if it is significantly lower, the risk profile of that supplier is immediately elevated. A suspiciously low price is sometimes paired with a supplier that is about to <a href="/blog/china-new-company-law-capital-reduction-supplier-risk">shrink its registered capital or is already in financial distress</a>—check the capital reduction wave before you trust the quote.</p>
      <h2>Combine Behavior with Data</h2>
      <p>Behavioral red flags are your first line of defense, but they should not be the only one. Before any wire transfer, pair your gut feeling with a structured public registry check on <a href="https://www.duediligences.org" target="_blank" rel="noopener noreferrer">ChopCheck (duediligences.org)</a> to confirm the company’s legal status and ownership. If the behavior feels off, or the transaction is unusually large, a custom investigation can verify whether the person you are talking to actually has the authority to act for the company named on the contract. For a broader view of what public records can and cannot tell you, read <a href="/blog/why-me-boundary-of-public-data">why public data has limits and when you need a custom China due diligence investigation</a>.</p>
    `,
  },
  {
    slug: 'what-to-check-before-wiring-deposit-china-supplier',
    title: 'What to Check Before Wiring a Deposit to a Supplier in China',
    description: 'A wire transfer leaves your bank in seconds and is nearly impossible to reverse. Here are the seven checks every buyer should complete before sending a deposit to a Chinese supplier.',
    date: '2026-12-01',
    tags: ['what to check before wiring deposit China supplier', 'China supplier bank account verification', 'verify Chinese supplier business license', 'China supplier due diligence before payment'],
    category: 'practical-guide',
    content: `
      <p>Wiring a deposit to a new Chinese supplier is the single riskiest moment in a cross-border purchase. Once the funds leave your account, recovery is slow, expensive, and often unsuccessful. Product quality problems can be negotiated; a deposit sent to a fraudulent or insolvent entity usually cannot be recovered. If you want to understand the behavioral warning signs that accompany a fraudulent wire request, start with <a href="/blog/psychology-of-fraud-before-wiring-deposit-china">the psychology of a wire transfer and the five behavioral red flags before paying a Chinese supplier</a>.</p>
      <p>Before you release any money, run the supplier through this practical checklist. None of these steps requires a flight to China, and most can be completed in under an hour.</p>
      <h2>1. Confirm the Company Still Legally Exists</h2>
      <p>Look up the company on <a href="https://www.gsxt.gov.cn" target="_blank" rel="noopener noreferrer">China’s official National Enterprise Credit Information Publicity System</a> and check its operating status. A status of 存续 (surviving) or 在业 (in operation) means the entity is active. 吊销 (revoked) means the license has been withdrawn, and 注销 (deregistered) means the company has formally dissolved. Never wire funds to a company in either of the latter two states, no matter how convincing the sales conversation has been.</p>
      <h2>2. Match the Beneficiary Name Exactly</h2>
      <p>The bank account name on your wire instructions must match the Chinese company name on the Business License, typically in pinyin form. A request to pay a personal account, a Hong Kong holding company, or a third-party trading agent is a serious red flag. Fraudsters frequently exploit name mismatches to redirect deposits, and banks are rarely obligated to reverse the transfer. For a consolidated view of every check before payment, keep <a href="/blog/seven-point-due-diligence-checklist-wiring-funds-china-2026">the 7-point due diligence checklist</a> on your desk.</p>
      <h2>3. Compare Subscribed and Paid-In Capital</h2>
      <p>Registered capital on an old license is only a promise. Check the latest annual filing to see how much of that capital has actually been paid in (实缴). A company with 10 million RMB subscribed but only 500,000 RMB paid in is thinly capitalized, and its ability to cover a defective shipment or a refund claim is limited.</p>
      <h2>4. Verify the Business Scope and Headcount</h2>
      <p>If you are paying factory prices, the Business Scope (经营范围) should explicitly include production or manufacturing terms, not just wholesale and retail trade. Then check the social security headcount in the annual report: a claimed 200-worker plant that insures only three employees is almost certainly a trading desk, not a manufacturer.</p>
      <h2>5. Screen Court Records and Blacklists</h2>
      <p>Search both the company and its Legal Representative for enforcement records and the Supreme People's Court Dishonest Judgment Debtor list (失信被执行人). Active enforcement cases can freeze bank accounts without notice, and a Legal Representative subject to High-Consumption Restriction Orders cannot legally travel by air or high-speed rail. Either signal points to a supplier under financial stress. For a detailed breakdown of the warning signs, read <a href="/blog/four-litigation-red-flags-chinese-court-records-before-po">the four litigation red flags in Chinese court records before signing a PO</a>.</p>
      <h2>6. Watch for Recent Structural Changes</h2>
      <p>Review the corporate change log for sudden capital reductions, legal representative swaps, or address changes in the weeks before your order. These can indicate a company preparing to limit liability or shed assets ahead of commercial disputes. A 90 percent capital reduction combined with a new Legal Representative is a strong warning sign.</p>
      <h2>7. Insist on Live Visual Proof for First Orders</h2>
      <p>For any first-time bulk order, request an unscripted live video walkthrough of the production floor, raw material stock, and machinery nameplates. Edited promotional videos and borrowed showroom footage are common. A live session scheduled without advance notice is far harder to stage. If you are unsure how deep your verification should go, <a href="/blog/desk-check-vs-on-site-video-audit-china-supplier-vetting">compare desk checks and on-site video audits</a>.</p>
      <h2>Run the Baseline Check First</h2>
      <p>You can confirm legal status, paid-in capital, business scope, headcount, and public risk signals in seconds on <a href="https://www.duediligences.org" target="_blank" rel="noopener noreferrer">ChopCheck (duediligences.org)</a>. When the transaction is large or the structure is complex, follow up with a custom investigation before releasing the deposit. Fifteen minutes of verification is the cheapest insurance you will ever buy for a cross-border order.</p>
    `,
  },
  {
    slug: 'beyond-tier-1-uflpa-csddd-china-supplier-due-diligence',
    title: 'Beyond Tier-1: Why Checking Only Your Chinese Supplier’s Business License Is No Longer Enough',
    description: 'With UFLPA and EU CSDDD enforcement expanding into electronics, metals, and auto parts, verifying only your Tier-1 Chinese supplier leaves shipments exposed to customs detention.',
    date: '2026-11-17',
    tags: ['China supplier due diligence', 'UFLPA supply chain compliance audit China', 'sub-tier supplier verification in China', 'China corporate UBO background check'],
    category: 'industry-analysis',
    content: `
      <p>In 2026, global trade compliance has shifted dramatically. Under the expanded enforcement of the Uyghur Forced Labor Prevention Act (UFLPA) by U.S. Customs and the European Union's Corporate Sustainability Due Diligence Directive (CSDDD), regulators are no longer looking solely at your direct Tier-1 supplier. CBP’s own <a href="https://www.cbp.gov/document/guidance/cbp-forced-labor-enforcement-operational-guidance-importers" target="_blank" rel="noopener noreferrer">operational guidance for importers</a> makes clear that supply chain tracing is now an expected part of due diligence.</p>
      <h2>The Hidden Trap of Sub-Tier Supply Chains</h2>
      <p>Many international buyers assume that collecting a scanned copy of a Chinese supplier's Business License (营业执照) is sufficient due diligence. However, recent customs detentions in the electronics, aluminum, and auto-parts sectors reveal a critical blind spot: your Tier-1 vendor might be legally registered in Shenzhen or Ningbo while sourcing raw materials from high-risk or non-compliant Tier-2 and Tier-3 sub-suppliers. This is the same blind spot that makes <a href="/blog/origin-washing-transshipment-risk-china-supply-chain-audit">origin washing and transshipment</a> so dangerous.</p>
      <h2>What Comprehensive Corporate Due Diligence Uncovers</h2>
      <p>A layered China corporate background check goes far beyond basic registration details. First, equity penetration and Ultimate Beneficial Owner (UBO) mapping identify whether your supplier shares ownership with sanctioned or high-risk entities. Second, reviewing customs registration codes and historical trade classifications confirms whether the entity actually exports under its own license. Third, screening official government databases for environmental or labor penalties flags compliance risks before EU CSDDD audits occur. If your supplier claims a large factory but shows a tiny insured workforce, <a href="/blog/social-security-headcount-litmus-test-china-supplier-audit">the social security headcount check</a> will expose the gap.</p>
      <h2>Actionable Takeaway for Importers</h2>
      <p>Before wiring a 30% deposit, map out your supplier's corporate tree. You can run an initial public registry check on <a href="https://www.duediligences.org" target="_blank" rel="noopener noreferrer">ChopCheck (duediligences.org)</a> to verify basic identity and legal standing, then escalate to a custom sub-tier investigation whenever raw material origin is critical. Keep in mind that U.S. and Chinese requirements can pull in opposite directions—<a href="/blog/the-dual-compliance-dilemma">the dual compliance dilemma</a> explains why.</p>
    `,
  },
  {
    slug: 'china-new-company-law-capital-reduction-supplier-risk',
    title: 'The $10M Supplier That Shrunk Overnight: Decoding China’s Capital Reduction Wave',
    description: 'China’s revised Company Law requires shareholders to pay in registered capital within five years, triggering a wave of capital reductions. Learn how to spot distressed suppliers.',
    date: '2026-11-16',
    tags: ['China company credit check', 'China new company law registered capital verification', 'paid-in capital vs subscribed capital China', 'how to check Chinese supplier financial stability'],
    category: 'industry-analysis',
    content: `
      <p>For years, many Chinese trading companies and factories registered inflated capital figures—often 50 million or 100 million RMB—to appear financially powerhouse-strong to overseas buyers. Under China's fully implemented Company Law, shareholders must now fulfill their subscribed capital commitments within five years.</p>
      <h2>Why Suppliers Are Slashing Registered Capital</h2>
      <p>Between 2025 and 2026, official corporate registries recorded a massive surge in capital reduction announcements (减资公告). While legitimate businesses are right-sizing their capital to match actual operational needs, distressed suppliers are using hasty capital reductions—or outright deregistration—to limit shareholder liability ahead of commercial disputes. This is often the financial reality behind a <a href="/blog/psychology-of-fraud-before-wiring-deposit-china">“too good to be true” price</a>.</p>
      <h2>Key Metrics to Verify in a China Credit Report</h2>
      <p>When evaluating a Chinese supplier's financial solvency, never rely on the headline figure printed on an outdated PDF license. Check the latest annual corporate filing to compare subscribed capital (认缴) against actual paid-in capital (实缴). Next, inspect the corporate change log (变更记录): a sudden 90% drop in registered capital paired with a change in the Legal Representative is a major warning sign. Finally, cross-reference capital changes against court enforcement lists (被执行人信息) to ensure the supplier is not stripping assets to evade creditors. For a structured approach, follow <a href="/blog/seven-point-due-diligence-checklist-wiring-funds-china-2026">the 7-point due diligence checklist</a>.</p>
      <h2>Protecting Your Advance Payments</h2>
      <p>Start by checking live registration changes through <a href="https://www.duediligences.org" target="_blank" rel="noopener noreferrer">ChopCheck</a>, and commission a deeper financial risk review before committing large advance deposits to a supplier undergoing sudden structural changes. If the supplier is also facing multiple lawsuits, <a href="/blog/four-litigation-red-flags-chinese-court-records-before-po">the litigation red flags</a> will confirm whether the capital reduction is a prelude to asset stripping.</p>
    `,
  },
  {
    slug: 'shadow-factories-ai-deepfakes-china-b2b-verification',
    title: 'Shadow Factories & AI Deepfakes: How to Spot Fake Manufacturers on Chinese B2B Platforms',
    description: 'Middlemen are now using AI-edited workshop videos and borrowed ISO certificates to pose as direct factories. Learn how data cross-checking and live audits expose them.',
    date: '2026-11-15',
    tags: ['China factory verification', 'how to verify if a Chinese supplier is a factory or trading company', 'live video factory audit China', 'avoid B2B supplier scams in China'],
    category: 'investigation-method',
    content: `
      <p>Sourcing directly from a manufacturer in China saves margin and improves quality control. Knowing this, aggressive middlemen have upgraded their tactics. Today, buyers increasingly encounter "shadow factories"—trading companies using AI-edited drone footage, rented showroom offices, and borrowed ISO certificates to masquerade as large-scale production plants.</p>
      <h2>Why Platform Badges Are Not Enough</h2>
      <p>A "Verified Supplier" badge on a major B2B marketplace confirms that a business entity exists, not that it owns the production lines shown in its promotional video. Many trading companies register in downtown office towers while listing the factory address of an unrelated OEM partner. This is the same pattern that makes <a href="/blog/psychology-of-fraud-before-wiring-deposit-china">refusing a live video walkthrough a behavioral red flag</a>.</p>
      <h2>Four Hard Data Points That Expose Fake Factories</h2>
      <p>Separating genuine manufacturers from trading desks requires combining official records with ground-truth verification. First, inspect the approved Business Scope (经营范围) for explicit terms like "production" (生产) or "manufacturing" (制造). Second, check the mandatory Social Security Headcount (社保参保人数) in the annual report—a claimed 150-worker factory showing 2 insured employees is a trading desk. <a href="/blog/social-security-headcount-litmus-test-china-supplier-audit">The one-minute social security litmus test</a> explains how to read this number. Third, verify environmental impact permits required for real machinery. Fourth, conduct an unscripted live video walkthrough where an auditor inspects raw material batch numbers and machinery nameplates in real time.</p>
      <h2>Verify Before You Wire</h2>
      <p>Use <a href="https://www.duediligences.org" target="_blank" rel="noopener noreferrer">ChopCheck (duediligences.org)</a> to confirm business scope and registration basics first, then follow up with a targeted live video audit before releasing production funds. If you are unsure whether a desk check or a video audit is appropriate for your order size, <a href="/blog/desk-check-vs-on-site-video-audit-china-supplier-vetting">this comparison</a> will help you decide.</p>
    `,
  },
  {
    slug: 'navigating-china-data-compliance-legal-osint-due-diligence',
    title: 'KYC in China & Data Compliance: What Corporate Information Can Buyers Legally Verify?',
    description: 'With stricter data security rules in China, overseas companies must ensure their supplier background checks rely strictly on lawful, official public records.',
    date: '2026-11-14',
    tags: ['KYC in China', 'legal business verification in China', 'China enterprise credit information lookup', 'KYB compliance for Chinese suppliers'],
    category: 'investigation-method',
    content: `
      <p>As China strengthens its Data Security Law and cross-border data transfer rules, international risk and compliance teams often ask whether conducting KYC in China or running background checks on local suppliers is still legal and safe. The answer is yes—provided your corporate due diligence relies strictly on lawful, authoritative public records rather than gray-market data brokers. For a deeper look at where public data stops and custom investigation begins, read <a href="/blog/why-me-boundary-of-public-data">the boundary of public data</a>.</p>
      <h2>Understanding the Compliance Boundary</h2>
      <p>Sensitive sectors such as defense, critical minerals, and advanced semiconductors face restricted public disclosures. However, for standard commercial Know Your Business (KYB) vetting across consumer goods, electronics, textiles, and general machinery, China maintains a highly structured public corporate registry system.</p>
      <h2>Core Legal Data Dimensions for Buyer Due Diligence</h2>
      <p>A compliant China enterprise investigation synthesizes structured records from official portals. These include SAMR registration data (legal status, establishment date, unified social credit code, and shareholders), public court judgments (裁判文书) revealing contract breaches or unpaid supplier lawsuits, tax and customs credit ratings, and intellectual property registries at CNIPA to confirm your OEM supplier actually owns the patents or trademarks they claim. If you want a ready-made sequence of checks, use <a href="/blog/seven-point-due-diligence-checklist-wiring-funds-china-2026">the 7-point due diligence checklist</a>.</p>
      <h2>Structured Local Expertise Matters</h2>
      <p>Tools like <a href="https://www.duediligences.org" target="_blank" rel="noopener noreferrer">ChopCheck</a> aggregate compliant public registry signals in seconds, while custom investigations interpret nuanced legal and operational context without crossing regulatory boundaries.</p>
    `,
  },
  {
    slug: 'social-security-headcount-litmus-test-china-supplier-audit',
    title: 'The 1-Minute Litmus Test: How Social Security Headcount Exposes Shell Companies in China',
    description: 'Marketing brochures lie, but mandatory government social security filings rarely do. Learn how one line item in a Chinese company’s annual report reveals its true scale.',
    date: '2026-11-13',
    tags: ['Chinese supplier verification', 'check Chinese company employee count', 'how to spot shell companies in China', 'China annual corporate report due diligence'],
    category: 'investigation-method',
    content: `
      <p>When vetting a prospective supplier in China, sales representatives routinely send glossy PDF presentations boasting "200+ skilled technicians" and "15,000 square meters of workshop space." Yet when quality problems arise, buyers often discover the company is actually a three-person apartment operation. This is one of the core tricks behind <a href="/blog/shadow-factories-ai-deepfakes-china-b2b-verification">shadow factories and AI deepfakes</a>.</p>
      <h2>Why Social Security Data Is Difficult to Fake</h2>
      <p>In China, every legally registered enterprise must file an Annual Report (企业年报) with the State Administration for Market Regulation (SAMR). Unless a company explicitly opts to conceal the figure, this report discloses the exact number of employees for whom the company pays mandatory social insurance (城镇职工基本养老保险人数).</p>
      <h2>Interpreting the Numbers Correctly</h2>
      <p>Analyzing the social security headcount provides immediate clarity during initial screening. A count of 0 to 5 employees almost certainly indicates a small trading company, export agent, or newly formed shell entity. A figure between 10 and 30 typically reflects a small assembly workshop or mid-sized trading firm, whereas 50 or more insured staff indicates an established operational footprint with formal HR compliance. If a supplier sets their headcount to "Not Disclosed" (不公示), treat it as a prompt for deeper verification.</p>
      <h2>Context Is Everything</h2>
      <p>Because some legitimate factories use seasonal workers or dispatch agencies, social security data works best when paired with a basic registry lookup on <a href="https://www.duediligences.org" target="_blank" rel="noopener noreferrer">ChopCheck</a> and an on-site visual verification. For the full set of checks before payment, see <a href="/blog/what-to-check-before-wiring-deposit-china-supplier">what to check before wiring a deposit</a>.</p>
    `,
  },
  {
    slug: 'four-litigation-red-flags-chinese-court-records-before-po',
    title: 'Before You Sign the PO: 4 Litigation Red Flags in Chinese Court Records',
    description: 'A supplier facing domestic lawsuits from raw material vendors or banks may use your deposit to pay off old debts. Here is what to look for in Chinese judicial records.',
    date: '2026-11-12',
    tags: ['China company litigation check', 'check Chinese supplier court records', 'China dishonest judgment debtor list', 'supplier contract dispute history China'],
    category: 'practical-guide',
    content: `
      <p>One of the biggest financial risks in cross-border sourcing is not poor product quality—it is supplier insolvency. If your Chinese vendor is drowning in domestic debt, your 30% advance deposit can be immediately frozen by local courts or diverted to pay off angry local creditors instead of buying raw materials for your order.</p>
      <h2>Checking Judicial Health Before Paying</h2>
      <p>Before releasing funds, a thorough China corporate due diligence check screens both the target entity and its Legal Representative across national judicial databases. For the broader payment checklist, start with <a href="/blog/what-to-check-before-wiring-deposit-china-supplier">what to check before wiring a deposit to a Chinese supplier</a>. Then look out for four critical red flags that signal imminent operational breakdown.</p>
      <h2>The Four Warning Signs</h2>
      <p>First, check if the company or founder appears on the Supreme People's Court Dishonest Judgment Debtor list (失信被执行人), meaning they have willfully defaulted on court-ordered payments. Second, look for High-Consumption Restriction Orders (限制高消费), which legally bar the Legal Representative from booking flights or high-speed trains due to unpaid judgments. Third, review frequent supply chain lawsuits (买卖合同纠纷) filed by local material vendors, which prove broken cash flow. Fourth, watch for Frozen Equity orders (股权冻结) that can paralyze corporate control overnight. If the supplier later tries to deregister and reopen under a new name, see <a href="/blog/golden-cicada-trick-china-supplier-deregistration-debt-evasion">the “golden cicada” deregistration trick</a>.</p>
      <h2>Protecting Your Purchase Order</h2>
      <p>Financial distress leaves a clear digital trail long before a factory closes. Screen public risk signals via <a href="https://www.duediligences.org" target="_blank" rel="noopener noreferrer">ChopCheck (duediligences.org)</a> before signing your next Purchase Order.</p>
    `,
  },
  {
    slug: 'golden-cicada-trick-china-supplier-deregistration-debt-evasion',
    title: 'The “Golden Cicada” Trick: How Bad Suppliers Use Deregistration to Escape Quality Claims',
    description: 'Some dishonest exporters dissolve their old company after shipping defective goods and reopen under a nearly identical name. Learn how to trace affiliated entities.',
    date: '2026-11-11',
    tags: ['China supplier background check', 'Chinese supplier changed company name risk', 'affiliated companies check China', 'supplier quality dispute protection China'],
    category: 'investigation-method',
    content: `
      <p>In Chinese business strategy, there is a classic stratagem known as "Jin Chan Tuo Qiao" (金蝉脱壳)—shedding one's shell like a cicada. In cross-border trade, unscrupulous suppliers use a modern version of this tactic to evade warranty claims, chargebacks, or defective product liabilities.</p>
      <h2>How the Shell Game Works</h2>
      <p>Imagine ordering $80,000 worth of machinery. The goods arrive defective, and you demand a refund under your contract. Suddenly, the supplier informs you that "Company A" has entered simplified deregistration (简易注销), while their sales team continues emailing you from the exact same office under "Company B." Because your contract was signed with Company A, enforcing your claim becomes a legal dead end.</p>
      <h2>How Corporate Genealogy Mapping Stops It</h2>
      <p>A thorough due diligence investigation looks beyond the single company name printed on your Proforma Invoice. We examine whether the Legal Representative or majority shareholders have a pattern of opening and dissolving entities every two to three years. By mapping shared phone numbers, registered addresses, email domains, and key personnel, we uncover sister companies operating under the same roof—and flag sudden Legal Representative replacements made right after commercial disputes. Before this happens, <a href="/blog/four-litigation-red-flags-chinese-court-records-before-po">the four litigation red flags</a> often appear in court records months earlier.</p>
      <h2>Smart Contracting Tip</h2>
      <p>Always verify through <a href="https://www.duediligences.org" target="_blank" rel="noopener noreferrer">ChopCheck</a> that the entity on your contract and bank beneficiary details matches the active, asset-holding company. When the ownership structure is layered, <a href="/blog/why-me-boundary-of-public-data">a custom investigation</a> is the only way to see the full picture.</p>
    `,
  },
  {
    slug: 'origin-washing-transshipment-risk-china-supply-chain-audit',
    title: 'Origin Washing & Transshipment: How Due Diligence Protects You from Tariff Penalties',
    description: 'With steep tariffs on Chinese imports, some suppliers offer Southeast Asian origin workarounds that expose importers to customs fines. Verify true manufacturing capacity first.',
    date: '2026-11-10',
    tags: ['supply chain due diligence China', 'prevent illegal transshipment China suppliers', 'country of origin verification audit China', 'customs tariff compliance check China'],
    category: 'industry-analysis',
    content: `
      <p>To bypass steep U.S. and EU import tariffs, some suppliers pitch an enticing shortcut to overseas buyers: routing Chinese-made goods through Vietnam, Malaysia, or Thailand to obtain a local Certificate of Origin without performing substantial transformation.</p>
      <h2>The Severe Cost of Illegal Transshipment</h2>
      <p>Customs authorities in North America and Europe have deployed advanced trade-data analytics to catch "origin washing." If your supplier's overseas entity is merely a warehouse swapping shipping labels, you—as the importer of record—face retroactive punitive duties, seized inventory, and regulatory blacklisting.</p>
      <h2>Verifying True Manufacturing Footprint</h2>
      <p>Whether your supplier claims to produce in Mainland China or operates a newly established Southeast Asian branch, corporate due diligence exposes the operational reality. Investigating the Chinese parent company reveals whether they actually invested capital into overseas manufacturing machinery or merely registered a shell trading office abroad. Comparing domestic workforce size and workshop footprint against claimed export volumes also highlights whether finished goods are being covertly sourced elsewhere. This is the same sub-tier visibility problem described in <a href="/blog/beyond-tier-1-uflpa-csddd-china-supplier-due-diligence">beyond Tier-1 due diligence</a>.</p>
      <h2>Build a Defensible Compliance Trail</h2>
      <p>Documented corporate verification via <a href="https://www.duediligences.org" target="_blank" rel="noopener noreferrer">ChopCheck</a> paired with custom supply chain mapping proves to customs regulators that you exercised reasonable care. If your supply chain spans both U.S. and Chinese regulatory regimes, <a href="/blog/the-dual-compliance-dilemma">the dual compliance dilemma</a> explains where the conflicts lie.</p>
    `,
  },
  {
    slug: 'desk-check-vs-on-site-video-audit-china-supplier-vetting',
    title: 'Desk Check vs. On-Site Video Audit: Choosing the Right Verification for Your Order Size',
    description: 'Not every supplier needs a three-day engineering audit, and not every order is safe with a basic license check. Match your due diligence depth to your transaction risk.',
    date: '2026-11-09',
    tags: ['China supplier audit', 'remote corporate background check China', 'on-site factory inspection vs due diligence', 'how to vet Chinese suppliers cost effectively'],
    category: 'practical-guide',
    content: `
      <p>International buyers often fall into two extremes when vetting Chinese suppliers: either they spend nothing and trust a scanned business license, or they overspend thousands of dollars flying inspectors out for a small trial order. Effective risk management means matching your verification depth to your financial exposure.</p>
      <h2>Layer 1: Official Public Registry Check (Initial Vetting)</h2>
      <p>Before sending sample fees or signing NDAs, start with an automated registry check. Ideal for orders under $15,000 and initial shortlisting, a fast lookup on <a href="https://www.duediligences.org" target="_blank" rel="noopener noreferrer">ChopCheck (duediligences.org)</a> confirms legal status, registration details, shareholder structure, and public risk signals in seconds. This is the baseline layer in <a href="/blog/seven-point-due-diligence-checklist-wiring-funds-china-2026">the 7-point due diligence checklist</a>.</p>
      <h2>Layer 2: Custom Investigation & Live Video Audit (First Production Runs)</h2>
      <p>When placing a $15,000 to $100,000 production order, combine deep registry analysis with real-time visual proof. A custom investigation examines affiliated entities and hidden litigation, while an unscripted live video walkthrough verifies active production lines, raw material stock, and machinery nameplates. If the supplier resists the video walkthrough, treat it as <a href="/blog/psychology-of-fraud-before-wiring-deposit-china">a behavioral red flag</a>.</p>
      <h2>Layer 3: Comprehensive On-Site Audit (Major Contracts)</h2>
      <p>For contracts exceeding $100,000 or strict regulatory industries like medical devices and automotive components, deploy an on-site specialist to audit quality systems and sub-tier documentation. Filtering out high-risk entities at Layer 1 ensures you spend your audit budget only on verified manufacturers. Before committing to the deepest layer, <a href="/blog/china-new-company-law-capital-reduction-supplier-risk">check for recent capital reductions</a>—a supplier shedding capital is not worth a three-day audit.</p>
    `,
  },
  {
    slug: 'seven-point-due-diligence-checklist-wiring-funds-china-2026',
    title: 'The 7-Point Due Diligence Checklist Every Buyer Needs Before Wiring Funds to China',
    description: 'Keep this 7-point verification checklist on your desk before releasing any wire transfer to a new Chinese supplier to eliminate fraud and supply chain surprises.',
    date: '2026-11-08',
    tags: ['China due diligence checklist', 'verify Chinese supplier bank account name', 'how to check Chinese business license authenticity', 'international buyer guide to China supplier vetting'],
    category: 'practical-guide',
    content: `
      <p>In international trade, once a wire transfer leaves your bank account, recovering funds from a fraudulent or insolvent overseas supplier is notoriously difficult. Before releasing your next deposit, run every new Chinese supplier through this essential 7-point due diligence checklist. For the behavioral side of the same decision, read <a href="/blog/psychology-of-fraud-before-wiring-deposit-china">the psychology of a wire transfer</a>.</p>
      <h2>1. Confirm Active Legal Status and Beneficiary Match</h2>
      <p>Verify via official records that the company's status is active (存续 or 在业)—never revoked (吊销) or cancelled (注销). At the same time, ensure the English beneficiary name on your wire instructions matches the exact pinyin translation of the Chinese company name on its Business License. Never wire funds to a personal account or an unverified offshore entity. <a href="/blog/what-to-check-before-wiring-deposit-china-supplier">The detailed wire-transfer checklist</a> expands on each step.</p>
      <h2>2. Check Paid-In Capital, Business Scope, and Headcount</h2>
      <p>Compare subscribed capital against actual paid-in capital, verify that the Business Scope explicitly authorizes manufacturing if you expect factory pricing, and check the annual report's social security headcount to confirm real operational scale. <a href="/blog/social-security-headcount-litmus-test-china-supplier-audit">The social security headcount test</a> explains how to read the number correctly.</p>
      <h2>3. Screen Court Blacklists, Chop Authenticity, and Live Operations</h2>
      <p>Screen both the company and its Legal Representative for Dishonest Judgment Debtor listings (失信被执行人). Confirm that your contract is stamped with the official round red Company Chop (公章) displaying the 18-digit Unified Social Credit Code, and insist on a live video walkthrough for first-time bulk orders. For a full breakdown of judicial warning signs, see <a href="/blog/four-litigation-red-flags-chinese-court-records-before-po">the four litigation red flags</a>; for fake factory tactics, read <a href="/blog/shadow-factories-ai-deepfakes-china-b2b-verification">shadow factories and AI deepfakes</a>.</p>
      <h2>Start With a Fast Baseline Check</h2>
      <p>You can verify basic identity, legal status, and public risk signals in seconds on <a href="https://www.duediligences.org" target="_blank" rel="noopener noreferrer">ChopCheck (duediligences.org)</a>, or reach out for a custom investigation when your transaction demands deeper judgment. If you are unsure which layer you need, <a href="/blog/desk-check-vs-on-site-video-audit-china-supplier-vetting">this guide to desk checks vs on-site audits</a> will help you match depth to risk.</p>
    `,
  },
  {
    slug: 'why-me-boundary-of-public-data',
    title: 'Why Me — The Boundary of Public Data, and Judgment Beyond It',
    description: 'Understanding the limits of public registry data and when you need a custom China due diligence investigation.',
    date: '2026-11-05',
    tags: ['China business background check', 'ChopCheck China company search', 'custom China due diligence investigation', 'public registry data limitation China'],
    category: 'investigation-method',
    content: `
      <p>If you have read the previous four articles, you probably understand one thing: after August 2026, Chinese supplier due diligence is no longer as simple as "find an agency to check it out." It has become work that requires distinguishing layers, understanding boundaries, and knowing what can and cannot be done.</p>
      <p>My work is built on a simple recognition: <strong>public data can answer many questions, but not all of them.</strong></p>
      <p>ChopCheck (<a href="https://www.duediligences.org" target="_blank" rel="noopener noreferrer">duediligences.org</a>) handles the first layer. You enter a company name, an English keyword, or a Unified Social Credit Code. The system cross-checks public Chinese business registry data to confirm legal status, registration details, and ownership structure, screens for publicly reported legal disputes and operational abnormalities, and returns basic credit information. Three things: identity, risk signals, basic business information. Three free lookups a week, no account required. If you want the exact sequence of what to check, use <a href="/blog/seven-point-due-diligence-checklist-wiring-funds-china-2026">the 7-point due diligence checklist</a>.</p>
      <p>The limitations of this layer are obvious. Public registry data will not tell you a factory’s actual production capacity, whether the ultimate controller has hidden related-party transactions through multi-layered offshore structures, or what the relationship is among three companies sharing one registered address. It can only tell you whether the company legally exists under the name you see, and whether there are obvious red flags in its public record.</p>
      <p>The second layer is a custom investigation. Its starting point is not a database; it is your specific question. Are you worried the counterparty is a shell company? Does your transaction involve an ownership structure you do not fully understand? Do the "factory photos" you received match the address and business scope in the registration information? A custom investigation works from public information and non-sensitive channels, within compliance boundaries, to assemble a picture usable for commercial judgment. It is not a master key, but it is far more reliable than spending two hours on Google yourself and deciding on gut feeling. For a practical framework on choosing between layers, see <a href="/blog/desk-check-vs-on-site-video-audit-china-supplier-vetting">desk check vs on-site video audit</a>.</p>
      <p>I wrote these five articles not to tell you that Chinese suppliers are dangerous. The vast majority are normal commercial entities. But "the vast majority" is not "all," and one wrong deposit payment is enough to turn a business deal into a nightmare. Spending fifteen minutes checking public data before wiring money—or spending a little more on a custom check when the transaction structure is complex—is the cheapest risk management you can do.</p>
      <p>Start at <a href="https://www.duediligences.org" target="_blank" rel="noopener noreferrer">duediligences.org</a>. If what you need goes beyond public data, you know where to find me.</p>
    `,
  },
  {
    slug: 'the-dual-compliance-dilemma',
    title: 'The Dual Compliance Dilemma',
    description: 'Navigating the conflict between US UFLPA requirements and China blocking statutes when conducting supply chain due diligence.',
    date: '2026-11-04',
    tags: ['China US due diligence conflict', 'compliance conflict supply chain China', 'UFLPA China blocking statute', 'dual compliance China due diligence'],
    category: 'industry-analysis',
    content: `
      <p>A fact often overlooked in most discussions is this: after the August countermeasures and Decree 834 are layered together, Western importers no longer face a "can I investigate" question. They face a "two legal systems are asking you to do opposite things" question.</p>
      <p>The U.S. side is clear: if you want to exclude risks related to Xinjiang supply chains, CBP expects you to provide detailed tracing evidence. The UFLPA Entity List reached 187 entities after adding 43 Chinese entities on July 31, 2026. The EU’s CSDDD and supply chain due diligence rules in Germany and France similarly require substantive review of supply chains.</p>
      <p>China’s rules point in another direction. Article 13 of Decree 834 brings domestic supply chain information collection under regulation. Article 15 allows investigations and countermeasures against foreign entities that "violate normal market trading principles" or "cause or threaten to cause substantial damage to China’s supply chain security." Decree 835 further establishes a blocking mechanism against improper extraterritorial jurisdiction measures by foreign countries; Chinese companies and individuals may, in certain circumstances, be prohibited from complying with foreign legal requirements. For a closer reading of what Decree 834 actually says, see <a href="/blog/what-order-834-actually-prohibits">what Order 834 actually prohibits</a>.</p>
      <h2>What does this mean for an ordinary importer?</h2>
      <p>If you terminate a contract with a Chinese supplier because of U.S. compliance requirements, and that termination is deemed to be based on foreign sanctions rather than commercial reasons, you may face countermeasure risk on the Chinese side. If you stop providing complete tracing information to U.S. Customs to avoid Chinese risk, you may face CBP detention.</p>
      <p>This is not a black-and-white choice. Law firm recommendations focus on several directions: revise supplier contracts to clarify that "cooperating with due diligence does not require the supplier to violate Chinese law"; conduct compliance reviews before data leaves China; and keep contemporaneous records of commercial decisions to demonstrate that termination or adjustment was based on genuine commercial reasons such as cost, quality, or supply chain resilience. For the practical alternatives that remain available, read <a href="/blog/three-things-western-buyers-can-still-do">three things Western buyers can still do</a>.</p>
      <p>ChopCheck does not resolve legal conflicts, but it provides a low-risk factual foundation at the starting point of the conflict: before investing complex compliance resources, first confirm that you are dealing with a genuinely existing, normally operating company. Many transactions should be rejected at the first step and never need to reach the dilemma.</p>
      <p>Start with a standard lookup at <a href="https://www.duediligences.org" target="_blank" rel="noopener noreferrer">duediligences.org</a>. If the situation is already complex, a custom investigation is the next step.</p>
    `,
  },
  {
    slug: 'three-things-western-buyers-can-still-do',
    title: 'Three Things Western Buyers Can Still Do',
    description: 'How to verify Chinese supplier compliance and build alternative verification workflows after recent sanctions and regulatory changes.',
    date: '2026-11-03',
    tags: ['verify Chinese supplier compliance', 'alternative supplier verification after China sanctions', 'public registry check China company', 'due diligence without US auditors China'],
    category: 'practical-guide',
    content: `
      <p>If you are a Western buyer preparing to wire a deposit to a Chinese supplier, your operational checklist needs updating after August 2026. Here are three things that remain effective and risk-controlled. If you have not yet read the underlying legal conflict, start with <a href="/blog/the-dual-compliance-dilemma">the dual compliance dilemma</a>.</p>
      <h2>First: Make public registry verification your default first step.</h2>
      <p>China has a unified social credit code system. A company’s registration status, registered capital, establishment date, business scope, and shareholder information can all be queried through public channels. This step does not depend on any sanctioned U.S. entity and does not involve sensitive cross-border data transfer. Its value lies in filtering out the most basic risks: whether the company exists, whether it is operating, whether registered capital is subscribed or paid-in, and whether the registered address matches the claimed factory address. A "manufacturer" registered in a residential apartment building will be exposed at the public data level.</p>
      <h2>Second: Separate "information collection" from "evidence building."</h2>
      <p>If your goal is to meet UFLPA or other compliance requirements, the type of evidence you need may be entirely different from "understanding your counterparty." The former often involves supply chain tracing and labor audits; the latter only requires confirming corporate identity and basic risk indicators. The August countermeasures strike the part of the former that relies on cooperation within China. Treat these two objectives separately: use public data to address counterparty risk, and use compliant channels (including solutions designed by licensed Chinese lawyers) to handle regulatory compliance evidence. The legal basis for this separation is explained in <a href="/blog/what-order-834-actually-prohibits">what Order 834 actually prohibits</a>.</p>
      <h2>Third: Re-examine your existing due diligence vendor list.</h2>
      <p>If the audit or certification firm you use appears on the MOFCOM countermeasure list, or if its Chinese partners may face restrictions due to cooperation with listed entities, you need to build alternatives. Legal 500 analysis recommends that importers "inventory which tracing, audit, and certification providers are involved in UFLPA documentation, confirm with each how the order affects their work involving Chinese parties, and build redundancy before the next detention occurs."</p>
      <p>ChopCheck’s positioning sits precisely in this gap: standard verification covers the first item, custom investigations help clients make judgments on the third item, and the compliance architecture for the second item needs to be developed in collaboration with qualified Chinese legal counsel.</p>
      <p>A quick starting point for the first item is <a href="https://www.duediligences.org" target="_blank" rel="noopener noreferrer">duediligences.org</a>. For the third, send me a message with the company name.</p>
    `,
  },
  {
    slug: 'what-order-834-actually-prohibits',
    title: 'What Order 834 Actually Prohibits (And What It Doesn’t)',
    description: 'Understanding the legal boundaries of supply chain due diligence in China under Decree 834 and how it affects cross-border data transfers.',
    date: '2026-11-02',
    tags: ['China supply chain security regulations', 'Decree 834 due diligence China', 'is supplier audit legal in China', 'China cross-border data transfer due diligence'],
    category: 'industry-analysis',
    content: `
      <p>Before discussing the August countermeasures, you must understand an earlier rule. On April 7, 2026, China’s State Council Decree No. 834, <em>Regulations on the Security of Industrial and Supply Chains</em>, took effect. Article 13 is widely interpreted as "restricting supply chain due diligence," but the accurate description is this: it does not create a new prohibitive norm. Instead, it connects supply chain information collection activities to China’s existing data security and national security regulatory framework.</p>
      <p>In other words, <strong>legal due diligence in China has always been permitted</strong>. Illegal information collection—involving state secrets, important data, or unauthorized cross-border transfer of personal information—was also illegal before Decree 834. What Decree 834 did was explicitly bring the scenario of "supply chain due diligence" into the existing regulatory scope, giving enforcement a clearer basis.</p>
      <h2>What does this mean for you?</h2>
      <p>If you are verifying corporate registration information through public channels, the risk is extremely low. If you ask a Chinese supplier to fill out a questionnaire containing detailed employee lists, production formulas, or customer information, and transmit the raw data back to the U.S., you need to pay attention to two things: first, whether this data constitutes "important data" or involves cross-border personal information; second, whether the supplier has the right to provide this information.</p>
      <p>A frequently cited practical recommendation is this: conduct a compliance review before the data leaves China. The review covers whether state secrets, important data, or personal information are involved, and whether the recipient is on a countermeasure list or malicious entity list. This sounds cumbersome, but it distinguishes between "usable due diligence" and "due diligence that gets you into trouble." For the broader conflict this creates, see <a href="/blog/the-dual-compliance-dilemma">the dual compliance dilemma</a>. For what you can do about it operationally, read <a href="/blog/three-things-western-buyers-can-still-do">three things Western buyers can still do</a>.</p>
      <p>ChopCheck’s standard service is safe precisely because it stays at the level of public registry data and does not trigger the complex compliance issues of cross-border data transfer. The value of a custom investigation lies in knowing where the boundaries are—and how to obtain enough information within those boundaries to make a commercial judgment.</p>
      <p>For a standard public registry check, start at <a href="https://www.duediligences.org" target="_blank" rel="noopener noreferrer">duediligences.org</a>. For boundary-sensitive situations, reach out directly.</p>
    `,
  },
  {
    slug: 'china-due-diligence-sanctions-what-now',
    title: 'The Sanctions Happened. Now What?',
    description: 'On August 5, 2026, China’s MOFCOM added six U.S. entities to its countermeasure list. What does this mean for Western importers trying to verify Chinese suppliers?',
    date: '2026-11-01',
    tags: ['China due diligence sanctions', 'what happened to US supply chain auditors in China', 'can I still verify Chinese suppliers', 'China MOFCOM countermeasure list 2026'],
    category: 'industry-analysis',
    content: `
      <p>On August 5, 2026, China’s Ministry of Commerce (MOFCOM) issued Order No. 2, adding six U.S. entities to its countermeasure list. The list includes Applied DNA Sciences, Stratum Reservoir, Altana Technologies, Responsible Business Alliance, Verite Group, and Human Rights in China. The measures are straightforward: Chinese organizations and individuals are prohibited from engaging in "relevant transactions, cooperation, and other activities" with these six entities. There is no asset freeze and no travel ban, but the term "relevant transactions" remains undefined.</p>
      <p>What does this mean for Western importers?</p>
      <p>Four of these six entities provide services that, for the past few years, U.S. Customs and Border Protection (CBP) has repeatedly told importers to submit as evidence in UFLPA detention cases: DNA tracing, isotope analysis, supply chain mapping, and labor audits. If you rely on any of them to build your supplier compliance file, your chain of evidence may suddenly be unenforceable on the Chinese side.</p>
      <p>But the more significant signal is not the list itself. In a same-day statement, a MOFCOM spokesperson explicitly linked this countermeasure to the U.S. Department of Homeland Security’s July 31 addition of 43 Chinese entities to the UFLPA Entity List. This is a reciprocal response, and supply chain tracing services happen to be caught in the middle. The legal mechanism behind this is explained in <a href="/blog/what-order-834-actually-prohibits">what Order 834 actually prohibits</a>.</p>
      <h2>So, can you still verify Chinese suppliers?</h2>
      <p>Yes. But the answer to "how" and "who" has changed.</p>
      <p>Public company registry data—registration status, ownership structure, legal representative, whether registered capital is paid-in, and public litigation records—remains accessible and does not depend on any entity on the countermeasure list. ChopCheck’s standard verification is built precisely on this layer of public data. Its limitation is that it cannot see what actually happens inside the factory, but its advantage is that it does not touch the sensitive nerves of Chinese regulators.</p>
      <p>What has genuinely changed is how deep-dive investigations are executed. In the past, you could commission a U.S. firm to conduct a supply chain audit. Now, you need to confirm whether that firm is on the list and whether its Chinese partners can still legally cooperate. If your due diligence plan lacks any China-based compliance perspective, the execution risk after August 2026 needs to be reassessed. For the practical workarounds, read <a href="/blog/three-things-western-buyers-can-still-do">three things Western buyers can still do</a>.</p>
      <p>If you just need a baseline reality check before wiring a deposit, you can run a standard lookup at <a href="https://www.duediligences.org" target="_blank" rel="noopener noreferrer">duediligences.org</a>. If your situation is more complex, that is a conversation for a custom investigation.</p>
    `,
  },
  {
    slug: 'how-to-check-chinese-company-risk',
    title: 'How to Check a Chinese Company’s Risk Before You Pay',
    description: 'A practical guide to reading Chinese company registration data, operating status, and enforcement records before signing a contract.',
    date: '2026-10-14',
    tags: ['due diligence', 'china', 'risk'],
    category: 'practical-guide',
    content: `
      <p>When you're about to sign with a Chinese supplier, the registration record is the first place to look. It tells you whether the company still legally exists, who controls it, and whether it has been penalized. For the full sequence of checks, see <a href="/blog/seven-point-due-diligence-checklist-wiring-funds-china-2026">the 7-point due diligence checklist every buyer needs before wiring funds</a>.</p>
      <h2>Start with operating status</h2>
      <p>A status of 存续 or 在业 means the company is active. 吊销 means its license was revoked. 注销 means it was formally deregistered. Never wire money to a company whose status is anything other than active.</p>
      <h2>Check the registered capital</h2>
      <p>Registered capital is a commitment, not cash in the bank. Paid-in capital is what has actually been deposited. When the two numbers diverge widely, treat the company as thinly capitalized.</p>
      <h2>Read the enforcement records</h2>
      <p>Court enforcement records and dishonest-debtor listings are the strongest red flags. A single active enforcement case can freeze the company's bank accounts without warning. For a step-by-step payment checklist, read <a href="/blog/what-to-check-before-wiring-deposit-china-supplier">what to check before wiring a deposit to a supplier in China</a>.</p>
    `,
  }
];