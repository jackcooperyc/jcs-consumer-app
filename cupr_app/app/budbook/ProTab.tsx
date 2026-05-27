'use client';

const coreValues = [
  {
    icon: '◈',
    headline: 'Stand Out in the Market',
    body: 'Gain priority SEO indexing in the BudBook search engine and receive an upgraded, verified profile layout. Guarantee your brand is seen first — before your competitors.',
  },
  {
    icon: '⬡',
    headline: 'Zero-Overhead Monetization',
    body: 'You don\'t need a warehouse to sell. Get exclusive access to the Unified Inventory Network (UIN) to sell affiliate print-on-demand merchandise and premium smokeware directly from your profile.',
  },
  {
    icon: '◎',
    headline: 'Drive Deep Customer Loyalty',
    body: 'Connect your existing loyalty programs directly to your BudBook social engagement, turning passive scrollers into repeat, profitable buyers who keep coming back.',
  },
  {
    icon: '▶',
    headline: 'Own the Live Stage',
    body: 'Unlock exclusive advertising levers to sponsor digital events, boost trending topics, and host platform-wide competitions on the BudBeat live video feed.',
  },
];

const segments = [
  {
    label: 'Creators & Budtenders',
    color: 'from-violet-500/10 to-transparent',
    accent: 'border-violet-500/30',
    points: [
      'Build a storefront with zero startup capital',
      'Curate UIN products and earn affiliate commissions',
      'Track your social virality in real time',
      'Monetize your audience without a brand deal',
    ],
  },
  {
    label: 'Dispensaries & Smoke Shops',
    color: 'from-emerald-500/10 to-transparent',
    accent: 'border-emerald-500/30',
    points: [
      'Claim your local territory with priority local SEO',
      'Integrate live inventory and sync loyalty reward points',
      'Promote weekly specials to your verified audience',
      'View demographic heatmaps of your exact buyers',
    ],
  },
  {
    label: 'Cannabis Brands',
    color: 'from-amber-500/10 to-transparent',
    accent: 'border-amber-500/30',
    points: [
      'Sponsor BudBeat cyphers and live events',
      'Track cross-brand affinity to discover new partnerships',
      'Measure QR/COA scan-to-claim NFT performance',
      'Run targeted ads directly in the BudBeat feed',
    ],
  },
];

const analyticsFeatures = [
  {
    pillar: 'Social Engagement',
    description: 'Track impression-to-interaction rates, content virality scores, and event RSVP velocity across your entire profile.',
  },
  {
    pillar: 'E-Commerce Conversions',
    description: 'Monitor affiliate conversion rates, UIN product performance, and scan-to-claim NFT metrics at the transaction level.',
  },
  {
    pillar: 'Audience Intelligence',
    description: 'Access anonymized demographics, peak activity heatmaps, and cross-brand affinity data to find your real audience.',
  },
  {
    pillar: 'Ecosystem Retention',
    description: 'Track loyalty point velocity and secondary market demand for your brand\'s authenticated NFTs over time.',
  },
];

const pricingTiers = [
  {
    name: 'Creator / Budtender',
    badge: 'Starter',
    badgeColor: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
    price: 'Low monthly rate',
    features: [
      'UIN affiliate selling access',
      'Verified Pro profile badge',
      'Standard analytics dashboard',
      'Priority search indexing',
    ],
  },
  {
    name: 'Brand / Dispensary',
    badge: 'Premium',
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    price: 'Per location pricing',
    features: [
      'Full 4-pillar analytics suite',
      'Priority local SEO indexing',
      'Loyalty program integration',
      'Multi-user dashboard management',
      'BudBeat event sponsorships',
      'Targeted feed advertising',
    ],
    featured: true,
  },
  {
    name: 'Performance Revenue',
    badge: 'Commission',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    price: 'Keep the lion\'s share',
    features: [
      'Retain majority of affiliate sales',
      'Small admin cut on UIN transactions',
      'No hidden fees or chargebacks',
      'Real-time payout tracking',
    ],
  },
];

export function ProTab() {
  return (
    <div className="w-full max-w-5xl space-y-24 pb-20">

      {/* ── Hero ── */}
      <div className="flex flex-col space-y-6 max-w-3xl">
        <div className="inline-flex items-center gap-2 w-fit px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs uppercase tracking-widest text-neutral-400">
          BudBook Pro
        </div>
        <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white leading-tight">
          Turn Your Influence<br />Into a Storefront.
        </h2>
        <p className="text-neutral-400 font-light leading-relaxed text-lg max-w-2xl">
          BudBook Pro is the premium commercial membership tier designed to transform your social presence into a powerful engine for monetization, brand authority, and customer retention.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <button className="px-6 py-3 rounded-full bg-white text-black text-sm font-medium tracking-wide hover:bg-neutral-200 transition-colors">
            Upgrade to Pro
          </button>
          <button className="px-6 py-3 rounded-full border border-white/20 text-white text-sm font-medium tracking-wide hover:bg-white/5 transition-colors">
            Claim Your Profile
          </button>
        </div>
      </div>

      {/* ── Core Value Props ── */}
      <div className="space-y-6">
        <h3 className="text-xs uppercase tracking-widest text-neutral-500">Why Pro</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {coreValues.map((v) => (
            <div
              key={v.headline}
              className="group p-6 rounded-2xl border border-white/8 bg-white/3 hover:bg-white/6 hover:border-white/15 transition-all duration-300 space-y-3"
            >
              <span className="text-2xl text-neutral-500 group-hover:text-white transition-colors">{v.icon}</span>
              <h4 className="text-white font-medium tracking-tight">{v.headline}</h4>
              <p className="text-neutral-500 text-sm leading-relaxed font-light">{v.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Segmented Pathways ── */}
      <div className="space-y-6">
        <h3 className="text-xs uppercase tracking-widest text-neutral-500">Who It&apos;s For</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {segments.map((s) => (
            <div
              key={s.label}
              className={`p-6 rounded-2xl border ${s.accent} bg-gradient-to-b ${s.color} space-y-4`}
            >
              <h4 className="text-white font-medium tracking-tight text-sm">{s.label}</h4>
              <ul className="space-y-2">
                {s.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-neutral-400 text-sm font-light">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-neutral-600 shrink-0" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Analytics Dashboard ── */}
      <div className="space-y-6">
        <div className="space-y-2">
          <h3 className="text-xs uppercase tracking-widest text-neutral-500">The Analytics Suite</h3>
          <h4 className="text-2xl font-light tracking-tight text-white">
            Data-Driven Analytics for Maximum ROI.
          </h4>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/8 rounded-2xl overflow-hidden border border-white/8">
          {analyticsFeatures.map((f, i) => (
            <div
              key={f.pillar}
              className={`p-6 bg-black space-y-2 ${i === 0 ? 'rounded-tl-2xl' : ''} ${i === 1 ? 'rounded-tr-2xl' : ''} ${i === 2 ? 'rounded-bl-2xl' : ''} ${i === 3 ? 'rounded-br-2xl' : ''}`}
            >
              <p className="text-white text-sm font-medium">{f.pillar}</p>
              <p className="text-neutral-500 text-sm font-light leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Pricing Tiers ── */}
      <div className="space-y-6">
        <h3 className="text-xs uppercase tracking-widest text-neutral-500">Scalable Pricing</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pricingTiers.map((tier) => (
            <div
              key={tier.name}
              className={`p-6 rounded-2xl border space-y-5 flex flex-col ${
                tier.featured
                  ? 'border-white/25 bg-white/6'
                  : 'border-white/8 bg-white/3'
              }`}
            >
              <div className="space-y-3">
                <span className={`inline-flex text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border ${tier.badgeColor}`}>
                  {tier.badge}
                </span>
                <h4 className="text-white font-medium tracking-tight">{tier.name}</h4>
                <p className="text-neutral-500 text-xs">{tier.price}</p>
              </div>
              <ul className="space-y-2 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-neutral-400 text-sm font-light">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-neutral-600 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Final CTA ── */}
      <div className="flex flex-col items-center text-center space-y-5 py-12 px-6 rounded-2xl border border-white/8 bg-white/3">
        <h3 className="text-3xl font-light tracking-tight text-white">
          Stop Leaving Engagement on the Table.
        </h3>
        <p className="text-neutral-400 font-light max-w-md leading-relaxed">
          Join the ecosystem where community, commerce, and culture connect.
        </p>
        <button className="px-8 py-3.5 rounded-full bg-white text-black text-sm font-medium tracking-wide hover:bg-neutral-200 transition-colors">
          Start Your Pro Journey Today
        </button>
      </div>

    </div>
  );
}
