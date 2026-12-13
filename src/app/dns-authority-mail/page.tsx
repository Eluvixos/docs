import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import Guide from '@/content/docs/dns-authority-mail.mdx';

export const metadata: Metadata = {
  title: 'DNS authority & mail gateway | Axonwall Documentation',
  description: 'BIND9 authoritative DNS with Unbound and Kea D2 DDNS, record declarations, mail-gateway submission/DKIM/relay with no mailboxes, and the enterprise-mail scaffold boundary.',
  alternates: { canonical: canonicalDocsUrl('/dns-authority-mail') },
};

export default function DnsAuthorityMailGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
