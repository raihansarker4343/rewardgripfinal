export interface TermsClause {
  id: string;
  text: string;
}

export interface TermsSection {
  number: string;
  slug: string;
  title: string;
  clauses: TermsClause[];
}

export const TERMS_LAST_UPDATED = "November 29, 2026";

export const TERMS_SECTIONS: TermsSection[] = [
  {
    number: "01",
    slug: "general",
    title: "General",
    clauses: [
      {
        id: "1.1",
        text: "The website rewardgrip.com (the \"Site\" or \"Platform\") is operated by RewardGrip Rewards Studio (\"RewardGrip\", \"Company\", \"we\", \"us\", or \"our\").",
      },
      {
        id: "1.2",
        text: "These Terms of Service (\"Terms\" or \"T&Cs\") govern your access to and use of the Platform, including all surveys, reward programs, referral features, and payout services made available through the Site.",
      },
      {
        id: "1.3",
        text: "By registering an account, accessing, or using the Platform, you confirm that you have read, understood, and agree to be legally bound by: (a) these Terms; (b) our Privacy Policy; and (c) any supplemental guidelines or third-party survey partner terms presented before you begin a specific study.",
      },
      {
        id: "1.4",
        text: "If you do not agree with any part of these Terms, you must immediately stop using the Site and refrain from creating an account.",
      },
    ],
  },
  {
    number: "02",
    slug: "definitions",
    title: "Definitions",
    clauses: [
      {
        id: "2.1",
        text: "\"Account\" means a personal member account duly registered and maintained on RewardGrip.",
      },
      {
        id: "2.2",
        text: "\"Surveys\" and \"Studies\" mean online market research questionnaires, product feedback tasks, and partner research offers surfaced on the Platform.",
      },
      {
        id: "2.3",
        text: "\"Rewards\" mean eligible monetary payouts, gift cards, prepaid virtual cards, or digital transfers credited to your Account upon verified completion of qualifying Surveys.",
      },
      {
        id: "2.4",
        text: "\"Personal Data\" means any information relating to an identified or identifiable individual as described in our Privacy Policy.",
      },
    ],
  },
  {
    number: "03",
    slug: "services",
    title: "Services Available on the Platform",
    clauses: [
      {
        id: "3.1",
        text: "RewardGrip provides a curated market research platform that matches registered members with paid online surveys, displays estimated completion time and reward value upfront, and enables redemption of earned Rewards through supported payout channels.",
      },
      {
        id: "3.2",
        text: "All members are bound by these Terms regardless of whether they access the Platform via desktop browser, mobile browser, or any supported web application.",
      },
    ],
  },
  {
    number: "04",
    slug: "account-eligibility",
    title: "Creating an Account & Eligibility",
    clauses: [
      {
        id: "4.1",
        text: "To participate in Surveys and earn Rewards, you must register an Account using a valid email address and a password of at least six (6) characters, or via a supported OAuth provider (such as Google, Apple, or Facebook).",
      },
      {
        id: "4.2",
        text: "You represent and warrant that: (a) you are of legal age to form a binding contract in your jurisdiction of residence; (b) you are not barred from using online reward services under applicable law; (c) all profile and registration details you provide are truthful, complete, and kept current; (d) you have not previously had a RewardGrip Account permanently terminated for fraud or breach; and (e) you are opening the Account strictly for personal, non-commercial use.",
      },
      {
        id: "4.3",
        text: "Accounts are strictly limited to one (1) Account per person and one (1) Account per household. Creating or operating multiple accounts, sharing accounts, or using automated registration tools will result in immediate forfeiture of Rewards and permanent suspension of all associated accounts.",
      },
      {
        id: "4.4",
        text: "RewardGrip reserves the right to refuse registration or limit access at its sole discretion if information appears inaccurate, incomplete, or inconsistent with these Terms.",
      },
    ],
  },
  {
    number: "05",
    slug: "verification-antifraud",
    title: "Verification Checks & Anti-Fraud Integrity",
    clauses: [
      {
        id: "5.1",
        text: "To protect research quality and prevent automated or fraudulent activity, RewardGrip performs automated and manual integrity checks, including device, network, and behavioral quality screening.",
      },
      {
        id: "5.2",
        text: "We may require proof of identity, age, or phone number verification prior to approving a payout or lifting a temporary account hold. Requested documentation may include a government-issued ID or verification via an approved third-party identity service.",
      },
      {
        id: "5.3",
        text: "Using VPNs, proxies, Tor exit nodes, emulators, bots, or falsified demographic profiles to manipulate survey eligibility or payouts is strictly prohibited and may result in immediate account suspension and Reward forfeiture.",
      },
    ],
  },
  {
    number: "06",
    slug: "surveys-and-rewards",
    title: "Surveys, Matching & Rewards",
    clauses: [
      {
        id: "6.1",
        text: "Displayed payout amounts and completion durations represent estimates based on partner specifications. You are entitled to a Reward only after fully completing a Survey in good faith and receiving verified confirmation from the research partner.",
      },
      {
        id: "6.2",
        text: "Disqualifications, quota-full exits, or quality-control rejections by a research partner do not entitle you to the full Survey Reward, though RewardGrip strives to pre-match studies to minimize mid-survey screen-outs.",
      },
      {
        id: "6.3",
        text: "Any Rewards credited erroneously due to human error, technical malfunction, software bug, or partner reporting defect are void. Members are prohibited from exploiting platform errors, and RewardGrip may reverse or cancel improperly credited balances without prior notice.",
      },
      {
        id: "6.4",
        text: "Earning Rewards on RewardGrip does not grant any equity, ownership, or profit-sharing interest in the Company.",
      },
    ],
  },
  {
    number: "07",
    slug: "redeeming-rewards",
    title: "Redeeming Your Rewards",
    clauses: [
      {
        id: "7.1",
        text: "Verified Rewards may be withdrawn from your Account Cashout page once your balance meets the applicable minimum threshold (starting at $1.00 for eligible gift cards and $5.00 for PayPal and Virtual Visa payouts).",
      },
      {
        id: "7.2",
        text: "Supported redemption channels include PayPal Instant Cash, Direct Bank Transfer (ACH/SEPA), cryptocurrency payouts (such as Binance Pay, Bitcoin, Litecoin, and TRON), Virtual Visa/Mastercard prepaid cards, global gift cards, and charitable donations, subject to regional availability.",
      },
      {
        id: "7.3",
        text: "All earned Rewards must be redeemed within ninety (90) days from the date they are credited. Unredeemed Rewards older than 90 days may expire and be revoked without liability.",
      },
      {
        id: "7.4",
        text: "Digital rewards are delivered electronically to your registered email address or payout destination. Once issued, digital gift cards and completed transfers cannot be returned, reversed, or exchanged for another method. RewardGrip cannot recover rewards lost due to an inaccurate payout address or lost access to your email account.",
      },
    ],
  },
  {
    number: "08",
    slug: "bonuses-and-referrals",
    title: "Promotional Bonuses, Streaks & Referrals",
    clauses: [
      {
        id: "8.1",
        text: "RewardGrip may offer welcome streak boosts, promo codes, level multipliers, or referral bonuses. Specific promotional terms apply to each offer and prevail over general Terms in the event of a conflict.",
      },
      {
        id: "8.2",
        text: "Referral rewards are earned only for genuine new members who register via your unique invite link or code and complete qualifying Surveys. Self-referrals or artificial sign-ups are prohibited and will void all associated bonuses.",
      },
      {
        id: "8.3",
        text: "RewardGrip reserves the right to modify, cap, or discontinue any promotional program at any time without prior notice.",
      },
    ],
  },
  {
    number: "09",
    slug: "taxation",
    title: "Taxation of Earnings",
    clauses: [
      {
        id: "9.1",
        text: "You are solely responsible for determining whether any Rewards or promotional bonuses you receive are subject to income, value-added, or other taxes in your jurisdiction, and for reporting and paying any taxes due.",
      },
      {
        id: "9.2",
        text: "RewardGrip provides no tax advice and bears no liability for your personal tax obligations.",
      },
    ],
  },
  {
    number: "10",
    slug: "warranties-and-conduct",
    title: "Disclaimers & Prohibited Conduct",
    clauses: [
      {
        id: "10.1",
        text: "Your use of the Platform is at your own risk. The Site and all Services are provided on an \"as-is\" and \"as-available\" basis without warranties of any kind, whether express or implied, including uninterrupted availability, error-free operation, or compatibility with third-party wallets.",
      },
      {
        id: "10.2",
        text: "You are solely responsible for maintaining the confidentiality of your login credentials and must notify us immediately at support@rewardgrip.com if you suspect unauthorized access to your Account.",
      },
      {
        id: "10.3",
        text: "You must not: (a) interfere with, disrupt, or attack the Site, servers, or anti-fraud systems; (b) reverse engineer, scrape, copy, or create derivative works from the Platform; (c) sell, rent, lease, or transfer your Account to any third party; or (d) submit hurried, incoherent, or automated survey responses.",
      },
    ],
  },
  {
    number: "11",
    slug: "third-party-services",
    title: "Third-Party Survey Partners & Links",
    clauses: [
      {
        id: "11.1",
        text: "Surveys and external reward offers may be hosted by independent third-party research providers. RewardGrip does not control and is not responsible for the content, privacy practices, or availability of third-party sites.",
      },
      {
        id: "11.2",
        text: "If an optional third-party offer involves a purchase or subscription, you assume full responsibility for reading that provider's terms before participating.",
      },
    ],
  },
  {
    number: "12",
    slug: "termination-inactivity",
    title: "Account Closure, Suspension & Inactivity",
    clauses: [
      {
        id: "12.1",
        text: "You may request voluntary closure or temporary self-exclusion of your Account at any time by contacting support@rewardgrip.com. Once closed, any unredeemed balance or progress may be permanently forfeited.",
      },
      {
        id: "12.2",
        text: "RewardGrip may suspend or permanently terminate your Account without prior notice if we reasonably suspect fraud, multiple accounts, VPN/bot usage, collusion, false identity information, or any breach of these Terms.",
      },
      {
        id: "12.3",
        text: "Accounts with no recorded login activity for two (2) consecutive years may be deemed inactive and closed, resulting in the forfeiture of any remaining Rewards or progress.",
      },
    ],
  },
  {
    number: "13",
    slug: "liability-indemnity",
    title: "Limitation of Liability & Indemnity",
    clauses: [
      {
        id: "13.1",
        text: "To the maximum extent permitted by law, RewardGrip and its affiliates, officers, and employees shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of data, income, cryptocurrency value fluctuations, or third-party wallet failures.",
      },
      {
        id: "13.2",
        text: "Except where prohibited by applicable law (such as cases of gross negligence, fraud, or willful misconduct), RewardGrip's total aggregate liability arising out of or relating to these Terms or your use of the Platform shall not exceed $1,000.00 USD.",
      },
      {
        id: "13.3",
        text: "You agree to indemnify and hold harmless RewardGrip and its personnel from any claims, losses, liabilities, or legal expenses arising from your breach of these Terms, misuse of the Platform, or violation of any third-party rights.",
      },
    ],
  },
  {
    number: "14",
    slug: "intellectual-property",
    title: "Intellectual Property Rights",
    clauses: [
      {
        id: "14.1",
        text: "All trademarks, logos (including RewardGrip and Rewards Studio marks), visual interfaces, graphics, and source code on the Site are owned by or licensed to RewardGrip. You are granted a limited, revocable, non-exclusive, non-transferable license to access the Platform solely for personal use.",
      },
    ],
  },
  {
    number: "15",
    slug: "privacy-amendments-support",
    title: "Privacy, Amendments, Notices & Support",
    clauses: [
      {
        id: "15.1",
        text: "Personal Data is handled in accordance with our Privacy Policy. By using the Platform, you consent to electronic notices sent to your registered email address.",
      },
      {
        id: "15.2",
        text: "RewardGrip may update these Terms from time to time. Updates take effect upon posting to the Site, and we will notify members of material changes. Continued use of the Platform constitutes acceptance of the revised Terms.",
      },
      {
        id: "15.3",
        text: "In the event of any conflict between a translated version of these Terms and the English version, the English language version shall prevail.",
      },
      {
        id: "15.4",
        text: "RewardGrip is not liable for delays or service interruptions caused by events beyond our reasonable control (Force Majeure), including network outages, regulatory orders, or labor/utility disruptions.",
      },
      {
        id: "15.5",
        text: "For inquiries or formal complaints, contact our Member Support team in writing at support@rewardgrip.com. Initial inquiries are answered within seven (7) business days; escalated complaints receive a final response within five (5) business days.",
      },
    ],
  },
  {
    number: "16",
    slug: "general-legal",
    title: "Entire Agreement, Severability & Governing Law",
    clauses: [
      {
        id: "16.1",
        text: "These Terms, together with our Privacy Policy and any applicable promotional rules, constitute the entire agreement between you and RewardGrip regarding the Platform.",
      },
      {
        id: "16.2",
        text: "If any provision of these Terms is held invalid or unenforceable, the remaining provisions shall remain in full force and effect. You may not assign or transfer your rights under these Terms; RewardGrip may assign its rights and obligations without restriction.",
      },
      {
        id: "16.3",
        text: "Nothing in these Terms creates an agency, employment, partnership, or joint venture relationship between you and RewardGrip.",
      },
      {
        id: "16.4",
        text: "These Terms shall be governed by and construed in accordance with the laws of [Applicable Jurisdiction], without regard to conflict-of-law principles.",
      },
    ],
  },
];
