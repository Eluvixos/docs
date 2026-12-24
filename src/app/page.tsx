import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import { RELEASE_TAG } from '@/lib/release';
import IndexGuide from '@/content/docs/index.mdx';

export const metadata: Metadata = {
  title: 'EluvixOS Documentation | Overview & Quickstart',
  description:
    `Comprehensive documentation for EluvixOS ${RELEASE_TAG}: Lean Router/NGFW Core (47 plugins & 4 Curated Starter Packs), Linux 6.12 LTS nftables firewall, Super-Slim Edge NGFW UEFI UKI, NetFlow/IPFIX/sFlow Collector Studio, NetBox/LibreNMS/Topology Studio, Blackbox eBPF Threat-LLM Harvester, Custom Hardened Kernels, ZFSBootMenu & Btrfs + Snapper Root, Minimal Edition, Air-Gapped Plugin Cache, KVM/LXC Hypervisor, Browser K9s, Vigilante Autonomous SOC, On-Demand AI Copilot & Offline Docs Portal, 2-Host High Availability, Ghost-in-the-Ring rootkit hunter, and Post-Quantum Rosenpass VPN.`,
  // Canonical URL decision (Dec 5, 2026): docs.eluvix.com stays canonical.
  // docs.axonwall.com is this repo's own deploy target; its pages point at
  // the corresponding docs.eluvix.com path. No hard redirect in this PR.
  alternates: { canonical: canonicalDocsUrl('/') },
};

export default function DocsHome() {
  return (
    <div className="mdx-content">
      <IndexGuide />
    </div>
  );
}
