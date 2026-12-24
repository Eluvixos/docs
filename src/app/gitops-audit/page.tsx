import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import { RELEASE_TAG } from '@/lib/release';
import Guide from '@/content/docs/gitops-audit.mdx';

export const metadata: Metadata = {
  title: 'GitOps Configuration Versioning & Etckeeper /etc Audit | EluvixOS Documentation',
  description: `Git-backed declarative YAML configuration versioning (/var/lib/eluvixos/gitops), unified diff inspection, 1-click rollback, and Etckeeper /etc host configuration auditing (etckeeper-audit plugin) in EluvixOS ${RELEASE_TAG}.`,
  alternates: { canonical: canonicalDocsUrl('/gitops-audit') },
};

export default function GitopsAuditGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
