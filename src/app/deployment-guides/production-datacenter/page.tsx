import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import { RELEASE_TAG } from '@/lib/release';
import Guide from '@/content/docs/deployment-guides-production-datacenter.mdx';

export const metadata: Metadata = {
  title: 'Production Data Center HA Setup Guide (Dual Bare-Metal UKI + Dual Master HA + Vault + K3s) | EluvixOS Documentation',
  description: 'Enterprise production data center guide for EluvixOS: two bare-metal UKI perimeter firewalls (edge-01/02) in HA, two full EluvixOS configuration masters in 6-plane HA behind the firewall, one VLAN-isolated Vault host, and many K3s/storage hosts.',
  alternates: { canonical: canonicalDocsUrl('/deployment-guides/production-datacenter') },
};

export default function DeploymentGuidesProductionDatacenterGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
