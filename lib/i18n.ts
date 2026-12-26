export type Locale = 'en' | 'de';

export const copy = {
  en: {
    homePath: '/',
    tagline: 'Verify the company before you wire the deposit.',
    blog: 'Blog',
    heroTitle: 'Search a company name. See what\u2019s behind the chop.',
    heroIntro:
      'Verify Chinese suppliers before you wire the deposit. We cross-check publicly available Chinese business registry data to confirm:',
    f1Title: 'Company Identity',
    f1Desc: 'Check legal status, registration details, and ownership.',
    f2Title: 'Risk Indicators',
    f2Desc:
      'Screen for publicly reported legal disputes, operational abnormalities, and regulatory notices.',
    f3Title: 'Basic Business Information',
    f3Desc: 'Review publicly available registration and credit information.',
    searchHint1:
      'Search by English keyword, Chinese keyword, or Unified Social Credit Code.',
    searchHint2Prefix: 'Try a sample search like ',
    sampleKeyword: 'zijing',
    searchHint2Mid: ' and get ',
    freeQuota: '3 free lookups a week',
    searchHint2Suffix: '. No account needed.',
    guidesTitle: 'Latest Guides & Investigations',
    guidesSubtitle:
      'Practical due diligence checklists, verification methods, and China supply chain risk analysis.',
    categories: {
      'practical-guide': 'Practical Guide',
      'investigation-method': 'Investigation Method',
      'industry-analysis': 'Industry Analysis',
    },
    noPosts: 'No posts in this category yet.',
    searchingTitle: 'Searching Registry...',
    searchingDesc:
      'We are cross-checking public databases. This usually takes 30-60 seconds. Please do not close this page.',
    footerDesc:
      'Professional cross-border due diligence. Verify Chinese companies before you wire the deposit.',
    legal: 'Legal',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    refund: 'Refund Policy',
    support: 'Support',
    contact: 'Contact Us',
    emailSupport: 'Email Support',
    paymentsBy: 'Payments processed securely by',
    rights: 'All rights reserved.',
    toastUnlocked: 'Report unlocked successfully!',
    toastPaymentOk: 'Payment successful! Verifying...',
    toastAlready: 'This report is already unlocked or being verified.',
    errSearch: '查询失败,请稍后重试',
    errNetwork: '网络请求失败,请检查连接后重试',
  },
  de: {
    homePath: '/de',
    tagline: 'Pr\u00fcfen Sie das Unternehmen, bevor Sie die Anzahlung \u00fcberweisen.',
    blog: 'Blog',
    heroTitle: 'Firmennamen suchen. Sehen, was hinter dem Stempel steckt.',
    heroIntro:
      'Pr\u00fcfen Sie chinesische Lieferanten vor der Anzahlung. Wir gleichen \u00f6ffentliche Handelsregisterdaten ab, um Folgendes zu pr\u00fcfen:',
    f1Title: 'Unternehmensidentit\u00e4t',
    f1Desc: 'Rechtsstatus, Registrierungsdetails und Eigentumsverh\u00e4ltnisse pr\u00fcfen.',
    f2Title: 'Risikoindikatoren',
    f2Desc:
      'Rechtsstreitigkeiten, operative Auff\u00e4lligkeiten und beh\u00f6rdliche Hinweise sichten.',
    f3Title: 'Basisinformationen',
    f3Desc: 'Registrierungs- und Kreditdaten aus \u00f6ffentlichen Quellen einsehen.',
    searchHint1:
      'Suche nach englischem oder chinesischem Begriff bzw. Unified Social Credit Code.',
    searchHint2Prefix: 'Testen Sie z. B. ',
    sampleKeyword: 'zijing',
    searchHint2Mid: ' und erhalten Sie ',
    freeQuota: '3 kostenlose Abfragen pro Woche',
    searchHint2Suffix: '. Kein Konto erforderlich.',
    guidesTitle: 'Aktuelle Leitf\u00e4den & Analysen',
    guidesSubtitle:
      'Checklisten f\u00fcr die Due Diligence, Pr\u00fcfmethoden und Risikoanalysen zur Lieferkette in China.',
    categories: {
      'practical-guide': 'Praxisleitfaden',
      'investigation-method': 'Pr\u00fcfmethodik',
      'industry-analysis': 'Branchenanalyse',
    },
    noPosts: 'In dieser Kategorie gibt es noch keine Beitr\u00e4ge.',
    searchingTitle: 'Register wird durchsucht...',
    searchingDesc:
      'Wir gleichen \u00f6ffentliche Datenbanken ab. Das dauert meist 30\u201360 Sekunden. Bitte schlie\u00dfen Sie diese Seite nicht.',
    footerDesc:
      'Professionelle Due Diligence im Chinagesch\u00e4ft. Pr\u00fcfen Sie Lieferanten vor der Anzahlung.',
    legal: 'Rechtliches',
    privacy: 'Datenschutz',
    terms: 'Nutzungsbedingungen',
    refund: 'Widerruf & Erstattung',
    support: 'Support',
    contact: 'Kontakt',
    emailSupport: 'E-Mail-Support',
    paymentsBy: 'Zahlungsabwicklung \u00fcber',
    rights: 'Alle Rechte vorbehalten.',
    toastUnlocked: 'Bericht erfolgreich freigeschaltet!',
    toastPaymentOk: 'Zahlung erfolgreich! Wird gepr\u00fcft...',
    toastAlready: 'Dieser Bericht ist bereits freigeschaltet oder wird gepr\u00fcft.',
    errSearch: 'Suche fehlgeschlagen, bitte sp\u00e4ter erneut versuchen.',
    errNetwork: 'Netzwerkfehler, bitte Verbindung pr\u00fcfen.',
  },
} as const;