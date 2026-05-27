'use client';

import { ShieldCheck, ArrowLeftRight, Zap, Link2, Database } from 'lucide-react';

/* ─── Data ──────────────────────────────────────────────────────────── */

const overviewPillars = [
  {
    label: 'Membership Designation',
    body: 'BudBook Plus+ is the premium membership tier strictly reserved for the consumer user base — distinct from commercial tiers such as BudBook Pro.',
  },
  {
    label: 'Ecosystem Function',
    body: 'It functions as the exclusive access gate to the decentralized Peer-to-Peer (P2P) Exchange within the BudBook Market.',
  },
  {
    label: 'Network Isolation',
    body: 'The Plus+ environment is ring-fenced — entirely separated from commercial industry partners, dispensaries, and affiliates — to ensure a private, community-driven exchange.',
  },
];

const p2pMechanics = [
  {
    label: 'Stash-to-Stash Commerce',
    body: 'Users list items directly from their digital "My Stash" inventory and push them to the P2P feed without manual re-entry.',
  },
  {
    label: 'Listing Capabilities',
    body: 'Sell vintage borosilicate glass, trade limited-edition accessories, or offload unused items — all from a single, unified listing interface.',
  },
  {
    label: 'Private Trading Environment',
    body: 'The exchange is restricted solely to independent, private buyers and sellers who hold an active Plus+ membership.',
  },
];

const nftMechanics = [
  {
    icon: ShieldCheck,
    accent: 'text-violet-400',
    accentRgb: '139, 92, 246',
    bg: 'bg-violet-500/10',
    label: 'Counterfeit Mitigation',
    body: 'The P2P market relies on the CŪPR.OS NFT authentication program to establish provenance and resolve the trust issues inherent in all secondary markets.',
  },
  {
    icon: ArrowLeftRight,
    accent: 'text-blue-400',
    accentRgb: '59, 130, 246',
    bg: 'bg-blue-500/10',
    label: 'Automated Verification Transfers',
    body: "When a physical accessory is purchased, the platform automatically transfers the associated on-chain NFT from the seller's connected wallet to the buyer's wallet.",
  },
  {
    icon: Database,
    accent: 'text-emerald-400',
    accentRgb: '16, 185, 129',
    bg: 'bg-emerald-500/10',
    label: 'Immutable Records',
    body: 'The transferred NFT serves as an immutable certificate of authenticity, providing a complete provenance chain alongside every physical transaction.',
  },
];

const liquidityFeatures = [
  {
    label: 'Digital Asset Trading',
    body: 'In addition to physical accessories, the P2P network supports the buying, selling, and trading of pure digital assets between Plus+ members.',
  },
  {
    label: 'Promotional Liquidity',
    body: 'Users can monetize limited-run promotional NFTs or exclusive access passes acquired from dispensaries — for example, an "Opening-Day" discount pass.',
  },
  {
    label: 'Open Market Utility',
    body: 'This functionality transforms earned loyalty rewards and brand passes into liquid assets that can be exchanged freely on the independent market.',
  },
];

const integrations = [
  {
    icon: Zap,
    accent: 'text-amber-400',
    accentRgb: '245, 158, 11',
    bg: 'bg-amber-500/10',
    platform: 'BudBeat',
    label: 'Gated Access',
    body: 'Plus+ status and associated NFT loyalty holdings integrate with BudBeat to unlock access to premium live video sessions and exclusive gated events.',
  },
  {
    icon: Link2,
    accent: 'text-sky-400',
    accentRgb: '14, 165, 233',
    bg: 'bg-sky-500/10',
    platform: 'My Stash',
    label: 'Stash Synchronization',
    body: 'Items acquired or sold on the P2P market automatically sync with the user\'s "My Stash" database to maintain accurate, up-to-date personal inventory records.',
  },
];

/* ─── Helpers ───────────────────────────────────────────────────────── */

function SectionHeader({ index, title, subtitle }: { index: string; title: string; subtitle?: string }) {
  return (
    <div className="relative mb-12 md:mb-14 pl-2">
      {/* Large watermark number */}
      <span
        className="absolute -top-8 -left-3 md:-top-12 md:-left-6 text-[80px] md:text-[120px] lg:text-[140px] font-black select-none pointer-events-none tracking-tighter leading-none"
        style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
        aria-hidden="true"
      >
        {index}
      </span>

      <div className="relative z-10 pt-6 md:pt-10">
        <h3 className="text-2xl sm:text-3xl md:text-[2rem] font-semibold tracking-tight text-white drop-shadow-sm">
          {title}
        </h3>
        {subtitle && (
          <p className="text-neutral-400 text-sm md:text-base mt-3 font-light leading-relaxed max-w-3xl">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * Glass card with gradient border, backdrop blur, and color-matched hover glow.
 * `accentRgb` drives the border gradient and the hover shadow.
 */
function GlassCard({
  children,
  accentRgb,
  className = '',
}: {
  children: React.ReactNode;
  accentRgb?: string;
  className?: string;
}) {
  const borderColor = accentRgb
    ? `rgba(${accentRgb}, 0.25)`
    : 'rgba(255,255,255,0.08)';
  const glowColor = accentRgb
    ? `rgba(${accentRgb}, 0.18)`
    : 'rgba(255,255,255,0.06)';

  return (
    <div
      className={`group relative rounded-3xl transition-all duration-300 ease-out hover:-translate-y-1.5 ${className}`}
      style={{
        /* Gradient border via background trick — outer gradient shows through 1px padding */
        background: `linear-gradient(135deg, ${borderColor}, rgba(255,255,255,0.04))`,
        padding: '1px',
      }}
    >
      {/* Inner container with glass effect */}
      <div
        className="relative h-full rounded-[calc(1.5rem-1px)] bg-white/[0.03] backdrop-blur-xl p-7 sm:p-8 overflow-hidden transition-shadow duration-300"
        style={{
          boxShadow: `0 0 0 0 transparent`,
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.boxShadow =
            `0 8px 40px ${glowColor}, 0 0 80px ${glowColor.replace('0.18', '0.08').replace('0.06', '0.03')}`;
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 0 0 transparent`;
        }}
      >
        {/* Subtle inner highlight */}
        <div className="absolute inset-0 rounded-[calc(1.5rem-1px)] bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none" />

        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}

/* ─── Component ─────────────────────────────────────────────────────── */

export function PlusTab() {
  return (
    <div className="w-full max-w-5xl space-y-32 md:space-y-40 pb-32">

      {/* ── Intro ── */}
      <div className="flex flex-col space-y-6 max-w-3xl pt-4">
        <div className="inline-flex items-center gap-2 w-fit px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-sm text-[11px] uppercase tracking-[0.15em] text-neutral-300 font-medium shadow-sm">
          Consumer Membership
        </div>
        <h2 className="text-4xl sm:text-5xl md:text-[3.25rem] font-light tracking-tight text-white leading-[1.1]">
          BudBook Plus+
        </h2>
        <p className="text-neutral-400 font-light leading-relaxed text-base sm:text-lg">
          Consumer Membership &amp; Marketplace Architecture. BudBook Plus+ defines the structural mechanics, feature integrations, and user utilities governing the premium consumer tier of the JCS Ecosystem.
        </p>
      </div>

      {/* ── 01: Tier Classification ── */}
      <section className="relative">
        <SectionHeader index="01" title="Tier Classification & Overview" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {overviewPillars.map(({ label, body }) => (
            <GlassCard key={label}>
              <div className="space-y-3">
                <p className="text-[15px] font-semibold tracking-tight text-white group-hover:text-blue-400 transition-colors duration-300">
                  {label}
                </p>
                <p className="text-sm text-neutral-400 leading-relaxed font-light">
                  {body}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* ── 02: P2P Exchange ── */}
      <section className="relative">
        <SectionHeader
          index="02"
          title="The Peer-to-Peer (P2P) Exchange"
          subtitle="The P2P Exchange details the operational mechanics of the Consumer-to-Consumer (C2C) trading network, enabling verified community members to transact directly."
        />
        {/* Cohesive container for the P2P section */}
        <div
          className="relative rounded-3xl overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(139,92,246,0.12), rgba(255,255,255,0.03))',
            padding: '1px',
          }}
        >
          <div className="rounded-[calc(1.5rem-1px)] bg-white/[0.02] backdrop-blur-xl p-8 sm:p-10 md:p-12">
            {/* Subtle top-edge glow */}
            <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
              {p2pMechanics.map(({ label, body }, idx) => (
                <div key={label} className="space-y-3 relative group">
                  {/* Vertical divider between columns on desktop */}
                  {idx > 0 && (
                    <div className="hidden md:block absolute -left-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
                  )}
                  {/* Horizontal divider between items on mobile */}
                  {idx > 0 && (
                    <div className="md:hidden absolute -top-5 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  )}
                  <p className="text-[15px] font-semibold tracking-tight text-white group-hover:text-violet-400 transition-colors duration-300">
                    {label}
                  </p>
                  <p className="text-sm text-neutral-400 leading-relaxed font-light">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 03: NFT Authentication ── */}
      <section className="relative">
        <SectionHeader index="03" title="NFT-Backed Authentication & Provenance" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {nftMechanics.map(({ icon: Icon, accent, accentRgb, bg, label, body }) => (
            <GlassCard key={label} accentRgb={accentRgb}>
              <div className="space-y-5">
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-2xl ${bg} flex items-center justify-center ${accent} group-hover:scale-110 transition-transform duration-300 shadow-sm`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <p className="text-[15px] font-semibold tracking-tight text-white">
                  {label}
                </p>
                <p className="text-sm text-neutral-400 leading-relaxed font-light">
                  {body}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* ── 04: Digital Asset Liquidity ── */}
      <section className="relative">
        <SectionHeader index="04" title="Digital Asset Liquidity" />
        <div
          className="relative rounded-3xl overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(255,255,255,0.03))',
            padding: '1px',
          }}
        >
          <div className="rounded-[calc(1.5rem-1px)] bg-white/[0.02] backdrop-blur-xl p-8 sm:p-10 md:p-12 space-y-8">
            {/* Subtle top-edge glow */}
            <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />

            <p className="text-sm text-neutral-400 font-light leading-relaxed max-w-3xl">
              In addition to physical accessory trading, the P2P network supports the buying, selling, and trading of pure digital assets within the BudBook Plus+ framework.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 pt-2">
              {liquidityFeatures.map(({ label, body }, idx) => (
                <div key={label} className="space-y-3 relative group">
                  {/* Vertical divider between columns on desktop */}
                  {idx > 0 && (
                    <div className="hidden md:block absolute -left-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-emerald-500/20 to-transparent" />
                  )}
                  {/* Horizontal divider on mobile */}
                  {idx > 0 && (
                    <div className="md:hidden absolute -top-5 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/15 to-transparent" />
                  )}
                  <p className="text-[15px] font-semibold tracking-tight text-emerald-400 group-hover:text-emerald-300 transition-colors duration-300">
                    {label}
                  </p>
                  <p className="text-sm text-neutral-400 leading-relaxed font-light">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 05: Cross-Platform Integrations ── */}
      <section className="relative">
        <SectionHeader index="05" title="Cross-Platform Integrations" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {integrations.map(({ icon: Icon, accent, accentRgb, bg, platform, label, body }) => (
            <GlassCard key={label} accentRgb={accentRgb}>
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-2xl ${bg} flex items-center justify-center ${accent} group-hover:scale-110 transition-transform duration-300 shadow-sm`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 mb-1">
                      {platform}
                    </p>
                    <p className="text-[15px] font-semibold tracking-tight text-white">
                      {label}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-neutral-400 leading-relaxed font-light">
                  {body}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

    </div>
  );
}
