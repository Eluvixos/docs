import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import Guide from '@/content/docs/vault-operator-guide.mdx';

export const metadata: Metadata = {
  title: 'Eluvix Permafrost (Vault Edition) — Operator Guide | EluvixOS Documentation',
  description:
    'Operator guide for Eluvix Permafrost (EluvixOS Vault Edition): :8443 Glass Console, Day-0 sealing, monotonic retention ratchet, dual-plane firewall, Fleet attestation, Kopia/restic/PBS setup, and restore drills.',
  alternates: { canonical: canonicalDocsUrl('/vault-operator-guide') },
};

export default function VaultOperatorGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
