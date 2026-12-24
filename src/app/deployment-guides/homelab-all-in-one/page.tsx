import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import { RELEASE_TAG } from '@/lib/release';
import Guide from '@/content/docs/deployment-guides-homelab-all-in-one.mdx';

export const metadata: Metadata = {
  title: 'Home-Lab All-in-One Setup Guide (Virtualized UKI edge-01 + Full Stack) | Axonwall Documentation',
  description: 'Complete step-by-step guide to deploying Axonwall on a single host (host-01) with a virtualized Edge UKI perimeter firewall (edge-01, 10.0.0.3 / VIP 10.0.0.1), ZFS NAS, K3s, VPN, and automatic Keepalived failover.',
  alternates: { canonical: canonicalDocsUrl('/deployment-guides/homelab-all-in-one') },
};

export default function DeploymentGuidesHomelabAllInOneGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
