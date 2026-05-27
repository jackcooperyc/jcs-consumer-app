'use client';

import {
  Globe,
  ShieldCheck,
  Sparkles,
  ArrowLeftRight,
  Cpu,
  Zap,
  Info,
  Store,
} from 'lucide-react';

/* ─── Data ──────────────────────────────────────────────────────────── */

const uinFeatures = [
  {
    icon: Globe,
    label: 'Nationwide Access',
    body: 'Browse extended catalogues of generic U.S. manufactured smokeware, partner store inventories, and custom print-on-demand merchandise — all in one feed.',
  },
  {
    icon: Store,
    label: 'Support Local, Shop National',
    body: 'Every UIN purchase directly commissions your favourite local shop\'s e-commerce channel, even when you\'re buying from a national catalogue.',
  },
  {
    icon: ShieldCheck,
    label: 'Seamless Procurement',
    body: 'All purchases flow through the secure CŪPR.OS-hosted e-commerce infrastructure. No redirects, no third-party checkouts.',
  },
];

const p2pFeatures = [
  {
    icon: ArrowLeftRight,
    accent: 'text-violet-400',
    bg: 'bg-violet-500/10',
    label: 'Stash-to-Stash Trading',
    body: 'Gated for BudBook Plus+ members. Securely buy, sell, or trade high-value glass and accessories directly from your digital "My Stash".',
  },
  {
    icon: ShieldCheck,
    accent: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    label: 'Immutable Trust',
    body: 'High-value physical items are backed by on-chain NFTs, transferring digital ownership alongside physical possession — eliminating the counterfeit market entirely.',
  },
  {
    icon: Zap,
    accent: 'text-amber-400',
    bg: 'bg-amber-500/10',
    label: 'Digital Asset Liquidity',
    body: 'Monetize earned loyalty rewards or trade limited-run dispensary access passes on an open, independent market.',
  },
];

const curationFeatures = [
  {
    icon: Sparkles,
    accent: 'text-orange-400',
    label: 'Data-Driven Discovery',
    body: 'Your purchase history and logged terpene preferences power a highly personalized recommendation engine tuned to your exact palate.',
  },
  {
    icon: Cpu,
    accent: 'text-orange-400',
    label: 'Hardware Compatibility',
    body: 'Receive intelligent pairing recommendations to ensure you\'re always buying the exact accessories best suited for your preferred consumption methods.',
  },
  {
    icon: Zap,
    accent: 'text-orange-400',
    label: 'NFT-Ready Drops',
    body: 'Get priority notifications for limited-batch CŪPR releases and verified brand drops — keeping your Stash stocked with authenticated premium assets.',
  },
];

/* ─── Component ─────────────────────────────────────────────────────── */

export function ShopTab() {
  return (
    <div className="w-full max-w-5xl space-y-16 pb-20">

      {/* ── Intro ── */}
      <div className="flex flex-col space-y-5 max-w-3xl">
        <div className="inline-flex items-center gap-2 w-fit px-3 py-1 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          Unified Commerce Gateway
        </div>
        <h2 className="text-3xl md:text-4xl font-light tracking-tight text-black dark:text-white leading-tight">
          BudBook Shop
        </h2>
        <p className="text-neutral-600 dark:text-neutral-400 font-light leading-relaxed text-lg">
          Seamlessly browse, procure, and trade premium hardware, generic U.S. smokeware, and partner catalogues directly from your BudBook app. The modern consumer requires more than a static digital menu — this is a dynamic e-commerce and discovery engine engineered to bridge the gap between your personal consumption data and a nationwide product ecosystem.
        </p>
      </div>

      {/* ── Section 1: UIN ── */}
      <section className="space-y-6">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-500">01 / The Network</p>
          <h3 className="text-2xl font-light tracking-tight text-black dark:text-white">
            The Unified Inventory Network
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400 text-sm font-light leading-relaxed max-w-2xl pt-1">
            Stop bouncing between a dozen different retail websites. The Shop tab acts as your direct consumer gateway to the UIN, seamlessly aggregating inventory from across the country.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {uinFeatures.map(({ icon: Icon, label, body }) => (
            <div
              key={label}
              className="p-6 rounded-2xl border border-black/8 dark:border-white/8 bg-black/3 dark:bg-white/3 hover:bg-black/6 dark:hover:bg-white/6 hover:border-black/15 dark:hover:border-white/15 transition-all duration-300 space-y-3 group"
            >
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 dark:text-blue-400">
                <Icon className="w-4 h-4" />
              </div>
              <p className="text-sm font-medium text-black dark:text-white">{label}</p>
              <p className="text-xs text-neutral-500 dark:text-neutral-500 leading-relaxed font-light">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Section 2: P2P Marketplace ── */}
      <section className="space-y-6">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-500">02 / The Exchange</p>
          <h3 className="text-2xl font-light tracking-tight text-black dark:text-white">
            BudBook Plus+ &amp; The P2P Marketplace
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400 text-sm font-light leading-relaxed max-w-2xl pt-1">
            True commerce is driven by community trust and verified provenance. Step beyond retail and enter our decentralised, Consumer-to-Consumer network.
          </p>
        </div>

        {/* Wide feature card */}
        <div className="p-8 rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-500/8 to-transparent space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {p2pFeatures.map(({ icon: Icon, accent, bg, label, body }) => (
              <div key={label} className="space-y-3">
                <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center ${accent}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <p className={`text-sm font-medium text-black dark:text-white`}>{label}</p>
                <p className="text-xs text-neutral-500 dark:text-neutral-500 leading-relaxed font-light">{body}</p>
              </div>
            ))}
          </div>
          <div className="pt-4 border-t border-violet-500/15">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-violet-500 dark:text-violet-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              BudBook Plus+ Exclusive
            </span>
          </div>
        </div>
      </section>

      {/* ── Section 3: Algorithmic Curation ── */}
      <section className="space-y-6">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-500">03 / Curation Engine</p>
          <h3 className="text-2xl font-light tracking-tight text-black dark:text-white">
            Algorithmic Curation &amp; Hardware Synergy
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400 text-sm font-light leading-relaxed max-w-2xl pt-1">
            Your Journal is your ultimate procurement asset. By linking your Stash and session logs to the Shop engine, BudBook transforms raw data into actionable retail intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {curationFeatures.map(({ icon: Icon, accent, label, body }) => (
            <div
              key={label}
              className="p-6 rounded-2xl border border-black/8 dark:border-white/8 bg-black/3 dark:bg-white/3 hover:bg-black/6 dark:hover:bg-white/6 hover:border-black/15 dark:hover:border-white/15 transition-all duration-300 space-y-3 group"
            >
              <div className="w-9 h-9 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 dark:text-orange-400">
                <Icon className="w-4 h-4" />
              </div>
              <p className="text-sm font-medium text-black dark:text-white">{label}</p>
              <p className="text-xs text-neutral-500 dark:text-neutral-500 leading-relaxed font-light">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── System Tip ── */}
      <div className="flex items-start gap-4 p-5 rounded-2xl border border-amber-500/20 bg-amber-500/5">
        <Info className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0 mt-0.5" />
        <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-light">
          <span className="font-medium text-amber-600 dark:text-amber-400">System Tip: </span>
          Ensure your <span className="text-black dark:text-white font-medium">&ldquo;My Shops&rdquo;</span> dashboard is up to date. While the Shop connects you to the national UIN ecosystem, My Shops serves as your localised retail companion — granting you immediate access to live dispensary inventories, weekly specials, and synced customer loyalty accounts.
        </p>
      </div>

    </div>
  );
}
