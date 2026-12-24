import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import Guide from '@/content/docs/identity-tiers-freeipa.mdx';

export const metadata: Metadata = {
  title: 'Identity tiers, super mode & FreeIPA | EluvixOS Documentation',
  description: 'Two-tier identity: lightweight OpenLDAP vs enterprise FreeIPA in k3s, super-mode topology (3-node, 2-node degraded), naming policy, migration runbook, RADIUS positioning, and spike-gated boundaries.',
  alternates: { canonical: canonicalDocsUrl('/identity-tiers-freeipa') },
};

export default function IdentityTiersFreeipaGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
