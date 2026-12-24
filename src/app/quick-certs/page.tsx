import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import Guide from '@/content/docs/quick-certs.mdx';

export const metadata: Metadata = {
  title: 'Quick certs (mkcert) | EluvixOS Documentation',
  description: 'mkcert quick certs: root custody, internal SAN policy, name-unconstrained root and no-revocation caveats, and why mkcert cannot sign a FreeIPA external CA.',
  alternates: { canonical: canonicalDocsUrl('/quick-certs') },
};

export default function QuickCertsGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
