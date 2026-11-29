export interface PrivacyClause {
  id: string;
  text: string;
}

export interface PrivacySection {
  number: string;
  slug: string;
  title: string;
  clauses: PrivacyClause[];
}

export const PRIVACY_LAST_UPDATED = "November 29, 2026";

export const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    number: "01",
    slug: "introduction",
    title: "Introduction",
    clauses: [
      {
        id: "1.1",
        text: "RewardGrip Rewards Studio (\"RewardGrip\", \"Company\", \"we\", \"us\", or \"our\") operates rewardgrip.com (the \"Site\" or \"Platform\") and acts as the data controller for personal information collected through the Platform.",
      },
      {
        id: "1.2",
        text: "This Privacy Policy explains: (a) what Personal Data we collect; (b) how and why we process and store it; (c) when and with whom it may be shared; and (d) your rights regarding your Personal Data.",
      },
      {
        id: "1.3",
        text: "By registering an Account or using the Site and our survey and reward Services, you agree to the practices described in this Privacy Policy and our Terms of Service.",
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
        text: "\"Personal Data\" means any information relating to an identified or identifiable individual (\"you\", \"member\", or \"user\"), such as your name, email address, demographic profile attributes, IP address, or payout details.",
      },
      {
        id: "2.2",
        text: "\"Services\" mean all features offered on RewardGrip, including curated survey matching, member dashboards, referral programs, and cashout/reward redemptions.",
      },
      {
        id: "2.3",
        text: "\"Special Category Data\" means sensitive personal information such as racial or ethnic origin, political opinions, religious beliefs, health data, or biometric identifiers.",
      },
    ],
  },
  {
    number: "03",
    slug: "data-collected",
    title: "The Data We Collect & Process",
    clauses: [
      {
        id: "3.1",
        text: "Account & Contact Data: Email address, display name, password (stored as a cryptographic hash), or OAuth profile identifiers when you sign up with Google, Apple, or Facebook.",
      },
      {
        id: "3.2",
        text: "Profile & Survey Matching Data: Demographic and preference information you voluntarily provide (such as country, language, age bracket, or household interests) used to match you with relevant paid surveys.",
      },
      {
        id: "3.3",
        text: "Technical, Security & Anti-Fraud Data: IP address, browser user agent, device signals, session logs, and network integrity checks used to prevent bots, VPN/proxy abuse, and duplicate household accounts.",
      },
      {
        id: "3.4",
        text: "Payout & Verification Data: Payout destination details (such as PayPal email, bank transfer details, or crypto wallet address) and, where required for compliance or fraud prevention, identity or phone verification records.",
      },
      {
        id: "3.5",
        text: "Attribution & Cookie Data: Where you consent to analytics or marketing cookies, referral codes, campaign identifiers, and onboarding activity.",
      },
      {
        id: "3.6",
        text: "Providing required registration and verification data is a contractual necessity to operate your Account. Choosing not to provide required data may prevent access to Surveys or Cashouts.",
      },
    ],
  },
  {
    number: "04",
    slug: "purposes",
    title: "Why We Collect Your Data",
    clauses: [
      {
        id: "4.1",
        text: "Operate the Platform & Deliver Services: Create your Account, match you with curated surveys, track completion status, credit earnings, and fulfill PayPal, bank, crypto, card, and gift card payouts.",
      },
      {
        id: "4.2",
        text: "Maintain Security & Prevent Fraud: Detect unauthorized access, automated scripts, VPNs/proxies, and multi-account abuse to protect member earnings and research partner data quality.",
      },
      {
        id: "4.3",
        text: "Improve Site Performance: Analyze platform reliability, diagnose technical issues, and enhance user experience.",
      },
      {
        id: "4.4",
        text: "Member Communications: Send essential account, security, and payout notices, as well as optional promotional updates (which you can opt out of anytime via Settings or support@rewardgrip.com).",
      },
      {
        id: "4.5",
        text: "Legal & Tax Compliance: Comply with applicable financial, accounting, anti-money laundering, and regulatory obligations.",
      },
    ],
  },
  {
    number: "05",
    slug: "legal-basis",
    title: "Legal Basis for Processing",
    clauses: [
      {
        id: "5.1",
        text: "Contractual Necessity: Processing Account credentials, survey completions, and payout requests is necessary to perform our agreement with you under the Terms of Service.",
      },
      {
        id: "5.2",
        text: "Legitimate Interests: Processing technical logs, anti-fraud signals, and aggregate analytics to keep the Platform secure, reliable, and fair for all members.",
      },
      {
        id: "5.3",
        text: "Legal Obligation: Retaining financial transaction records and conducting identity/compliance checks where required by law.",
      },
      {
        id: "5.4",
        text: "Consent: Processing optional marketing communications, non-essential cookies, and any Special Category Data you explicitly choose to share.",
      },
    ],
  },
  {
    number: "06",
    slug: "keeping-data-accurate",
    title: "Keeping Your Personal Data Accurate",
    clauses: [
      {
        id: "6.1",
        text: "You are responsible for ensuring that your email address, payout details, and profile information remain accurate and up to date in your Account Settings.",
      },
    ],
  },
  {
    number: "07",
    slug: "disclosure",
    title: "Disclosure of Personal Data",
    clauses: [
      {
        id: "7.1",
        text: "We never sell your personal email address or private credentials to third parties. We share Personal Data strictly on a need-to-know basis with:",
      },
      {
        id: "7.2",
        text: "Service Providers: Cloud hosting and database providers, payment processors, gift card fulfillment partners, identity verification services, analytics providers, and professional advisors bound by confidentiality and data-processing agreements.",
      },
      {
        id: "7.3",
        text: "Survey & Research Partners: Survey responses are anonymized or pseudonymized under member IDs; direct personal identifiers are not disclosed unless you explicitly consent within a specific study.",
      },
      {
        id: "7.4",
        text: "Advertising & Attribution Partners (with Consent): If you accept marketing cookies, limited event and campaign attribution signals may be shared with measurement partners, subject to your ability to withdraw consent anytime.",
      },
      {
        id: "7.5",
        text: "Legal & Corporate Disclosures: Competent courts, regulators, or law enforcement when legally required, or prospective buyers in the event of a merger, acquisition, or asset transfer subject to equivalent safeguards.",
      },
    ],
  },
  {
    number: "08",
    slug: "your-rights",
    title: "Your Privacy Rights",
    clauses: [
      {
        id: "8.1",
        text: "Depending on your jurisdiction (including under GDPR and equivalent privacy laws), you have the right to: (a) be informed about how your data is used; (b) access a copy of your Personal Data; (c) rectify inaccurate data; (d) request erasure of your data; (e) restrict or object to certain processing; (f) receive portable data in a machine-readable format; (g) withdraw consent at any time; and (h) lodge a complaint with your local data protection authority.",
      },
      {
        id: "8.2",
        text: "Self-Service & Requests: You can update preferences in Settings or submit data access, export, or deletion requests by emailing support@rewardgrip.com. Account deletion requests include a 14-day grace period during which signing back in cancels deletion.",
      },
      {
        id: "8.3",
        text: "We respond to verified privacy requests within one (1) month (extendable by up to two additional months for complex requests, with prior notice). Requests are free of charge unless manifestly unfounded or repetitive.",
      },
    ],
  },
  {
    number: "09",
    slug: "third-party-links",
    title: "Third-Party Websites & Survey Links",
    clauses: [
      {
        id: "9.1",
        text: "The Platform may link to external survey host pages or reward partner websites not operated by RewardGrip. This Privacy Policy does not govern third-party sites, and we encourage you to review their privacy policies before submitting information.",
      },
    ],
  },
  {
    number: "10",
    slug: "cookies",
    title: "Cookies & Local Storage",
    clauses: [
      {
        id: "10.1",
        text: "RewardGrip uses essential cookies and browser storage to maintain secure authentication sessions, language preferences, and anti-fraud integrity. Optional analytics or marketing cookies are used only with your consent and can be managed or withdrawn at any time.",
      },
    ],
  },
  {
    number: "11",
    slug: "data-retention",
    title: "Data Retention",
    clauses: [
      {
        id: "11.1",
        text: "We retain Personal Data only as long as necessary for the purposes described in this Policy and to meet legal, accounting, or dispute-resolution requirements.",
      },
      {
        id: "11.2",
        text: "Upon Account deletion, Personal Data is erased except: (a) anonymized financial and payout records required by tax/accounting laws; (b) fraud-prevention signals (IP addresses, device/verification results, and keyed credential hashes) retained for 180 days—or up to 3 years where fraud or abuse was detected—to prevent unauthorized re-registration; and (c) support or legal claim records retained as required by law.",
      },
      {
        id: "11.3",
        text: "Automated system backups remain encrypted and expire automatically on their standard rotation schedule.",
      },
    ],
  },
  {
    number: "12",
    slug: "security",
    title: "Data Security",
    clauses: [
      {
        id: "12.1",
        text: "We protect your data using TLS encryption in transit, encrypted credential storage, firewalls, role-based access controls, and continuous security monitoring.",
      },
      {
        id: "12.2",
        text: "While we apply industry-standard safeguards, no internet transmission or electronic storage system is 100% secure. In the event of a confirmed personal data breach, we will notify affected members and relevant authorities as required by applicable law.",
      },
    ],
  },
  {
    number: "13",
    slug: "international-transfers",
    title: "International Data Transfers",
    clauses: [
      {
        id: "13.1",
        text: "Your Personal Data may be processed by our cloud, verification, or payout partners in countries outside your jurisdiction of residence. Where required, we rely on recognized legal safeguards (such as Standard Contractual Clauses) to ensure an equivalent level of protection.",
      },
    ],
  },
  {
    number: "14",
    slug: "privacy-by-design",
    title: "Privacy by Design & Severability",
    clauses: [
      {
        id: "14.1",
        text: "RewardGrip embeds data minimization and privacy-by-design principles into new features, survey matching workflows, and anti-fraud tooling.",
      },
      {
        id: "14.2",
        text: "If any provision of this Privacy Policy is found invalid or unenforceable, the remaining provisions continue in full force and effect.",
      },
    ],
  },
  {
    number: "15",
    slug: "contact",
    title: "Contact Details",
    clauses: [
      {
        id: "15.1",
        text: "If you have questions about this Privacy Policy, wish to exercise your privacy rights, or need assistance with your Account, contact our Member Support & Privacy Team at support@rewardgrip.com or via the Help center inside your dashboard.",
      },
    ],
  },
  {
    number: "16",
    slug: "updates",
    title: "Updates to This Policy",
    clauses: [
      {
        id: "16.1",
        text: "We may update this Privacy Policy periodically to reflect changes in our Services or legal requirements. Material updates will be posted on this page with a revised \"Last updated\" date and notified via email where appropriate.",
      },
    ],
  },
];
