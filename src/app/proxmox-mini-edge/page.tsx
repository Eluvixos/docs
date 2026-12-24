import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import Guide from '@/content/docs/proxmox-mini-edge.mdx';

export const metadata: Metadata = {
  title: 'EluvixOS Mini EFI Edge NGFW on Proxmox VE | EluvixOS Documentation',
  description:
    'Step-by-step guide to deploying a disaggregated two-VM security architecture on Proxmox VE: a Mini EFI Edge NGFW UKI (VM 100) controlled by an internal full EluvixOS Hub VM (VM 101).',
  alternates: { canonical: canonicalDocsUrl('/proxmox-mini-edge') },
};

export default function ProxmoxMiniEdgeGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
