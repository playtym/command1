/* ─── Actionable Insight Cards (AI Deck) ─── */

export const totalMoneySaved = 83553

export const actions = [
  {
    id: 'market-low-sell-hold',
    type: 'comparison',
    label: 'RECOVERY PLAY',
    title: 'Markets Up!\nLock Gains?',
    desc: 'Global markets surged 3.5% on the US-Iran ceasefire. Your long-term bets are paying off. Now decide: secure some gains or let it ride.',
    color: '#DC2626',
    bg: 'linear-gradient(165deg, #FEF2F2 0%, #FECACA 100%)',
    impact: 'Protect Your Wealth',
    cta: 'See The Playbook',
    secondaryCta: 'Dismiss',
    header: {
      title: 'The Smart Split Strategy',
      subtitle: ''
    },
    comparison: {
      left: { 
        name: 'Panic Sell Everything', 
        subtitle: 'The typical mistake',
        type: 'CURRENT',
        values: [
            { label: 'Short-term Money', value: 'Cash (0% growth)', strike: true },
            { label: 'Long-term Money', value: '18% Loss Locked', strike: true },
            { label: 'When Market Recovers', value: 'Missed Gains', strike: true }
        ]
      },
      right: { 
        name: 'Targeted Moves', 
        subtitle: 'Protect & Grow',
        type: 'RECOMMENDED',
        highlight: true,
        values: [
            { label: 'Short-term Money', value: 'Move to Arbitrage Fund', color: '#10B981' },
            { label: 'Long-term Money', value: 'Stay in Equity (SIP)', color: '#10B981' },
            { label: 'Added Safety', value: 'Deploy a Gold Hedge', color: '#10B981' }
        ]
      }
    },
    recommendation: {
      title: 'YOUR PERSONALIZED ACTION PLAN',
      points: [
        'Move the ₹4L you need for this year\'s goals (like your trip) into Liquid/Arbitrage funds. This secures the cash and safely earns 6-7% without market risk.',
        'Keep your Retirement corpus deeply invested. A low market means your ongoing SIPs are buying units at a massive discount, accelerating your 12-year wealth goal.',
        'Reallocate 5% of your portfolio into Gold as a shock-absorber. If equities stay low, your hedge provides stability.'
      ]
    },
    context: "Markets are dropping. Should I sell to protect my short term goals or hold for my long term goals?"
  },
  {
    id: 'insurance-review',
    type: 'comparison',
    label: 'QUICK WIN',
    title: 'Same car,\nless ₹₹₹',
    desc: 'ICICI Lombard covers your Creta for ₹4K less. Same coverage, better stats. Just saying.',
    color: '#059669', 
    bg: 'linear-gradient(165deg, #ECFDF5 0%, #D1FAE5 100%)', 
    impact: '₹4k saved',
    cta: 'Switch & Chill',
    secondaryCta: 'Compare all options',
    header: {
      title: 'From ₹18,000 → ₹14,000 per year',
      subtitle: ''
    },
    comparison: {
      left: { 
        name: 'HDFC Ergo', 
        subtitle: 'What you have now',
        type: 'CURRENT',
        values: [
            { label: 'Annual Premium', value: '₹18,000', strike: true },
            { label: 'Coverage Benefits', value: '✓ Same' },
            { label: 'Claim Payout Ratio', value: '88%' },
            { label: 'Garages in Your City', value: '230 garages' },
            { label: 'Cashless Claims', value: '✓ Yes' }
        ]
      },
      right: { 
        name: 'ICICI Lombard', 
        subtitle: 'Same vibes, less cash',
        type: 'RECOMMENDED',
        highlight: true,
        values: [
            { label: 'Annual Premium', value: '₹14,000', color: '#10B981' },
            { label: 'Coverage Benefits', value: '✓ Same', color: '#fff' },
            { label: 'Claim Payout Ratio', value: '94%', sub: '↑ 6 pts better', color: '#10B981' },
            { label: 'Garages in Your City', value: '390 garages', sub: '+160 near you', color: '#10B981' },
            { label: 'Cashless Claims', value: '✓ Yes', color: '#10B981' }
        ]
      }
    },
    recommendation: {
      title: 'COVERAGE & NETWORK DATA',
      points: [
        'Structural Parity: Both policies offer identical IDV limits and Zero-Depreciation add-ons without sub-limits.',
        'Network Density: Geolocation data indicates 390 network garages within a 15km radius of your registered address, improving accessibility.',
        'Claim Settlement Metrics: The comparative insurer demonstrates a 94% claim settlement ratio in your specific RTO circle for the current fiscal quarter.',
        'Timing Alignment: Approaching the 18-day renewal window allows policy transfer without inspection mandates or no-claim bonus (NCB) loss.'
      ]
    },
    context: "I noticed you're paying ₹18k for HDFC Ergo. ICICI Lombard offers better coverage for ₹14k. Shall we switch?"
  },
  {
    id: 'portfolio-rebalance',
    type: 'comparison',
    label: 'HEADS UP',
    title: 'Stocks on a\nsugar high',
    desc: '77% equity when you aimed for 60%. Nothing\'s on fire, but maybe lock in some gains?',
    color: '#D97706',
    bg: 'linear-gradient(165deg, #FFFBEB 0%, #FEF3C7 100%)',
    impact: 'Lock Gains',
    cta: 'Rebalance',
    secondaryCta: 'View Portfolio',
    header: {
      title: 'Target 60% Equity → Currently 77%',
      subtitle: ''
    },
    comparison: {
      left: {
        name: 'Current Allocation',
        subtitle: 'A bit spicy',
        type: 'CURRENT',
        values: [
          { label: 'Equity', value: '77%', strike: true },
          { label: 'Debt', value: '12%', strike: true },
          { label: 'Gold', value: '11%', strike: true }
        ]
      },
      right: {
        name: 'Target Allocation',
        subtitle: 'Chill & balanced',
        type: 'RECOMMENDED',
        highlight: true,
        values: [
          { label: 'Equity', value: '60%', color: '#10B981' },
          { label: 'Debt', value: '30%', color: '#10B981' },
          { label: 'Gold', value: '10%', color: '#10B981' }
        ]
      }
    },
    recommendation: {
      title: 'ASSET ALLOCATION METRICS',
      points: [
        'Drift Alert: Portfolio equity weight has expanded from the target 60% to 77% organically through capital appreciation over the last 14 months.',
        'Risk Calibration: Current beta exposure indicates maximum drawdown risk is roughly 22% higher than your original risk-profile threshold.',
        'Rebalancing Context: Liquidating ₹1.2L of equity and migrating to fixed-income normalizes portfolio volatility while capturing realized gains.'
      ]
    },
    context: "My debt allocation is just 12% against a target of 30%. Help me rebalance by moving ₹1.2L from high-risk equity."
  },
  {
    id: 'tax-nps',
    type: 'comparison',
    label: 'FREE MONEY',
    title: '₹15.6K is\njust sitting there',
    desc: 'The taxman owes you ₹15.6K. All you do is drop ₹50K in NPS. Easy trade.',
    color: '#4338CA',
    bg: 'linear-gradient(165deg, #EEF2FF 0%, #E0E7FF 100%)',
    impact: '₹15.6k back',
    cta: 'Claim It',
    secondaryCta: 'Learn More',
    header: {
      title: 'Invest ₹50,000 → Save ₹15,600 in Tax',
      subtitle: ''
    },
    comparison: {
      left: {
        name: 'Without NPS',
        subtitle: 'Leaving money behind',
        type: 'CURRENT',
        values: [
          { label: 'Taxable Income', value: '₹15L', strike: true },
          { label: 'Tax Paid', value: '₹2.73L', strike: true },
          { label: 'Sec 80CCD(1B)', value: '₹0', strike: true }
        ]
      },
      right: {
        name: 'With NPS',
        subtitle: 'The smart move',
        type: 'RECOMMENDED',
        highlight: true,
        values: [
          { label: 'Taxable Income', value: '₹14.5L', color: '#10B981' },
          { label: 'Tax Paid', value: '₹2.57L', color: '#10B981' },
          { label: 'Sec 80CCD(1B)', value: '₹50K', color: '#10B981' }
        ]
      }
    },
    recommendation: {
      title: 'TAX EFFICIENCY METRICS',
      points: [
        'Regulation: Section 80CCD(1B) provides an exclusive ₹50,000 deduction independent of the standard 80C limit of ₹1.5L.',
        'Tax Offset: Based on your current 30% tax bracket (plus applicable cess), fully utilizing this provision yields immediate tax relief of exactly ₹15,600.',
        'Yield Impact: This structurally equates to a guaranteed Day-1 value capture of 31.2% through tax avoidance alone.'
      ]
    },
    context: 'Help me understand Section 80CCD(1B) and why investing ₹50K saves me ₹15.6K?'
  },
  {
    id: 'idle-cash',
    type: 'comparison',
    label: 'LAZY MONEY',
    title: 'Your ₹1.3L\nis napping',
    desc: 'Your savings account earns 3%. That\'s less than inflation. A liquid fund does 7.2% — same liquidity, more money.',
    color: '#047857',
    bg: 'linear-gradient(165deg, #ECFDF5 0%, #D1FAE5 100%)',
    impact: '+₹4.9k/yr',
    cta: 'Wake It Up',
    secondaryCta: 'Compare Funds',
    header: {
      title: 'From 3.0% → 7.2% Returns',
      subtitle: ''
    },
    comparison: {
      left: {
        name: 'HDFC Savings',
        subtitle: 'Barely awake',
        type: 'CURRENT',
        values: [
          { label: 'Interest Rate', value: '3.0%', strike: true },
          { label: 'Annual Return', value: '₹3,900', strike: true },
          { label: 'Lock-in', value: 'None' }
        ]
      },
      right: {
        name: 'Liquid Fund',
        subtitle: 'Same access, more ₹',
        type: 'RECOMMENDED',
        highlight: true,
        values: [
          { label: 'Interest Rate', value: '7.2%', color: '#10B981' },
          { label: 'Annual Return', value: '₹9,360', color: '#10B981' },
          { label: 'Lock-in', value: 'None', color: '#fff' }
        ]
      }
    },
    recommendation: {
      title: 'YIELD OPTIMIZATION METRICS',
      points: [
        'Money Supply Deficit: The current 3.0% yield trails the headline inflation rate (CPI) of 5.1%, resulting in negative real purchasing power.',
        'Instrument Comparison: SEBI-regulated Liquid Mutual Funds average a 7.2% annualized yield holding overnight to 91-day sovereign treasury bills.',
        'Liquidity Assessment: Instant redemption facilities support withdrawing up to ₹50k or 90% of invested value within 30 minutes via IMPS APIs.'
      ]
    },
    context: 'Analyze my HDFC idle cash. Why is a Liquid Fund better than my savings account?'
  },
  {
    id: 'insurance-gap',
    type: 'comparison',
    label: 'REAL TALK',
    title: 'One ICU bill\ncould sting',
    desc: 'Mumbai ICU bills avg ₹10L. Your cover is ₹5L. A top-up costs less than your Netflix.',
    color: '#B91C1C',
    bg: 'linear-gradient(165deg, #FEF2F2 0%, #FECACA 100%)',
    impact: '₹267/mo fix',
    cta: 'Top Me Up',
    secondaryCta: 'View Details',
    header: {
      title: '₹5L Cover → ₹20L Cover',
      subtitle: ''
    },
    comparison: {
      left: {
        name: 'Base Policy',
        subtitle: 'Fingers crossed cover',
        type: 'CURRENT',
        values: [
          { label: 'Sum Insured', value: '₹5L', strike: true },
          { label: 'Premium', value: '₹12k/yr' },
          { label: 'ICU Limit', value: '₹5k/day', strike: true }
        ]
      },
      right: {
        name: 'Base + Super Top-up',
        subtitle: 'Sleep-well cover',
        type: 'RECOMMENDED',
        highlight: true,
        values: [
          { label: 'Sum Insured', value: '₹20L', color: '#10B981' },
          { label: 'Premium', value: '₹15.2k/yr', color: '#fff' },
          { label: 'ICU Limit', value: 'No Limit', color: '#10B981' }
        ]
      }
    },
    recommendation: {
      title: 'HEALTHCARE INFLATION DATA',
      points: [
        'Regional Cost Index: Tier-1 hospital ICU admissions in Mumbai currently average ₹65,000 - ₹85,000 per day including diagnostics and specialist fees.',
        'Coverage Deficit: The existing ₹5L retail policy risks exhaustion within 6-8 days of critical care hospitalization.',
        'Cost-Benefit Analysis: Utilizing a Super Top-Up policy structure (with a ₹5L deductible) expands total coverage 4x for a marginal 22% increase in annual premium outflow.'
      ]
    },
    context: 'Explain the gap in my health insurance compared to Mumbai hospital rates.'
  },
  {
    id: 'tax-harvesting-deadline',
    type: 'comparison',
    label: 'TAX OPTIMIZATION',
    title: 'March 31st\nApproaching',
    desc: 'Optimize your portfolio before the financial year ends. Book tax-free LTCG and harvest losses to minimize your tax liability.',
    color: '#059669',
    bg: 'linear-gradient(165deg, #ECFDF5 0%, #D1FAE5 100%)',
    impact: '₹22k tax saved',
    cta: 'Review Positions',
    secondaryCta: 'Execute Trades',
    header: {
      title: 'Tax Savings Opportunity',
      subtitle: ''
    },
    comparison: {
      left: {
        name: 'Current State',
        subtitle: 'Unrealized components',
        type: 'CURRENT',
        values: [
          { label: 'Unbooked LTCG', value: '₹1.15L', strike: false },
          { label: 'Unrealized STCL', value: '₹45,000', strike: false },
          { label: 'Estimated Tax', value: '₹22,000', strike: true }
        ]
      },
      right: {
        name: 'Optimized State',
        subtitle: 'Post-harvesting',
        type: 'RECOMMENDED',
        highlight: true,
        values: [
          { label: 'Booked LTCG', value: '₹1.15L', color: '#10B981' },
          { label: 'Realized STCL', value: '₹45,000', color: '#10B981' },
          { label: 'Estimated Tax', value: '₹0', color: '#10B981' }
        ]
      }
    },
    recommendation: {
      title: 'TAX HARVESTING STRATEGY',
      points: [
        'LTCG Exemption: You have ₹1.15 Lakh in unbooked Long Term Capital Gains. Book these before March 31st to utilize your new ₹1.25L annual tax-free limit, saving ~₹22,000 in future taxes.',
        'Tax Loss Harvesting: You are sitting on ₹45,000 in Short Term Capital Losses (STCL). Sell and ideally swap to a similar asset or buy back later to offset your short term gains.',
        'Action Required: Execute the recommended sell and buy transactions on your hooked broker account before the cut-off to lock in these structural tax benefits.'
      ]
    },
    context: 'Show me my current unrealized capital gains and losses, and guide me through booking my ₹1.25 Lakh LTCG limit and harvesting my short term losses before March 31st.'
  },
  {
    id: 'geopolitical-oil-impact',
    type: 'comparison',
    label: 'RALLY ALERT',
    title: 'Ceasefire\nRally +3.5%',
    desc: 'US-Iran agreed to a 2-week ceasefire on Apr 8. Oil plunged below $100, global markets surged 3.5%. Time to revisit your defensive hedge positions.',
    color: '#059669',
    bg: 'linear-gradient(165deg, #ECFDF5 0%, #D1FAE5 100%)',
    impact: 'Lock Gains',
    cta: 'See The Play',
    secondaryCta: 'View Portfolio',
    header: {
      title: 'Global Relief Rally: Markets +3.5%, Oil −14%',
      subtitle: ''
    },
    comparison: {
      left: {
        name: 'Conflict Hedge Setup',
        subtitle: 'Built for oil shock',
        type: 'CURRENT',
        values: [
          { label: 'Consumer & Tech', value: '32% alloc', strike: false },
          { label: 'Energy/Commodities', value: '6% alloc', strike: true },
          { label: 'Gold/Safe Havens', value: '8% alloc', strike: false }
        ]
      },
      right: {
        name: 'Post-Ceasefire Setup',
        subtitle: 'Rotate back to growth',
        type: 'RECOMMENDED',
        highlight: true,
        values: [
          { label: 'Consumer & Tech', value: '38% (Add)', color: '#10B981' },
          { label: 'Energy/Commodities', value: '3% (Trim)', color: '#DC2626' },
          { label: 'Gold/Safe Havens', value: '7% (Hold)', color: '#F59E0B' }
        ]
      }
    },
    recommendation: {
      title: 'CEASEFIRE RALLY ANALYSIS — APR 8, 2026',
      points: [
        'Ceasefire Confirmed: Trump and Iran agreed to a 2-week ceasefire on Apr 7–8, with Iran committing to safe passage through the Strait of Hormuz (CNBC, Apr 8).',
        'Oil Shock Unwinds: Crude oil fell below $100/bbl (−14.5%), reversing much of the geopolitical premium built in over the prior weeks.',
        'Broad Market Surge: European stocks jumped +4% (DAX +4.4%, CAC +3.8%), Dow futures +1,000 pts, Asian tech stocks surged on helium/chip supply relief.',
        'Gold Holds Firm: Gold rose +3.1% to $4,831, suggesting markets aren\'t fully pricing lasting peace — keep a partial safe-haven allocation.',
        'Rotation Play: With the oil shock premium unwinding, energy/commodity overweights lose their near-term catalyst. Rotating trimmed gains back into consumer and tech captures the relief rally momentum.'
      ]
    },
    context: "The US-Iran ceasefire (Apr 8, 2026) has triggered a global relief rally with markets up 3.5% and oil plunging below $100. Your energy hedge that was added during the conflict may now be over-allocated. Should we rotate some of those gains back into growth stocks?"
  }
]

export const totalPotentialSavings = 4924 + 4200 + 24000 + 15600 + 3200
