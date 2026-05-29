import { Thread } from './types';

export const whitePaperData: Thread[] = [
  {
    id: "executive-summary",
    number: 0,
    title: "Executive Summary",
    subtitle: "High-Level Synthesis & Risk Index",
    summary: "The following is a synthesized risk index and structural overview deriving from the unrestricted adversarial review of the target's Form S-1. It highlights fundamental architectural vulnerabilities, narrative fallacies, and structural capital exhaustion metrics.",
    metrics: [
      { label: "Blended Cash Drain", value: "$(1.943)B", context: "Quarterly Run-Rate", trend: "critical" },
      { label: "Valuation Adjustment", value: "50%", context: "Horizon Risk Deflation", trend: "down" },
      { label: "Liquidity Wall", value: "H1 2027", context: "Projected Default Horizon", trend: "critical" },
      { label: "Governance Block", value: "59.58%", context: "Insider Voting Dominance", trend: "critical" }
    ],
    content: [
      {
        type: 'table',
        heading: "Adversarial Risk Index",
        tableHeaders: ["Thread", "Target Silo", "Primary Risk Classification", "Severity"],
        tableRows: [
          ["Thread 1", "Revenue Deconstruction", "Intercompany Value Siphoning", "Critical"],
          ["Thread 2", "Thermodynamic Feasibility", "Physical / Logistical Constraints", "Critical"],
          ["Thread 3", "Narrative Fallacies", "Timeline Disconnect / Dilution Risk", "High"],
          ["Thread 4", "Corporate Governance", "Voting Enclosure / Proxy Zero-State", "High"],
          ["Thread 5", "Potential Insolvency", "Structural Capital Exhaustion", "Critical"]
        ]
      },
      {
        type: 'text',
        heading: "Strategic Synthesis",
        paragraphs: [
          "The Form S-1 draft reveals a corporate entity systematically leveraging the cash flows of its only viable segment (Connectivity) to subsidize immense, non-monetized capital expenditures in affiliated entities (AI).",
          "Furthermore, the target's long-term deployment timeline for 'Orbital AI Compute' represents a profound thermodynamic and logistical challenge, functioning primarily as a narrative diversion from near-term insolvency risks.",
          "Without immediate, unannounced capital conservation measures or massive dilutive public equity injections, the blended quarterly cash drag accelerates the entity toward a critical liquidity wall by 2027."
        ]
      }
    ]
  },
  {
    id: "thread-1",
    number: 1,
    title: "The Architecture of Obfuscation",
    subtitle: "Revenue Deconstruction & Unit Viability",
    summary: "An uncompromising forensic deconstruction of the financial realities, exposing how the host entity systematically leverages the cash flows of its only viable segment to subsidize immense, non-monetized capital expenditures of affiliated entities.",
    metrics: [
      { label: "Connectivity (Starlink)", value: "+$1.188B", context: "Q1 2026 Operating Income", trend: "up" },
      { label: "Space Segment", value: "$(662)M", context: "Q1 2026 Operating Loss", trend: "down" },
      { label: "AI Segment (X/xAI)", value: "$(2.469)B", context: "Q1 2026 Operating Loss", trend: "critical" },
      { label: "Net Blended Burn", value: "$(1.943)B", context: "Quarterly Operating Leverage", trend: "critical" },
    ],
    content: [
      {
        type: 'text',
        heading: "Segment Viability Summary",
        paragraphs: [
          "Connectivity is functioning as the 'Host Organism' and sole liquidity engine for the entire corporate ecosystem. Generating $1,188 million in Q1 2026, it is mathematically insufficient to cover the combined burden of the $3 billion annual Starship R&D and the multi-billion-dollar quarterly burn of the AI segment.",
          "The Space Segment, when reintegrating the $3 billion in Starship R&D ('The Adjusted Illusion'), proves structurally unviable and deeply unprofitable on an ongoing basis.",
          "The AI Segment acts as a 'Liquidity Black Hole', executing a $12.727 billion infrastructure CapEx to generate a mere $91 million in consumer subscriptions, representing a devastatingly negative return on invested capital."
        ]
      },
      {
        type: 'table',
        heading: "Consolidated Quarterly Segment Operating Matrix",
        tableHeaders: ["Segment", "Q1 2026 Operating Income / (Loss)", "Structural Economic Status"],
        tableRows: [
          ["Connectivity (Starlink)", "+$1,188 Million", "Profitable Host Organism"],
          ["Space", "$(662) Million", "Structural Deficit / Capital-Intensive"],
          ["AI (X / xAI)", "$(2,469) Million", "Capital Hemorrhage / Unmonetized"]
        ]
      },
      {
        type: 'text',
        heading: "Intercompany Issues & Related-Party Value Siphoning",
        paragraphs: [
          "The most critical finding emerges when aggregating the $12.7 billion AI CapEx against the $2 million recognized enterprise affiliate revenue (Tesla). This indicates a massive structural discrepancy indicative of related-party resource routing.",
          "Despite the public entity bearing the capital cost, operational value and R&D breakthroughs are seemingly captured by separate, privately controlled entities without commensurate financial compensation back to the host."
        ]
      }
    ]
  },
  {
    id: "thread-2",
    number: 2,
    title: "Thermodynamic Feasibility",
    subtitle: "Entropy Forge Deployment Target Silo",
    summary: "A rigorous physical revalidation of the claim that 'AI compute satellites in Sun-synchronous orbit will handle energy-intensive AI workloads at 100 Gigawatts'. Thermodynamics proves this conceptually and logistically unviable.",
    metrics: [
      { label: "Radiator Surface Area", value: "62.88M m²", context: "Required via Stefan-Boltzmann", trend: "critical" },
      { label: "Total Infrastructure Mass", value: "981,077 T", context: "Metric Tons for Power/Cooling", trend: "critical" },
      { label: "Launch Logistics", value: "6,541", context: "Dedicated Starship Flights Required", trend: "critical" },
      { label: "Valuation Write-Down", value: "$900B", context: "Adjusted Enterprise Valuation", trend: "down" },
    ],
    content: [
      {
        type: 'text',
        heading: "Physical Constraints of Orbital Compute",
        paragraphs: [
          "The assertion that space-based environments offer an 'infinite, friction-free cooling sink' is a fundamental misunderstanding of thermodynamics. The vacuum of space completely eliminates convection and conduction. Orbital data centers must reject 100% of generated thermal energy purely via electromagnetic infrared radiation.",
          "To prevent silicon hardware from exceeding maximum junction temperatures (80°C or 353.15 K) while facing deep space (2.7K), physical mathematics reveals an insurmountable radiative surface area bottleneck."
        ]
      },
      {
        type: 'formula',
        heading: "Radiator Surface Boundary Function",
        codeSnippet: "A_rad = Q / (2 * ε * σ * (T_s^4 - T_∞^4)) \nA_rad = 10^11 / (2 * 0.90 * (5.6704×10^-8) * (353.15^4 - 2.7^4))\nA_rad ≈ 62,882,000 m²"
      },
      {
        type: 'text',
        heading: "Logistical Implosion & Financial Impacts",
        paragraphs: [
          "To support a 100 GW constellation, calculating the absolute minimum dry structural mass required solely to harvest power and reject heat yields 981,077 Metric Tons. At 150 Metric Tons per Starship launch, this requires approximately 6,541 dedicated launches strictly for cooling and power frameworks, excluding computing hardware.",
          "When first-principles physics demonstrates that the 100 GW orbital data center plan is structurally unviable due to radiator mass and launch constraints, the entire speculative AI premium ($900 Billion implied equity dilution provision) must be removed from the $1.8 Trillion valuation model."
        ]
      }
    ]
  },
  {
    id: "thread-3",
    number: 3,
    title: "Narrative Fallacies",
    subtitle: "The New Inquisitor Deployment Target Silo",
    summary: "Identifying the structural disconnect between the entity's long-term deployment timeline (2028 orbital strategy) and its near-term financial runway dictated by an immense quarterly AI segment cash bleed.",
    metrics: [
      { label: "Target Orbit Deployment", value: "2028", context: "Horizon Milestone", trend: "neutral" },
      { label: "Narrative Deviation Index", value: "3.14", context: "Timeline vs Financial Capabilities", trend: "critical" },
      { label: "Liquidity Exhaustion", value: "$27.16B", context: "Capital req. to reach 2028", trend: "critical" },
    ],
    content: [
      {
        type: 'text',
        heading: "The 'Shiny Object' Diversion",
        paragraphs: [
          "The 2028 orbital deployment strategy functions as a psychological cushion. By framing the current $(2,469) million quarterly loss not as an operational deficit but as a necessary phase toward a dominant future platform, management defers immediate scrutiny on operating cash flows.",
          "To achieve full operational scale by 2028, the company would legally need to accelerate near-term CapEx. Yet the AI segment already runs an annual operating deficit exceeding $9.87 Billion. The math dictates $27.16 Billion is required just to maintain current terrestrial workloads through Q4 2028."
        ]
      },
      {
        type: 'formula',
        heading: "Narrative Deviation Index (NDI)",
        codeSnippet: "Ω_NDI = (t_deployment - t_current) / (C_0 / B_consolidated)\nΩ_NDI = 11 Quarters / 3.5 Quarters = 3.14\n\n>> Value > 2.5 indicates high speculative reliance on external capital injections."
      },
      {
        type: 'text',
        heading: "Cost-of-Capital Escalation",
        paragraphs: [
          "Because organic cash flows from Connectivity are completely consumed, raising the required $27+ Billion runway to 2028 mandates large secondary equity offerings. The anticipated share dilution compresses the equity value available to early public investors."
        ]
      }
    ]
  },
  {
    id: "thread-4",
    number: 4,
    title: "Corporate Governance",
    subtitle: "Vesper Deployment Target Silo",
    summary: "A mapping of the dual-class capitalization structure that natively insulates insiders alongside a complex web of common-control entities facilitating asymmetric risk exposure and value leakage.",
    metrics: [
      { label: "Class B Voting Multiplier", value: "10x", context: "Votes Per Share", trend: "neutral" },
      { label: "CEO Voting Dominance", value: "59.58%", context: "Absolute Voting Power", trend: "critical" },
      { label: "Governance Discount", value: "20-35%", context: "Conglomerate Loop Penalty", trend: "down" }
    ],
    content: [
      {
        type: 'text',
        heading: "Capital Structure Audit & Voting Enclosure",
        paragraphs: [
          "The authorized capitalization consists of Class A (1 vote/share) and Class B (10 votes/share). The CEO's aggregated block of Class B yields 59.58% absolute voting dominance. Even if 100% of Class A were held by the public, the public float functions strictly as non-voting economic fuel.",
          "Further entrenchment includes a '51% Board Directorship Lock' allowing Class B to natively elect 51% of the authorized directors, immunizing leadership from proxy battles or activist intervention."
        ]
      },
      {
        type: 'codeSnippet',
        codeSnippet: "[BEGIN GOVERNANCE DATA EXTRACT]\nAUTHORIZED CAPITAL STOCK PROFILE\nClass A: 36,130,000,000 (1x)\nClass B: 5,325,000,000 (10x)\n================================\nGovernance Concentration:\nPublic Floating Maximum (Class A): 40.42%\nInsider Enclosure Block (Class B): 59.58%\n>> SYSTEM MATRIX CONCLUSION: Proxy resistance capacity = ABSOLUTE ZERO."
      },
      {
        type: 'text',
        heading: "Related-Party Transaction Loops",
        paragraphs: [
          "The company operates under a 'Competition Opt-Out Clause', where the CEO and affiliated businesses are not restricted from competing directly with SpaceX. While the public vehicle absorbs capital risks integrating X and xAI, adjacent private networks can capture alternative upside without compensation.",
          "Institutional allocators apply a steep 'Governance Risk Discount' to controlled entities lacking independent committee oversight on related-party transfer pricing."
        ]
      }
    ]
  },
  {
    id: "thread-5",
    number: 5,
    title: "Potential Insolvency Modeling",
    subtitle: "SIIA Deployment Target Silo",
    summary: "An evaluation of the corporate landscape through strict forensic accounting, isolating the structural capital exhaustion emerging from an unchecked $1.943 Billion blended quarterly operational drain.",
    metrics: [
      { label: "Blended Quarterly Drain", value: "$(1.943)B", context: "Total Unmitigated Net Leverage", trend: "critical" },
      { label: "Liquidity Wall", value: "H1 2027", context: "Projected Default Horizon", trend: "critical" },
      { label: "Dilution Track", value: "$40-80B", context: "Required Public Injection", trend: "up" }
    ],
    content: [
      {
        type: 'text',
        heading: "The Systemic Net Operating Leverage",
        paragraphs: [
          "A business model can support immense development costs only if its core commercial engine produces surplus capital that outpaces the experimental divisions. The Starlink engine is completely unable to keep pace with the combined burn of the AI and Space divisions.",
          "Aggregating the $+1.188B (Connectivity) surplus minus the $-662M (Space) and $-2.469B (AI) deficits resolves to a net consolidated quarterly cash bleed of $1,943 million. The entire enterprise hemorrhages nearly $2 Billion every 90 days."
        ]
      },
      {
        type: 'codeSnippet',
        codeSnippet: "[BEGIN RUNWAY EXHAUSTION TIMELINE MODEL]\nBASELINE STATE: Q1 2026 Actual Net Performance Deficit Met\n- Q2 2026 PROJECTED DEFICIT ACCUMULATION: Cumulative Negative Two Billion\n- Q3 2026 PROJECTED DEFICIT ACCUMULATION: Cumulative Negative Four Billion\n- Q4 2026 PROJECTED DEFICIT ACCUMULATION: Cumulative Negative Six Billion\n- Q1 2027 PROJECTED DEFICIT ACCUMULATION: Cumulative Negative Eight Billion\n\n>> CRITICAL ALERT BOUNDARY DETECTED: Early-to-Mid 2027\nCorporate liquid cash buffers drop below baseline covenant safety lines."
      },
      {
        type: 'text',
        heading: "Strategic Exit Options",
        paragraphs: [
          "Without an unannounced and immediate reduction in high-density AI infrastructure expenditure, the company will face a baseline breach of net liquidity minimums near early-to-mid 2027.",
          "Management possesses two primary exits: 'The Mass Equity Dilution Track', demanding an immediate $40-80 billion secondary public equity raise that would severely alter per-share valuation dynamics, or 'The Distressed Debt Restructuring Track', bringing significantly higher interest burdens and restrictive institutional oversight."
        ]
      }
    ]
  },
  {
    id: "disclaimers",
    number: 6,
    title: "Legal & Adversarial Risk Disclaimers",
    subtitle: "Forensic Integrity Note",
    summary: "Mandatory disclosures regarding the analytical nature of this adversarial review.",
    metrics: [],
    content: [
      {
        type: 'text',
        paragraphs: [
          "The mathematical models, liquidity run-down timelines, and insolvency projections outlined across this review are independent analytical interpretations built entirely on the historical unadjusted metrics found in the target entity's draft Form S-1 filing.",
          "These conclusions represent a theoretical stress-test conducted under a strict adversarial baseline and must not be interpreted as definitive declarations of historical fact, statements of legal insolvency, or verified corporate audits.",
          "This analysis is presented strictly for educational and risk-modeling purposes and does not constitute investment, financial, or legal advice."
        ]
      }
    ]
  }
];
