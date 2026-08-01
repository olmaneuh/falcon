import type {
  FinancialDocument,
  ChatMessage,
  QAResponse,
  IntelligenceBrief,
  DebugData,
} from '@/lib/types';

// ---------------------------------------------------------------------------
// Documents
// ---------------------------------------------------------------------------

export const MOCK_DOCUMENTS: FinancialDocument[] = [
  {
    id: 'doc-001',
    filename: 'GOOG_10K_2024.pdf',
    fileSize: 4_823_040,
    status: 'ready',
    uploadedAt: '2025-04-01T09:00:00.000Z',
  },
  {
    id: 'doc-002',
    filename: 'GOOG_Q1_2025_Earnings.pdf',
    fileSize: 1_245_184,
    status: 'ready',
    uploadedAt: '2025-04-30T14:22:00.000Z',
  },
  {
    id: 'doc-003',
    filename: 'GOOG_Investor_Presentation_2025.pdf',
    fileSize: 2_097_152,
    status: 'ready',
    uploadedAt: '2025-04-30T14:25:00.000Z',
  },
];

// ---------------------------------------------------------------------------
// Q&A — pre-loaded conversation
// ---------------------------------------------------------------------------

export const MOCK_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-001',
    role: 'user',
    content: 'What were the primary drivers of Google Cloud revenue growth in Q1 2025?',
    timestamp: '2025-04-30T15:00:00.000Z',
  },
  {
    id: 'msg-002',
    role: 'assistant',
    content:
      'Google Cloud revenue in Q1 2025 reached $12.26 billion, up 28% year-over-year. The primary drivers were accelerated enterprise adoption of AI infrastructure — including Vertex AI and Google Kubernetes Engine — alongside expanded multi-year commitments from financial services and retail customers. Management specifically called out Gemini model integrations within Workspace and Cloud as a material contributor to net new deal volume.',
    response: {
      answer:
        'Google Cloud revenue in Q1 2025 reached $12.26 billion, up 28% year-over-year. The primary drivers were accelerated enterprise adoption of AI infrastructure — including Vertex AI and Google Kubernetes Engine — alongside expanded multi-year commitments from financial services and retail customers. Management specifically called out Gemini model integrations within Workspace and Cloud as a material contributor to net new deal volume.',
      citations: [
        {
          documentName: 'GOOG_Q1_2025_Earnings.pdf',
          page: 7,
          section: 'Google Cloud Segment Results',
          paragraphQuote:
            'Google Cloud revenues were $12.26 billion for the first quarter of 2025, representing 28% year-over-year growth, driven by broad-based demand for our AI infrastructure, data analytics, and collaboration solutions.',
        },
        {
          documentName: 'GOOG_Investor_Presentation_2025.pdf',
          page: 14,
          section: 'Cloud Growth Drivers',
          paragraphQuote:
            'We continue to see strong momentum in Vertex AI, with over 2 million developers actively building on the platform. Gemini integrations within Workspace are driving increased seat expansion and net new customer commitments.',
        },
      ],
      confidence: 'Medium',
      reasoning:
        'The documents provide quantitative revenue figures and qualitative commentary on segment drivers. Confidence is Medium rather than High because specific deal-level attribution percentages are not disclosed in the public filings — the answer synthesizes management commentary from the earnings transcript with segment financials from the 10-K.',
    },
    timestamp: '2025-04-30T15:00:03.000Z',
  },
];

// ---------------------------------------------------------------------------
// Refusal response — triggered when query contains "dividend"
// ---------------------------------------------------------------------------

export const MOCK_REFUSAL_RESPONSE: QAResponse = {
  answer:
    "I don't know, this information is not provided in the active context. The uploaded documents do not contain any discussion of dividend policy or distributions to shareholders.",
  citations: [],
  confidence: 'Low',
  reasoning:
    'No retrieved chunks exceeded the similarity threshold for this query. Alphabet Inc. does not pay a cash dividend, and no relevant passages were found in the active document set.',
};

// ---------------------------------------------------------------------------
// Intelligence Brief — Alphabet Inc. Q1 2025
// ---------------------------------------------------------------------------

export const MOCK_BRIEF: IntelligenceBrief = {
  snapshot: {
    companyName: 'Alphabet Inc.',
    ticker: 'GOOG',
    period: 'Q1 2025 (Three months ended March 31, 2025)',
    documentsAnalyzed: [
      'GOOG_10K_2024.pdf',
      'GOOG_Q1_2025_Earnings.pdf',
      'GOOG_Investor_Presentation_2025.pdf',
    ],
  },

  quarterSummary: [
    {
      text: 'Total revenues reached $90.23 billion in Q1 2025, a 12% increase year-over-year, ahead of consensus estimates of $89.1 billion.',
      citation: {
        documentName: 'GOOG_Q1_2025_Earnings.pdf',
        page: 3,
        section: 'Financial Highlights',
        paragraphQuote:
          'Alphabet total revenues for Q1 2025 were $90.23 billion, compared to $80.54 billion in Q1 2024, representing year-over-year growth of approximately 12%.',
      },
    },
    {
      text: 'Google Cloud crossed $12 billion quarterly revenue for the first time, up 28% YoY, and expanded operating margin to 12.3%.',
      citation: {
        documentName: 'GOOG_Q1_2025_Earnings.pdf',
        page: 7,
        section: 'Google Cloud Segment Results',
        paragraphQuote:
          'Google Cloud operating income was $1.51 billion in Q1 2025, with an operating margin of 12.3%, compared to 9.4% in Q1 2024.',
      },
    },
    {
      text: 'Operating income grew 20% YoY to $30.6 billion, with consolidated operating margin expanding to 33.9%.',
      citation: {
        documentName: 'GOOG_Q1_2025_Earnings.pdf',
        page: 5,
        section: 'Consolidated Results',
        paragraphQuote:
          'Operating income for Q1 2025 was $30.6 billion, representing an operating margin of 33.9%, compared to 28.5% in Q1 2024.',
      },
    },
    {
      text: 'The company authorized a $70 billion share repurchase program and declared its first-ever cash dividend of $0.20 per share.',
      citation: {
        documentName: 'GOOG_Q1_2025_Earnings.pdf',
        page: 2,
        section: 'Capital Allocation',
        paragraphQuote:
          'Our Board of Directors authorized a new $70 billion share repurchase program and approved an initial quarterly cash dividend of $0.20 per share of Class A, Class B, and Class C capital stock.',
      },
    },
    {
      text: 'Search & Other revenues grew 10% to $50.7 billion, with AI Overviews in Search now serving over 1.5 billion users monthly.',
      citation: {
        documentName: 'GOOG_Q1_2025_Earnings.pdf',
        page: 6,
        section: 'Google Services — Search',
        paragraphQuote:
          'Google Search & Other revenues were $50.7 billion in Q1 2025. AI Overviews is now available to over 1.5 billion users per month across more than 100 countries.',
      },
    },
    {
      text: 'Capital expenditures reached $17.2 billion, with the majority directed toward AI infrastructure buildout, including data center expansion and custom TPU deployments.',
      citation: {
        documentName: 'GOOG_Q1_2025_Earnings.pdf',
        page: 9,
        section: 'Capital Expenditures',
        paragraphQuote:
          'Capital expenditures for Q1 2025 were $17.2 billion, primarily reflecting investments in our technical infrastructure, including servers and data center construction to support AI workloads.',
      },
    },
  ],

  keyMetrics: [
    { label: 'Total Revenue', value: '$90.23B', period: 'Q1 2025', unit: 'USD' },
    { label: 'Revenue Growth YoY', value: '+12%', period: 'Q1 2025' },
    { label: 'Operating Income', value: '$30.6B', period: 'Q1 2025', unit: 'USD' },
    { label: 'Operating Margin', value: '33.9%', period: 'Q1 2025' },
    { label: 'Net Income', value: '$34.5B', period: 'Q1 2025', unit: 'USD' },
    { label: 'Diluted EPS', value: '$2.81', period: 'Q1 2025', unit: 'USD' },
    { label: 'Google Cloud Revenue', value: '$12.26B', period: 'Q1 2025', unit: 'USD' },
    { label: 'Cloud Revenue Growth YoY', value: '+28%', period: 'Q1 2025' },
    { label: 'Free Cash Flow', value: '$18.9B', period: 'Q1 2025', unit: 'USD' },
    { label: 'Cash & Equivalents', value: '$95.3B', period: 'Q1 2025', unit: 'USD' },
    { label: 'Capital Expenditures', value: '$17.2B', period: 'Q1 2025', unit: 'USD' },
    { label: 'FY2024 Total Revenue', value: '$350.0B', period: 'FY2024', unit: 'USD' },
  ],

  driverAnalysis: [
    {
      text: 'Search revenue growth was underpinned by strong advertiser demand in retail, travel, and financial services verticals, compounded by AI Overviews increasing query depth and session duration.',
      citation: {
        documentName: 'GOOG_Q1_2025_Earnings.pdf',
        page: 6,
        section: 'Google Services — Search',
        paragraphQuote:
          'Growth in Search was led by retail and financial services advertisers. AI Overviews is increasing the depth and breadth of queries users make, resulting in longer sessions and higher ad engagement rates.',
      },
    },
    {
      text: 'Google Cloud margin expansion was driven by efficiency gains in custom silicon (TPU v5p), improved workload optimization, and a richer mix of higher-margin software and platform services versus raw compute.',
      citation: {
        documentName: 'GOOG_Investor_Presentation_2025.pdf',
        page: 18,
        section: 'Cloud Margin Drivers',
        paragraphQuote:
          'Operating leverage in Cloud is increasingly driven by proprietary silicon efficiency, with TPU v5p delivering approximately 2x the performance per dollar compared to prior generation. Platform and software services now represent a growing portion of Cloud mix.',
      },
    },
    {
      text: 'YouTube advertising revenue of $8.93 billion was driven by Connected TV (CTV) growth, with time spent on YouTube via TV screens up 20% YoY.',
      citation: {
        documentName: 'GOOG_Q1_2025_Earnings.pdf',
        page: 6,
        section: 'YouTube Advertising',
        paragraphQuote:
          'YouTube advertising revenues were $8.93 billion in Q1 2025. Viewing on television screens continues to grow rapidly, with time spent up approximately 20% year-over-year.',
      },
    },
    {
      text: 'Consolidated operating margin improvement of ~540 bps was partially a result of 2024 headcount efficiency measures and reduced real estate footprint charges flowing through the P&L.',
      citation: {
        documentName: 'GOOG_10K_2024.pdf',
        page: 41,
        section: 'Management Discussion — Operating Expenses',
        paragraphQuote:
          'Operating expense as a percent of revenue declined year-over-year, reflecting the impact of our 2024 workforce efficiency actions and lower charges related to our real estate optimization initiatives.',
      },
    },
  ],

  riskSummary: [
    {
      category: 'Regulatory',
      description: {
        text: 'The U.S. Department of Justice antitrust trial regarding Google Search default agreements concluded in late 2024; remedies including forced divestiture of Chrome or Android remain a potential outcome pending judge ruling in 2025.',
        citation: {
          documentName: 'GOOG_10K_2024.pdf',
          page: 72,
          section: 'Legal Proceedings',
          paragraphQuote:
            'The DOJ trial in United States v. Google LLC concluded in November 2024. The Court is considering remedies proposed by the DOJ, which include structural remedies and behavioral restrictions. A decision is expected in 2025.',
        },
      },
    },
    {
      category: 'Market',
      description: {
        text: 'Intensifying competition in AI-native search from Microsoft Bing/Copilot and emerging entrants (Perplexity, OpenAI SearchGPT) could erode Google Search market share over a multi-year horizon.',
        citation: {
          documentName: 'GOOG_10K_2024.pdf',
          page: 15,
          section: 'Risk Factors — Competition',
          paragraphQuote:
            'We face increasing competition from companies offering AI-powered search and information retrieval products. If users shift queries to alternative platforms, our advertising revenue could be materially adversely affected.',
        },
      },
    },
    {
      category: 'Operational',
      description: {
        text: 'Massive AI infrastructure capital commitments ($75B+ guided for FY2025 CapEx) may not generate commensurate near-term returns, creating risk of margin compression if Cloud growth decelerates.',
        citation: {
          documentName: 'GOOG_Q1_2025_Earnings.pdf',
          page: 9,
          section: 'Capital Expenditures Outlook',
          paragraphQuote:
            'We expect our full-year 2025 capital expenditures to be approximately $75 billion, weighted toward AI infrastructure. Returns on this investment will be realized over multiple years, and there is no guarantee that revenue growth will keep pace with this investment level in the near term.',
        },
      },
    },
  ],

  leadershipQuotes: [
    {
      speaker: 'Sundar Pichai',
      title: 'Chief Executive Officer',
      quote: {
        text: "Our Q1 results reflect the strength of our AI-first strategy across every part of Alphabet. From Gemini in Search to the continued momentum in Cloud, we're seeing the investments we've made translate into durable, long-term growth.",
        citation: {
          documentName: 'GOOG_Q1_2025_Earnings.pdf',
          page: 2,
          section: 'CEO Remarks',
          paragraphQuote:
            "Our Q1 results reflect the strength of our AI-first strategy across every part of Alphabet. From Gemini in Search to the continued momentum in Cloud, we're seeing the investments we've made translate into durable, long-term growth.",
        },
      },
    },
    {
      speaker: 'Anat Ashkenazi',
      title: 'Chief Financial Officer',
      quote: {
        text: "We generated $18.9 billion in free cash flow in Q1 and returned significant capital to shareholders. The operating leverage we're demonstrating — with margins expanding even as we invest heavily in AI — underscores the efficiency of our model.",
        citation: {
          documentName: 'GOOG_Q1_2025_Earnings.pdf',
          page: 4,
          section: 'CFO Remarks',
          paragraphQuote:
            "We generated $18.9 billion in free cash flow in Q1 and returned significant capital to shareholders. The operating leverage we're demonstrating — with margins expanding even as we invest heavily in AI — underscores the efficiency of our model.",
        },
      },
    },
    {
      speaker: 'Thomas Kurian',
      title: 'CEO, Google Cloud',
      quote: {
        text: 'Demand for Google Cloud AI infrastructure is unprecedented. Every major industry is in active transformation using our platform, and the pace of enterprise AI deployment is accelerating faster than we anticipated at the start of the year.',
        citation: {
          documentName: 'GOOG_Investor_Presentation_2025.pdf',
          page: 5,
          section: 'Google Cloud Leadership Commentary',
          paragraphQuote:
            'Demand for Google Cloud AI infrastructure is unprecedented. Every major industry is in active transformation using our platform, and the pace of enterprise AI deployment is accelerating faster than we anticipated at the start of the year.',
        },
      },
    },
  ],
};

// ---------------------------------------------------------------------------
// Retrieval Debug Data
// ---------------------------------------------------------------------------

export const MOCK_DEBUG_DATA: DebugData = {
  query: 'What were the primary drivers of Google Cloud revenue growth in Q1 2025?',
  chunks: [
    {
      id: 'chunk-a1b2',
      text: 'Google Cloud revenues were $12.26 billion for the first quarter of 2025, representing 28% year-over-year growth, driven by broad-based demand for our AI infrastructure, data analytics, and collaboration solutions.',
      documentName: 'GOOG_Q1_2025_Earnings.pdf',
      page: 7,
      section: 'Google Cloud Segment Results',
      score: 0.91,
    },
    {
      id: 'chunk-c3d4',
      text: 'We continue to see strong momentum in Vertex AI, with over 2 million developers actively building on the platform. Gemini integrations within Workspace are driving increased seat expansion and net new customer commitments.',
      documentName: 'GOOG_Investor_Presentation_2025.pdf',
      page: 14,
      section: 'Cloud Growth Drivers',
      score: 0.87,
    },
    {
      id: 'chunk-e5f6',
      text: 'Google Cloud operating income was $1.51 billion in Q1 2025, with an operating margin of 12.3%, compared to 9.4% in Q1 2024. The improvement reflects operating leverage on our infrastructure investments and a richer mix of platform and software services in our revenue.',
      documentName: 'GOOG_Q1_2025_Earnings.pdf',
      page: 7,
      section: 'Google Cloud Segment Results',
      score: 0.84,
    },
    {
      id: 'chunk-g7h8',
      text: 'Google Cloud revenue for FY2024 was $43.2 billion, representing 26% growth over FY2023. Our backlog of committed Cloud contracts increased to $97 billion as of December 31, 2024, reflecting continued strength in multi-year enterprise agreements.',
      documentName: 'GOOG_10K_2024.pdf',
      page: 38,
      section: "Management's Discussion — Google Cloud",
      score: 0.82,
    },
  ],
  llmPrompt: `SYSTEM:
You are FALCON, a financial research AI assistant. Your role is to answer questions about financial documents with precision and accuracy. You must:
1. Base all answers strictly on the retrieved context provided below.
2. Cite the exact source (document name, page, section) for every factual claim.
3. If the answer is not present in the retrieved context, respond with the exact phrase: "I don't know, this information is not provided in the active context."
4. Assign a confidence level (Low / Medium / High) based on source density and directness of evidence.
5. Provide a brief reasoning note explaining your confidence assessment.

RETRIEVED CONTEXT:
[chunk-a1b2] GOOG_Q1_2025_Earnings.pdf | Page 7 | Google Cloud Segment Results
"Google Cloud revenues were $12.26 billion for the first quarter of 2025, representing 28% year-over-year growth, driven by broad-based demand for our AI infrastructure, data analytics, and collaboration solutions."

[chunk-c3d4] GOOG_Investor_Presentation_2025.pdf | Page 14 | Cloud Growth Drivers
"We continue to see strong momentum in Vertex AI, with over 2 million developers actively building on the platform. Gemini integrations within Workspace are driving increased seat expansion and net new customer commitments."

[chunk-e5f6] GOOG_Q1_2025_Earnings.pdf | Page 7 | Google Cloud Segment Results
"Google Cloud operating income was $1.51 billion in Q1 2025, with an operating margin of 12.3%, compared to 9.4% in Q1 2024."

[chunk-g7h8] GOOG_10K_2024.pdf | Page 38 | Management's Discussion — Google Cloud
"Google Cloud revenue for FY2024 was $43.2 billion, representing 26% growth over FY2023. Our backlog of committed Cloud contracts increased to $97 billion as of December 31, 2024."

USER:
What were the primary drivers of Google Cloud revenue growth in Q1 2025?`,
};
